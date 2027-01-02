/**
 * The form routes themselves (/api/subscribe and /api/enquiry), called as a
 * browser calls them, with stand-ins for the webhook, the Mailchimp audience
 * and Mailchimp Transactional: no call leaves this computer.
 *
 * Two things are checked. That nothing changed for the forms as they are
 * (what the webhook receives, what the browser is told), with Mailchimp off
 * and with it on. And that Mailchimp gets a sign-up only when the guest asked
 * for the newsletter themselves: the Circle's own form, or the newsletter box
 * of the flyer form, the request pop-up or the villa inquiry form, ticked.
 * Run with `npm test`.
 */
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, test } from 'node:test';
import { POST as enquiry } from '../src/app/api/enquiry/route.ts';
import { POST as subscribe } from '../src/app/api/subscribe/route.ts';
import { newsletterConsentText } from '../src/lib/forms.ts';
import { subscriberHash } from '../src/lib/mailchimp.ts';
import { villaNewsletter } from '../src/lib/villaInquiry.ts';
import {
  captureLogs,
  fakeAudience,
  fakeFetch,
  MAILCHIMP,
  mandrillSends,
  setEnv,
  TRANSACTIONAL,
  WEBHOOK_URL,
  webhookDown,
  webhookSaysEmailed,
  webhookSaysRecorded,
} from './support/mocks.mjs';

const WEBHOOK = {
  ENQUIRY_WEBHOOK_URL: WEBHOOK_URL,
  SUBSCRIBE_WEBHOOK_URL: WEBHOOK_URL,
  WEBHOOK_SECRET: 'test-secret-not-real',
};
const JOURNEY = { slug: 'swiss-elegance', title: 'Swiss Elegance, Italian Lakes & Milanese Flair' };
const ATTRIBUTION = {
  source: 'Instagram (story)',
  utm: { source: 'instagram', medium: 'story', campaign: 'spring-2027' },
};

let sent = 0;
/** A form post as the site's own pages send it, each from another address. */
async function post(route, path, body) {
  sent += 1;
  const response = await route(
    new Request(`http://localhost:3000${path}`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        origin: 'http://localhost:3000',
        'sec-fetch-site': 'same-origin',
        'x-real-ip': `10.1.${Math.floor(sent / 200)}.${sent % 200}`,
      },
      body: JSON.stringify(body),
    }),
  );
  return { status: response.status, body: await response.json() };
}

let guests = 0;
const guest = () => `guest${(guests += 1)}@example.test`;

/** Each form, as its component posts it. */
const forms = {
  circle: (over = {}) =>
    post(subscribe, '/api/subscribe', {
      email: guest(),
      website: '',
      page: '/',
      consent: true,
      ...ATTRIBUTION,
      ...over,
    }),
  flyer: (over = {}) =>
    post(subscribe, '/api/subscribe', {
      kind: 'flyer',
      email: guest(),
      journeySlug: JOURNEY.slug,
      newsletter: false,
      page: `/journeys/${JOURNEY.slug}`,
      consent: true,
      ...ATTRIBUTION,
      ...over,
    }),
  notify: (over = {}) =>
    post(subscribe, '/api/subscribe', {
      kind: 'notify',
      email: guest(),
      journeySlug: JOURNEY.slug,
      page: `/journeys/${JOURNEY.slug}`,
      consent: true,
      ...ATTRIBUTION,
      ...over,
    }),
  request: (over = {}) =>
    post(enquiry, '/api/enquiry', {
      form: 'request',
      name: 'Jane Example',
      email: guest(),
      message: 'A quiet room, please.',
      journeySlug: JOURNEY.slug,
      page: `/journeys/${JOURNEY.slug}`,
      consent: true,
      newsletter: false,
      ...ATTRIBUTION,
      ...over,
    }),
  plan: (over = {}) =>
    post(enquiry, '/api/enquiry', {
      name: 'Jane Example',
      email: guest(),
      notes: 'Somewhere warm.',
      consent: true,
      ...ATTRIBUTION,
      ...over,
    }),
  villa: (over = {}) =>
    post(enquiry, '/api/enquiry', {
      form: 'villa',
      name: 'Jane Example',
      email: guest(),
      adults: 2,
      consent: true,
      newsletter: false,
      ...ATTRIBUTION,
      ...over,
    }),
};

