/**
 * The Circle in Mailchimp (src/lib/mailchimp.ts), against a stand-in audience:
 * no call leaves this computer. Run with `npm test`.
 */
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, test } from 'node:test';
import {
  isMailchimpConfigured,
  newsletterAccepted,
  subscribeToCircle,
  subscriberHash,
} from '../src/lib/mailchimp.ts';
import { captureLogs, fakeAudience, fakeFetch, MAILCHIMP, setEnv } from './support/mocks.mjs';

const ADDRESS = 'guest@example.test';
const HASH = subscriberHash(ADDRESS);

/** A Circle sign-up as /api/subscribe builds it. */
function signUp(over = {}) {
  return {
    kind: 'circle',
    form: 'circle',
    email: ADDRESS,
    page: '/journeys/swiss-elegance',
    pageUrl: 'https://peaks2shores.com/journeys/swiss-elegance',
    source: 'Instagram (story)',
    utm: { source: 'instagram', medium: 'story', campaign: 'spring-2027' },
    firstSource: 'Google (search)',
    consent: 'I agree to the Privacy Policy. Unsubscribe at any time.',
    sentAt: '2027-01-05T10:00:00.000Z',
    ...over,
  };
}

let env;
let logs;
let net;

function start({ settings = MAILCHIMP, audience = fakeAudience() } = {}) {
  env = setEnv(settings);
  net = fakeFetch({ mailchimp: audience.handle });
  return audience;
}

beforeEach(() => {
  logs = captureLogs();
});

afterEach(() => {
  logs.restore();
  env?.();
  net?.restore();
  env = net = undefined;
});

describe('consent', () => {
  test('without an opt-in Mailchimp is not called at all', async () => {
    start();
    const result = await subscribeToCircle(signUp(), { optIn: false });
    assert.deepEqual(result, { outcome: 'skipped', reason: 'no-consent' });
    assert.equal(net.calls.length, 0);
  });

  test('without an opt-in an existing subscription is left exactly as it is', async () => {
    const audience = start({ audience: fakeAudience({ existing: { [HASH]: 'subscribed' } }) });
    await subscribeToCircle(signUp({ kind: 'flyer', form: 'flyer', joinCircle: true }), {
      optIn: false,
    });
    assert.equal(net.calls.length, 0);
    assert.equal(audience.members.get(HASH).status, 'subscribed');
  });

  test('the sentence agreed to, the page and the time are kept on the contact', async () => {
    const audience = start();
    await subscribeToCircle(signUp(), { optIn: true });
    const [note] = audience.only().notes;
    assert.match(note, /Newsletter consent, given on the website\./);
    assert.match(note, /Agreed to: “I agree to the Privacy Policy\. Unsubscribe at any time\.”/);
    assert.match(note, /Page: https:\/\/peaks2shores\.com\/journeys\/swiss-elegance/);
    assert.match(note, /When: 2027-01-05T10:00:00\.000Z/);
    assert.ok(note.length <= 1000);
  });
});

describe('a new sign-up', () => {
  test('is added by the hash of its address, as subscribed, with the key as Basic auth', async () => {
    const audience = start();
    const result = await subscribeToCircle(signUp(), { optIn: true });

    assert.deepEqual(result, { outcome: 'subscribed' });
    assert.ok(newsletterAccepted(result));
    const [put] = net.calls;
    assert.equal(put.method, 'PUT');
    assert.equal(
      put.url.href,
      `https://us21.api.mailchimp.com/3.0/lists/aud1234567/members/${HASH}?skip_merge_validation=true`,
    );
    assert.equal(put.body.email_address, ADDRESS);
    assert.equal(put.body.status_if_new, 'subscribed');
    assert.equal(
      put.headers.get('authorization'),
      `Basic ${Buffer.from('peaks2shores:test-key-not-real-us21').toString('base64')}`,
    );
    assert.equal(audience.only().status, 'subscribed');
  });

  test('never sends `status`, so it cannot change a subscription that exists', async () => {
    start();
    await subscribeToCircle(signUp(), { optIn: true });
    assert.equal('status' in net.calls[0].body, false);
  });

  test('with double opt-in it is pending until the guest confirms', async () => {
    const audience = start({ settings: { ...MAILCHIMP, MAILCHIMP_DOUBLE_OPT_IN: 'true' } });
    const result = await subscribeToCircle(signUp(), { optIn: true });
    assert.deepEqual(result, { outcome: 'pending' });
    assert.equal(net.calls[0].body.status_if_new, 'pending');
    assert.equal(audience.only().status, 'pending');
  });

  test('carries the source, the UTM values, the page, the form and the journey', async () => {
    const audience = start();
    await subscribeToCircle(signUp(), { optIn: true, journey: 'Swiss Elegance' });

    assert.deepEqual(audience.only().fields, {
      SOURCE: 'Instagram (story)',
      UTMSOURCE: 'instagram',
      UTMMEDIUM: 'story',
      UTMCAMP: 'spring-2027',
      PAGE: '/journeys/swiss-elegance',
      FORM: 'The Circle',
      JOURNEY: 'Swiss Elegance',
    });
    assert.deepEqual(audience.only().tags, [
      'Website',
      'Form: The Circle',
      'Source: Instagram',
      'Campaign: spring-2027',
      'Journey: Swiss Elegance',
    ]);
    const tags = net.calls.find((call) => call.url.pathname.endsWith('/tags'));
    assert.equal(tags.method, 'POST');
    assert.ok(tags.body.tags.every((tag) => tag.status === 'active'));
  });

  test('a name becomes the first and last name fields', async () => {
    const audience = start();
    await subscribeToCircle(signUp({ name: 'Anne-Marie de la Tour' }), { optIn: true });
    assert.equal(audience.only().fields.FNAME, 'Anne-Marie');
    assert.equal(audience.only().fields.LNAME, 'de la Tour');
  });

  test('what a link supplied cannot write markup or line breaks into a tag', async () => {
    const audience = start();
    await subscribeToCircle(
      signUp({ source: 'evil<script>\n(x)', utm: { campaign: 'a"b<c>\u0000d' } }),
      { optIn: true },
    );
    for (const tag of audience.only().tags) assert.doesNotMatch(tag, /[<>"\n\u0000]/);
  });
});

describe('one contact per address', () => {
  test('the same address in another case is the same contact', async () => {
    const audience = start();
    await subscribeToCircle(signUp(), { optIn: true });
    await subscribeToCircle(signUp({ email: '  Guest@Example.TEST ' }), { optIn: true });
    assert.equal(audience.members.size, 1);
  });

  test('a second sign-up adds its tags to the first one’s', async () => {
    const audience = start();
    await subscribeToCircle(signUp(), { optIn: true, journey: 'Swiss Elegance' });
    await subscribeToCircle(signUp({ source: 'Direct', utm: undefined }), {
      optIn: true,
      journey: 'Italy Uncovered',
    });
    assert.equal(audience.members.size, 1);
    const { tags, notes } = audience.only();
    assert.ok(tags.includes('Journey: Swiss Elegance'));
    assert.ok(tags.includes('Journey: Italy Uncovered'));
    assert.ok(tags.includes('Source: Instagram'));
    assert.ok(tags.includes('Source: Direct'));
    assert.equal(notes.length, 2);
  });
});

describe('a contact who is there already', () => {
  test('subscribed stays subscribed, and no status is changed', async () => {
    const audience = start({ audience: fakeAudience({ existing: { [HASH]: 'subscribed' } }) });
    const result = await subscribeToCircle(signUp(), { optIn: true });
    assert.deepEqual(result, { outcome: 'subscribed' });
    assert.equal(
      net.calls.some((call) => call.method === 'PATCH'),
      false,
    );
    assert.equal(audience.members.get(HASH).status, 'subscribed');
  });

  test('unsubscribed is never set back to subscribed: Mailchimp asks them to confirm', async () => {
    const audience = start({ audience: fakeAudience({ existing: { [HASH]: 'unsubscribed' } }) });
    const result = await subscribeToCircle(signUp(), { optIn: true });

    assert.deepEqual(result, { outcome: 'pending' });
    const patch = net.calls.find((call) => call.method === 'PATCH');
    assert.deepEqual(patch.body, { status: 'pending' });
    assert.equal(audience.members.get(HASH).status, 'pending');
    assert.match(audience.only().notes[0], /Had unsubscribed before/);
  });

  test('an address Mailchimp cleaned after a bounce is reported, not forced', async () => {
    const audience = start({ audience: fakeAudience({ existing: { [HASH]: 'cleaned' } }) });
    const result = await subscribeToCircle(signUp(), { optIn: true });
    assert.deepEqual(result, { outcome: 'failed', reason: 'Cleaned' });
    assert.equal(
      net.calls.some((call) => call.method === 'PATCH'),
      false,
    );
    assert.equal(audience.members.get(HASH).status, 'cleaned');
  });

  test('an archived contact who signs up again gets what a new one would', async () => {
    const audience = start({ audience: fakeAudience({ existing: { [HASH]: 'archived' } }) });
    const result = await subscribeToCircle(signUp(), { optIn: true });
    assert.deepEqual(result, { outcome: 'subscribed' });
    assert.equal(audience.members.get(HASH).status, 'subscribed');
  });
});

describe('when Mailchimp says no', () => {
  test('an audience without the fields still gets the sign-up, with its tags', async () => {
    const audience = start({ audience: fakeAudience({ refuse: { unknownFields: true } }) });
    const result = await subscribeToCircle(signUp(), { optIn: true });

    assert.deepEqual(result, { outcome: 'subscribed' });
    const puts = net.calls.filter((call) => call.method === 'PUT');
    assert.equal(puts.length, 2);
    assert.ok('merge_fields' in puts[0].body);
    assert.equal('merge_fields' in puts[1].body, false);
    assert.ok(audience.only().tags.includes('Source: Instagram'));
  });

  test('MAILCHIMP_MERGE_FIELDS=off sends tags only', async () => {
    const audience = start({ settings: { ...MAILCHIMP, MAILCHIMP_MERGE_FIELDS: 'off' } });
    await subscribeToCircle(signUp(), { optIn: true });
    assert.equal('merge_fields' in net.calls[0].body, false);
    assert.ok(audience.only().tags.length > 0);
  });

  test('a refused key is a failure that throws nothing', async () => {
    start({
      audience: fakeAudience({
        refuse: { put: { status: 401, json: { title: 'API Key Invalid', status: 401 } } },
      }),
    });
    const result = await subscribeToCircle(signUp(), { optIn: true });
    assert.deepEqual(result, { outcome: 'failed', reason: 'API Key Invalid' });
    assert.equal(newsletterAccepted(result), false);
  });

  test('a network failure is a failure that throws nothing', async () => {
    env = setEnv(MAILCHIMP);
    const original = globalThis.fetch;
    globalThis.fetch = async () => {
      throw new TypeError('fetch failed');
    };
    try {
      const result = await subscribeToCircle(signUp(), { optIn: true });
      assert.deepEqual(result, { outcome: 'failed', reason: 'Unreachable' });
    } finally {
      globalThis.fetch = original;
    }
  });

  test('tags or the note failing does not lose the sign-up', async () => {
    const audience = start({
      audience: fakeAudience({
        refuse: {
          tags: { status: 500, json: { title: 'Internal Server Error' } },
          notes: { status: 500, json: { title: 'Internal Server Error' } },
        },
      }),
    });
    const result = await subscribeToCircle(signUp(), { optIn: true });
    assert.deepEqual(result, { outcome: 'subscribed' });
    assert.equal(audience.only().status, 'subscribed');
  });

  test('nothing logged names the guest, the key or Mailchimp’s detail', async () => {
    start({
      audience: fakeAudience({
        refuse: {
          put: {
            status: 400,
            json: {
              title: 'Invalid Resource',
              status: 400,
              detail: `${ADDRESS} looks fake or invalid, please enter a real email address.`,
            },
          },
        },
      }),
    });
    await subscribeToCircle(signUp(), { optIn: true });
    net.restore();
    net = fakeFetch({ mailchimp: fakeAudience().handle });
    await subscribeToCircle(signUp(), { optIn: true });

    const logged = logs.text();
    assert.ok(logged.includes('newsletter sign-up'), 'the outcome is logged');
    assert.equal(logged.includes(ADDRESS), false);
    assert.equal(logged.includes('guest@'), false);
    assert.equal(logged.includes(MAILCHIMP.MAILCHIMP_API_KEY), false);
    assert.equal(logged.includes('looks fake'), false);
  });
});

describe('settings', () => {
  test('nothing set: not configured, nothing called', async () => {
    start({ settings: {} });
    assert.equal(isMailchimpConfigured(), false);
    const result = await subscribeToCircle(signUp(), { optIn: true });
    assert.deepEqual(result, { outcome: 'skipped', reason: 'not-configured' });
    assert.equal(net.calls.length, 0);
  });

  test('a key without an audience, or the reverse, is not configured', async () => {
    start({ settings: { MAILCHIMP_API_KEY: MAILCHIMP.MAILCHIMP_API_KEY } });
    assert.equal(isMailchimpConfigured(), false);
    env();
    env = setEnv({ MAILCHIMP_AUDIENCE_ID: MAILCHIMP.MAILCHIMP_AUDIENCE_ID });
    assert.equal(isMailchimpConfigured(), false);
    assert.equal(net.calls.length, 0);
  });

  test('a key that names no data center needs MAILCHIMP_SERVER_PREFIX', async () => {
    start({ settings: { ...MAILCHIMP, MAILCHIMP_API_KEY: 'testkeywithoutsuffix' } });
    assert.equal(isMailchimpConfigured(), false);
    env();
    env = setEnv({
      ...MAILCHIMP,
      MAILCHIMP_API_KEY: 'testkeywithoutsuffix',
      MAILCHIMP_SERVER_PREFIX: 'US7',
    });
    await subscribeToCircle(signUp(), { optIn: true });
    assert.equal(net.calls[0].url.hostname, 'us7.api.mailchimp.com');
  });

  test('a server prefix that is not one cannot point the key at another host', async () => {
    start({ settings: { ...MAILCHIMP, MAILCHIMP_SERVER_PREFIX: 'evil.example.test/x' } });
    assert.equal(isMailchimpConfigured(), false);
    await subscribeToCircle(signUp(), { optIn: true });
    assert.equal(net.calls.length, 0);
  });

  test('marketing permissions are sent as granted when their ids are set', async () => {
    start({ settings: { ...MAILCHIMP, MAILCHIMP_MARKETING_PERMISSION_IDS: 'abc123, def456' } });
    await subscribeToCircle(signUp(), { optIn: true });
    assert.deepEqual(net.calls[0].body.marketing_permissions, [
      { marketing_permission_id: 'abc123', enabled: true },
      { marketing_permission_id: 'def456', enabled: true },
    ]);
  });
});