let env;
let logs;
let net;
let audience;

function start(settings, services = {}) {
  env = setEnv(settings);
  audience = fakeAudience(services.audience);
  net = fakeFetch({
    ...(services.webhook && { webhook: services.webhook }),
    ...('MAILCHIMP_API_KEY' in settings && { mailchimp: audience.handle }),
    ...(services.mandrill && { mandrill: services.mandrill }),
  });
}

beforeEach(() => {
  logs = captureLogs();
});

afterEach(() => {
  logs.restore();
  env?.();
  net?.restore();
  env = net = audience = undefined;
});

describe('with nothing set up, as the site is today', () => {
  for (const form of Object.keys(forms)) {
    test(`${form}: accepted, said to be undelivered, and nothing is called`, async () => {
      start({});
      const { status, body } = await forms[form]();
      assert.equal(status, 200);
      const { flyerUrl, ...answer } = body;
      assert.deepEqual(answer, { ok: true, delivered: false, confirmation: false });
      assert.equal(typeof flyerUrl, form === 'flyer' ? 'string' : 'undefined');
      assert.equal(net.calls.length, 0);
    });
  }
});

describe('with the webhook alone, as it was built', () => {
  test('a Circle sign-up reaches the webhook as before, and Mailchimp is not called', async () => {
    start(WEBHOOK, { webhook: webhookSaysEmailed });
    const email = guest();
    const { status, body } = await forms.circle({ email, page: '/journal' });

    assert.equal(status, 200);
    assert.deepEqual(body, { ok: true, delivered: true, confirmation: true });
    assert.equal(net.calls.length, 1);
    const { sentAt, ...payload } = net.calls[0].body;
    assert.match(sentAt, /^\d{4}-\d{2}-\d{2}T/);
    assert.deepEqual(payload, {
      kind: 'circle',
      form: 'circle',
      email,
      page: '/journal',
      pageUrl: 'http://localhost:3000/journal',
      source: 'Instagram (story)',
      utm: { source: 'instagram', medium: 'story', campaign: 'spring-2027' },
      consent: 'I agree to the Privacy Policy. Unsubscribe at any time.',
      secret: 'test-secret-not-real',
    });
  });

  test('a flyer without the newsletter box joins nobody to The Circle', async () => {
    start(WEBHOOK, { webhook: webhookSaysEmailed });
    const { body } = await forms.flyer();
    assert.equal(body.delivered, true);
    const payload = net.calls[0].body;
    assert.equal(payload.kind, 'flyer');
    assert.equal(payload.journey, JOURNEY.title);
    assert.equal(payload.joinCircle, false);
    assert.equal(payload.consent, 'I agree to the Privacy Policy.');
  });

  test('a flyer with the newsletter box ticked tells the webhook, with the sentence agreed to', async () => {
    start(WEBHOOK, { webhook: webhookSaysEmailed });
    const { body } = await forms.flyer({ newsletter: true });
    assert.equal(body.delivered, true);
    const payload = net.calls[0].body;
    assert.equal(payload.joinCircle, true);
    assert.equal(
      payload.consent,
      'I agree to the Privacy Policy. I’d also like to receive The Circle, the Peaks2Shores newsletter. Unsubscribe at any time.',
    );
  });

  test('the "joinCircle" an older page posted for every flyer joins nobody', async () => {
    start(WEBHOOK, { webhook: webhookSaysEmailed });
    await forms.flyer({ newsletter: undefined, joinCircle: true, circle: true });
    assert.equal(net.calls[0].body.joinCircle, false);
    assert.equal(net.calls[0].body.consent, 'I agree to the Privacy Policy.');
  });

  test('a request without the newsletter box carries no newsletter wish', async () => {
    start(WEBHOOK, { webhook: webhookSaysEmailed });
    await forms.request();
    const payload = net.calls[0].body;
    assert.equal('joinCircle' in payload, false);
    assert.equal(payload.consent, 'I agree to the Privacy Policy.');
  });

  test('a request with the newsletter box ticked tells the webhook, with the sentence agreed to', async () => {
    start(WEBHOOK, { webhook: webhookSaysEmailed });
    const { body } = await forms.request({ newsletter: true });
    assert.deepEqual(body, { ok: true, delivered: true, confirmation: true });
    const payload = net.calls[0].body;
    assert.equal(payload.joinCircle, true);
    assert.match(
      payload.consent,
      /^I agree to the Privacy Policy\. I’d also like to receive The Circle/,
    );
  });

  test('the newsletter box reads the same on every form', () => {
    assert.equal(newsletterConsentText, villaNewsletter);
  });

  test('a request reaches the webhook as before', async () => {
    start(WEBHOOK, { webhook: webhookSaysEmailed });
    const { body } = await forms.request();
    assert.deepEqual(body, { ok: true, delivered: true, confirmation: true });
    assert.equal(net.calls.length, 1);
    const payload = net.calls[0].body;
    assert.equal(payload.kind, 'request');
    assert.equal(payload.journey, JOURNEY.title);
    assert.equal(payload.message, 'A quiet room, please.');
  });

  test('a webhook that fails is still an error the form shows', async () => {
    start(WEBHOOK, { webhook: webhookDown });
    assert.equal((await forms.circle()).status, 502);
    assert.equal((await forms.request()).status, 502);
  });
});

describe('with Mailchimp connected beside the webhook', () => {
  const both = { ...WEBHOOK, ...MAILCHIMP };

  test('a Circle sign-up goes to both, and the webhook gets what it always got', async () => {
    start(both, { webhook: webhookSaysEmailed });
    const email = guest();
    const { body } = await forms.circle({ email, page: `/journeys/${JOURNEY.slug}` });

    assert.deepEqual(body, {
      ok: true,
      delivered: true,
      confirmation: true,
      newsletter: 'subscribed',
    });
    // The webhook: the same payload as without Mailchimp, with no journey added.
    const [hook] = net.to('webhook');
    assert.equal(net.to('webhook').length, 1);
    assert.equal(hook.body.kind, 'circle');
    assert.equal('journey' in hook.body, false);
    // Mailchimp: the contact, with where it came from.
    const member = audience.members.get(subscriberHash(email));
    assert.equal(member.status, 'subscribed');
    assert.deepEqual(member.tags, [
      'Website',
      'Form: The Circle',
      'Source: Instagram',
      'Campaign: spring-2027',
      `Journey: ${JOURNEY.title}`,
    ]);
    assert.equal(member.fields.PAGE, `/journeys/${JOURNEY.slug}`);
    assert.equal(member.fields.UTMSOURCE, 'instagram');
    assert.match(member.notes[0], /I agree to the Privacy Policy\. Unsubscribe at any time\./);
  });

  test('a flyer is not a newsletter sign-up: Mailchimp is not called', async () => {
    start(both, { webhook: webhookSaysEmailed });
    const { body } = await forms.flyer();
    assert.equal(body.delivered, true);
    assert.equal('newsletter' in body, false);
    assert.equal(net.to('webhook')[0].body.joinCircle, false);
    assert.equal(net.to('mailchimp').length, 0);
    assert.equal(audience.members.size, 0);
  });

  test('a flyer with the newsletter box ticked subscribes, with its journey', async () => {
    start(both, { webhook: webhookSaysEmailed });
    const email = guest();
    const { body } = await forms.flyer({ email, newsletter: true });

    assert.equal(body.delivered, true);
    assert.equal(body.newsletter, 'subscribed');
    assert.equal(net.to('webhook')[0].body.joinCircle, true);
    const member = audience.members.get(subscriberHash(email));
    assert.equal(member.status, 'subscribed');
    assert.deepEqual(member.tags, [
      'Website',
      'Form: Flyer',
      'Source: Instagram',
      'Campaign: spring-2027',
      `Journey: ${JOURNEY.title}`,
    ]);
    assert.equal(member.fields.JOURNEY, JOURNEY.title);
    assert.match(member.notes[0], /I’d also like to receive The Circle/);
  });

  test('a request with the newsletter box ticked subscribes, with the name and the journey', async () => {
    start(both, { webhook: webhookSaysEmailed });
    const email = guest();
    const { body } = await forms.request({ email, newsletter: true });

    assert.deepEqual(body, {
      ok: true,
      delivered: true,
      confirmation: true,
      newsletter: 'subscribed',
    });
    const member = audience.members.get(subscriberHash(email));
    assert.equal(member.status, 'subscribed');
    assert.equal(member.fields.FNAME, 'Jane');
    assert.ok(member.tags.includes('Form: Request'));
    assert.ok(member.tags.includes(`Journey: ${JOURNEY.title}`));
    assert.match(member.notes[0], /I’d also like to receive The Circle/);
  });

  for (const form of ['notify', 'request', 'plan']) {
    test(`${form}: Mailchimp is not called`, async () => {
      start(both, { webhook: webhookSaysEmailed });
      const { body } = await forms[form]();
      assert.equal(body.delivered, true);
      assert.equal(net.to('webhook').length, 1);
      assert.equal(net.to('mailchimp').length, 0);
    });
  }

  // The forms without a newsletter box: nothing posted can subscribe.
  for (const form of ['notify', 'plan']) {
    test(`${form}: a "newsletter" or "joinCircle" slipped into the post does not subscribe`, async () => {
      start(both, { webhook: webhookSaysEmailed });
      await forms[form]({ newsletter: true, joinCircle: true, circle: true });
      assert.equal(net.to('mailchimp').length, 0);
    });
  }

  // The forms with one: only the box itself, really ticked, subscribes.
  for (const form of ['flyer', 'request']) {
    test(`${form}: "joinCircle" or "circle" without the newsletter box does not subscribe`, async () => {
      start(both, { webhook: webhookSaysEmailed });
      await forms[form]({ newsletter: false, joinCircle: true, circle: true });
      await forms[form]({ newsletter: undefined, joinCircle: true, circle: true });
      assert.equal(net.to('mailchimp').length, 0);
    });

    test(`${form}: only a real tick counts, not "true" as text, 1 or "on"`, async () => {
      start(both, { webhook: webhookSaysEmailed });
      for (const value of ['true', 1, 'on', 'yes', {}, []]) {
        await forms[form]({ newsletter: value });
      }
      assert.equal(net.to('mailchimp').length, 0);
      assert.equal(audience.members.size, 0);
    });
  }

  test('a villa inquiry without the newsletter box: Mailchimp is not called', async () => {
    start(both, { webhook: webhookSaysEmailed });
    const { body } = await forms.villa({ newsletter: false });
    assert.deepEqual(body, { ok: true, delivered: true, confirmation: true });
    assert.equal(net.to('mailchimp').length, 0);
  });

  test('a villa inquiry with the newsletter box ticked subscribes, with the name', async () => {
    start(both, { webhook: webhookSaysEmailed });
    const email = guest();
    const { body } = await forms.villa({ email, newsletter: true });

    assert.equal(body.newsletter, 'subscribed');
    assert.equal(net.to('webhook')[0].body.joinCircle, true);
    const member = audience.members.get(subscriberHash(email));
    assert.equal(member.status, 'subscribed');
    assert.equal(member.fields.FNAME, 'Jane');
    assert.ok(member.tags.includes('Form: Villa inquiry'));
    assert.ok(member.tags.includes('Experience: Private Villas'));
    assert.match(member.notes[0], /I’d also like to receive The Circle/);
  });

  test('only a real tick counts: "true" as text does not subscribe', async () => {
    start(both, { webhook: webhookSaysEmailed });
    await forms.villa({ newsletter: 'true' });
    assert.equal(net.to('mailchimp').length, 0);
  });

  test('a subscriber who asks for a flyer stays subscribed, untouched', async () => {
    const email = guest();
    start(both, {
      webhook: webhookSaysEmailed,
      audience: { existing: { [subscriberHash(email)]: 'subscribed' } },
    });
    await forms.flyer({ email });
    assert.equal(net.to('mailchimp').length, 0);
    assert.equal(audience.members.get(subscriberHash(email)).status, 'subscribed');
  });

  test('someone who unsubscribed and asks for a flyer stays unsubscribed', async () => {
    const email = guest();
    start(both, {
      webhook: webhookSaysEmailed,
      audience: { existing: { [subscriberHash(email)]: 'unsubscribed' } },
    });
    await forms.flyer({ email });
    await forms.request({ email });
    assert.equal(audience.members.get(subscriberHash(email)).status, 'unsubscribed');
  });

  test('someone who unsubscribed and ticks the flyer’s box confirms by email first', async () => {
    const email = guest();
    start(both, {
      webhook: webhookSaysEmailed,
      audience: { existing: { [subscriberHash(email)]: 'unsubscribed' } },
    });
    const { body } = await forms.flyer({ email, newsletter: true });
    assert.equal(body.newsletter, 'pending');
    assert.equal(audience.members.get(subscriberHash(email)).status, 'pending');
  });

  test('a subscriber who ticks the box again is one contact, with both forms as tags', async () => {
    start(both, { webhook: webhookSaysEmailed });
    const email = guest();
    await forms.flyer({ email, newsletter: true });
    await forms.request({ email, newsletter: true });
    assert.equal(audience.members.size, 1);
    const member = audience.members.get(subscriberHash(email));
    assert.equal(member.status, 'subscribed');
    assert.ok(member.tags.includes('Form: Flyer'));
    assert.ok(member.tags.includes('Form: Request'));
  });

  test('a Circle sign-up without the tick is refused and reaches nobody', async () => {
    start(both, { webhook: webhookSaysEmailed });
    const { status } = await forms.circle({ consent: false });
    assert.equal(status, 422);
    assert.equal(net.calls.length, 0);
  });

  test('the spam trap reaches nobody', async () => {
    start(both, { webhook: webhookSaysEmailed });
    const { body } = await forms.circle({ website: 'https://spam.example.test' });
    assert.deepEqual(body, { ok: true, delivered: true });
    await forms.villa({ website: 'x', newsletter: true });
    await forms.flyer({ website: 'x', newsletter: true });
    await forms.request({ website: 'x', newsletter: true });
    assert.equal(net.calls.length, 0);
  });

  test('Mailchimp failing does not fail a form the webhook took', async () => {
    start(both, {
      webhook: webhookSaysEmailed,
      audience: { refuse: { put: { status: 500, json: { title: 'Internal Server Error' } } } },
    });
    const circle = await forms.circle();
    assert.deepEqual(circle.body, { ok: true, delivered: true, confirmation: true });
    const villa = await forms.villa({ newsletter: true });
    assert.deepEqual(villa.body, { ok: true, delivered: true, confirmation: true });
    const request = await forms.request({ newsletter: true });
    assert.deepEqual(request.body, { ok: true, delivered: true, confirmation: true });
    const { flyerUrl, ...flyer } = (await forms.flyer({ newsletter: true })).body;
    assert.deepEqual(flyer, { ok: true, delivered: true, confirmation: true });
    assert.equal(typeof flyerUrl, 'string');
  });

  test('with double opt-in the answer says the guest still has to confirm', async () => {
    start({ ...both, MAILCHIMP_DOUBLE_OPT_IN: 'true' }, { webhook: webhookSaysEmailed });
    const { body } = await forms.circle();
    assert.equal(body.newsletter, 'pending');
    assert.equal((await forms.flyer({ newsletter: true })).body.newsletter, 'pending');
    assert.equal((await forms.request({ newsletter: true })).body.newsletter, 'pending');
  });

  test('nothing logged names a guest', async () => {
    start(both, { webhook: webhookSaysEmailed });
    const email = guest();
    await forms.circle({ email });
    await forms.villa({ email, newsletter: true });
    await forms.flyer({ email, newsletter: true });
    await forms.request({ email, newsletter: true });
    assert.equal(logs.text().includes(email), false);
    assert.equal(logs.text().includes('Jane'), false);
  });
});

describe('with Mailchimp connected and no webhook', () => {
  test('a Circle sign-up Mailchimp took counts as received', async () => {
    start(MAILCHIMP);
    const { status, body } = await forms.circle();
    assert.equal(status, 200);
    assert.deepEqual(body, {
      ok: true,
      delivered: true,
      confirmation: false,
      newsletter: 'subscribed',
    });
  });

  test('a Circle sign-up Mailchimp refused is offered as an email, as before', async () => {
    start(MAILCHIMP, {
      audience: { refuse: { put: { status: 401, json: { title: 'API Key Invalid' } } } },
    });
    const { status, body } = await forms.circle();
    assert.equal(status, 200);
    assert.deepEqual(body, { ok: true, delivered: false, confirmation: false });
  });

  test('a flyer, a "Notify me" and a request are still undelivered', async () => {
    start(MAILCHIMP);
    for (const form of ['flyer', 'notify', 'request']) {
      assert.equal((await forms[form]()).body.delivered, false);
    }
    assert.equal(net.calls.length, 0);
  });

  test('a villa inquiry with the box ticked subscribes, and is still undelivered', async () => {
    start(MAILCHIMP);
    const { body } = await forms.villa({ newsletter: true });
    assert.deepEqual(body, {
      ok: true,
      delivered: false,
      confirmation: false,
      newsletter: 'subscribed',
    });
  });

  test('a request with the box ticked subscribes, and is still undelivered', async () => {
    start(MAILCHIMP);
    const { body } = await forms.request({ newsletter: true });
    assert.deepEqual(body, {
      ok: true,
      delivered: false,
      confirmation: false,
      newsletter: 'subscribed',
    });
  });

  test('a flyer with the box ticked subscribes, and the flyer request is still undelivered', async () => {
    start(MAILCHIMP);
    const { flyerUrl, ...answer } = (await forms.flyer({ newsletter: true })).body;
    assert.deepEqual(answer, {
      ok: true,
      delivered: false,
      confirmation: false,
      newsletter: 'subscribed',
    });
    assert.equal(typeof flyerUrl, 'string');
  });
});

describe('a webhook that fails while Mailchimp works', () => {
  test('the Circle sign-up is kept by Mailchimp, so the form does not show an error', async () => {
    start({ ...WEBHOOK, ...MAILCHIMP }, { webhook: webhookDown });
    const { status, body } = await forms.circle();
    assert.equal(status, 200);
    assert.equal(body.delivered, true);
    assert.equal(body.newsletter, 'subscribed');
  });

  test('a villa inquiry is still an error: the newsletter is not the request', async () => {
    start({ ...WEBHOOK, ...MAILCHIMP }, { webhook: webhookDown });
    assert.equal((await forms.villa({ newsletter: true })).status, 502);
  });

  test('a request and a flyer with the box ticked are still errors too', async () => {
    start({ ...WEBHOOK, ...MAILCHIMP }, { webhook: webhookDown });
    assert.equal((await forms.request({ newsletter: true })).status, 502);
    assert.equal((await forms.flyer({ newsletter: true })).status, 502);
  });
});

describe('the request emails through Mailchimp Transactional', () => {
  test('off by default: a request sends none, with or without the webhook', async () => {
    start(WEBHOOK, { webhook: webhookSaysRecorded });
    await forms.request();
    await forms.villa();
    assert.equal(net.to('mandrill').length, 0);
  });

  test('the switch without a sender and a destination sends none', async () => {
    start(
      { MAILCHIMP_TRANSACTIONAL_ENABLED: 'true', MAILCHIMP_TRANSACTIONAL_API_KEY: 'test-not-real' },
      {},
    );
    const { body } = await forms.request();
    assert.deepEqual(body, { ok: true, delivered: false, confirmation: false });
    assert.equal(net.calls.length, 0);
  });

  test('on, without a webhook: the team is told, the guest thanked, the form says received', async () => {
    start(TRANSACTIONAL, { mandrill: mandrillSends });
    const email = guest();
    const { body } = await forms.request({ email });

    assert.deepEqual(body, { ok: true, delivered: true, confirmation: true });
    const [team, thanks] = net.to('mandrill').map((call) => call.body.message);
    assert.deepEqual(team.to, [{ email: 'team@example.test', type: 'to' }]);
    assert.equal(team.headers['Reply-To'], email);
    assert.match(team.text, /A quiet room, please\./);
    assert.deepEqual(thanks.to, [{ email, type: 'to' }]);
    assert.equal(thanks.text.includes('A quiet room'), false);
    assert.equal(net.to('mandrill').length, 2);
  });

  test('on: the team’s note says when the newsletter box was ticked, and only then', async () => {
    start(TRANSACTIONAL, { mandrill: mandrillSends });
    await forms.request({ newsletter: true });
    await forms.request();
    const [ticked, , clear] = net.to('mandrill').map((call) => call.body.message.text);
    assert.match(ticked, /Newsletter:\s+Yes/);
    assert.equal(clear.includes('Newsletter'), false);
  });

  test('on, with a webhook that has written to the guest: the team’s note only', async () => {
    start(
      { ...WEBHOOK, ...TRANSACTIONAL },
      { webhook: webhookSaysEmailed, mandrill: mandrillSends },
    );
    const { body } = await forms.request();
    assert.deepEqual(body, { ok: true, delivered: true, confirmation: true });
    assert.equal(net.to('webhook').length, 1);
    const notes = net.to('mandrill');
    assert.equal(notes.length, 1);
    assert.deepEqual(notes[0].body.message.to, [{ email: 'team@example.test', type: 'to' }]);
  });

  test('on, with a webhook that sends no email: the guest is thanked by Transactional', async () => {
    start(
      { ...WEBHOOK, ...TRANSACTIONAL },
      { webhook: webhookSaysRecorded, mandrill: mandrillSends },
    );
    const { body } = await forms.plan();
    assert.deepEqual(body, { ok: true, delivered: true, confirmation: true });
    assert.equal(net.to('mandrill').length, 2);
  });

  test('on, and the webhook fails: the team’s note makes it received', async () => {
    start({ ...WEBHOOK, ...TRANSACTIONAL }, { webhook: webhookDown, mandrill: mandrillSends });
    const { status, body } = await forms.villa();
    assert.equal(status, 200);
    assert.equal(body.delivered, true);
  });

  test('on, and Transactional refuses the sender: undelivered, and the guest is not thanked', async () => {
    start(TRANSACTIONAL, {
      mandrill: (call) => ({
        json: call.body.message.to.map(({ email }) => ({
          email,
          status: 'rejected',
          reject_reason: 'unsigned',
        })),
      }),
    });
    const { status, body } = await forms.request();
    assert.equal(status, 200);
    assert.deepEqual(body, { ok: true, delivered: false, confirmation: false });
    assert.equal(net.to('mandrill').length, 1);
  });

  test('a Circle sign-up, a flyer and a "Notify me" send no email here', async () => {
    start(
      { ...WEBHOOK, ...TRANSACTIONAL },
      { webhook: webhookSaysRecorded, mandrill: mandrillSends },
    );
    await forms.circle();
    await forms.flyer();
    await forms.notify();
    assert.equal(net.to('mandrill').length, 0);
  });
});
