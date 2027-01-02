/**
 * A request's two emails through Mailchimp Transactional
 * (src/lib/inquiryEmails.ts), against a stand-in for its send call: no email
 * is sent and no call leaves this computer. Run with `npm test`.
 */
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, test } from 'node:test';
import {
  acknowledgeGuest,
  guestNote,
  isInquiryEmailOn,
  notifyTeam,
  teamNote,
} from '../src/lib/inquiryEmails.ts';
import { captureLogs, fakeFetch, mandrillSends, setEnv, TRANSACTIONAL } from './support/mocks.mjs';

let guests = 0;
/** A request as /api/enquiry builds it, from a new address each time. */
function request(over = {}) {
  guests += 1;
  return {
    kind: 'request',
    form: 'request',
    name: 'Jane Example',
    email: `guest${guests}@example.test`,
    phone: '+41 79 000 00 00',
    guests: 2,
    message: 'We would love a quiet room.\nSecond line.',
    journey: 'Swiss Elegance',
    journeySlug: 'swiss-elegance',
    date: 'June 7 – 19, 2027',
    page: '/journeys/swiss-elegance',
    pageUrl: 'https://peaks2shores.com/journeys/swiss-elegance',
    source: 'Instagram (story)',
    utm: { source: 'instagram', medium: 'story', campaign: 'spring-2027' },
    consent: 'I agree to the Privacy Policy.',
    sentAt: '2027-01-05T10:00:00.000Z',
    ...over,
  };
}

let env;
let logs;
let net;

function start(settings = TRANSACTIONAL, mandrill = mandrillSends) {
  env = setEnv(settings);
  net = fakeFetch({ mandrill });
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

describe('off until it is set up', () => {
  test('with nothing set, no email is sent', async () => {
    start({});
    assert.equal(isInquiryEmailOn(), false);
    assert.equal(await notifyTeam(request()), 'skipped');
    assert.equal(await acknowledgeGuest(request(), { alreadyEmailed: false }), 'skipped');
    assert.equal(net.calls.length, 0);
  });

  test('a key, a sender and a destination are not enough without the switch', async () => {
    start({ ...TRANSACTIONAL, MAILCHIMP_TRANSACTIONAL_ENABLED: '' });
    assert.equal(isInquiryEmailOn(), false);
    assert.equal(await notifyTeam(request()), 'skipped');
    assert.equal(net.calls.length, 0);
  });

  for (const missing of [
    'MAILCHIMP_TRANSACTIONAL_API_KEY',
    'MAILCHIMP_TRANSACTIONAL_FROM_EMAIL',
    'MAILCHIMP_TRANSACTIONAL_NOTIFY_TO',
  ]) {
    test(`the switch alone is not enough: without ${missing} nothing is sent`, async () => {
      start({ ...TRANSACTIONAL, [missing]: '' });
      assert.equal(isInquiryEmailOn(), false);
      assert.equal(await notifyTeam(request()), 'skipped');
      assert.equal(await acknowledgeGuest(request(), { alreadyEmailed: false }), 'skipped');
      assert.equal(net.calls.length, 0);
      assert.match(logs.text(), new RegExp(missing));
    });
  }

  test('a sender that is not an address counts as missing', async () => {
    start({ ...TRANSACTIONAL, MAILCHIMP_TRANSACTIONAL_FROM_EMAIL: 'not an address' });
    assert.equal(isInquiryEmailOn(), false);
  });
});

describe('the note to the team', () => {
  test('goes to the destination, from the sender, and a reply answers the guest', async () => {
    start({
      ...TRANSACTIONAL,
      MAILCHIMP_TRANSACTIONAL_NOTIFY_TO: 'a@example.test, b@example.test',
    });
    const guest = request();
    assert.equal(await notifyTeam(guest), 'sent');

    const [call] = net.calls;
    assert.equal(call.method, 'POST');
    assert.equal(call.url.href, 'https://mandrillapp.com/api/1.4/messages/send');
    assert.equal(call.body.key, 'test-transactional-key-not-real');
    const { message } = call.body;
    assert.deepEqual(message.to, [
      { email: 'a@example.test', type: 'to' },
      { email: 'b@example.test', type: 'to' },
    ]);
    assert.equal(message.from_email, 'sender@example.test');
    assert.equal(message.from_name, 'Peaks2Shores');
    assert.equal(message.headers['Reply-To'], guest.email);
    assert.equal(message.subject, 'New request: Swiss Elegance, June 7 – 19, 2027 (Jane Example)');
    assert.equal(message.track_opens, false);
    assert.equal(message.track_clicks, false);
  });

  test('holds every detail of the request', () => {
    const { text } = teamNote(request({ email: 'jane@example.test', joinCircle: true }));
    for (const line of [
      'From the website: Jane Example, jane@example.test',
      'Type: Journey',
      'Phone: +41 79 000 00 00',
      'Guests: 2',
      'Journey: Swiss Elegance',
      'Dates: June 7 – 19, 2027',
      'Newsletter: Yes',
      'Page: https://peaks2shores.com/journeys/swiss-elegance',
      'Source: Instagram (story)',
      'UTM campaign: spring-2027',
      'Consent: I agree to the Privacy Policy.',
      'We would love a quiet room.\nSecond line.',
      'Reply to this email to answer the guest directly.',
    ]) {
      assert.ok(text.includes(line), `missing: ${line}`);
    }
  });

  test('a line break typed into a name cannot break the subject', () => {
    const { subject } = teamNote(request({ name: 'Jane\r\nBcc: x@example.test' }));
    assert.doesNotMatch(subject, /[\r\n]/);
  });

  test('is for requests only', async () => {
    start();
    for (const kind of ['circle', 'flyer', 'notify', 'acceptance']) {
      assert.equal(await notifyTeam(request({ kind })), 'skipped');
      assert.equal(await acknowledgeGuest(request({ kind }), { alreadyEmailed: false }), 'skipped');
    }
    assert.equal(net.calls.length, 0);
  });
});

describe('the acknowledgement to the guest', () => {
  test('goes to the guest, and a reply reaches the team', async () => {
    start();
    const guest = request();
    assert.equal(await acknowledgeGuest(guest, { alreadyEmailed: false }), 'sent');

    const { message } = net.calls[0].body;
    assert.deepEqual(message.to, [{ email: guest.email, type: 'to' }]);
    assert.equal(message.headers['Reply-To'], 'welcome@peaks2shores.com');
    assert.equal(message.subject, 'Your request: Swiss Elegance');
    assert.match(message.text, /^Dear Jane,/);
    assert.match(
      message.text,
      /Thank you for your request about Swiss Elegance, June 7 – 19, 2027\. It has reached us, and Marc will be in touch personally within two days\./,
    );
  });

  test('never repeats what the guest typed: no message, phone or address', () => {
    const guest = request({ message: 'Visit claim-prize.example now', name: 'claim-prize.top' });
    const { text, subject } = guestNote(guest);
    assert.match(text, /^Hello,/);
    for (const typed of ['claim-prize', guest.phone, guest.email]) {
      assert.equal(text.includes(typed), false);
      assert.equal(subject.includes(typed), false);
    }
  });

  test('is not sent when the webhook has already written to the guest', async () => {
    start();
    assert.equal(await acknowledgeGuest(request(), { alreadyEmailed: true }), 'skipped');
    assert.equal(net.calls.length, 0);
  });

  test('is sent once for the same request, not again within six hours', async () => {
    start();
    const guest = request();
    assert.equal(await acknowledgeGuest(guest, { alreadyEmailed: false }), 'sent');
    assert.equal(await acknowledgeGuest(guest, { alreadyEmailed: false }), 'skipped');
    assert.equal(net.calls.length, 1);
  });

  test('is not sent after the webhook’s own reply to the same request', async () => {
    start();
    const guest = request();
    await acknowledgeGuest(guest, { alreadyEmailed: true });
    assert.equal(await acknowledgeGuest(guest, { alreadyEmailed: false }), 'skipped');
    assert.equal(net.calls.length, 0);
  });

  test('one mailbox gets three at most, whatever it asks about', async () => {
    start();
    const email = request().email;
    const journeys = ['One', 'Two', 'Three', 'Four', 'Five'];
    const outcomes = [];
    for (const journey of journeys) {
      outcomes.push(await acknowledgeGuest(request({ email, journey }), { alreadyEmailed: false }));
    }
    assert.deepEqual(outcomes, ['sent', 'sent', 'sent', 'skipped', 'skipped']);
  });

  test('one that failed may be tried again', async () => {
    start(TRANSACTIONAL, () => ({ status: 500, json: { status: 'error', name: 'GeneralError' } }));
    const guest = request();
    assert.equal(await acknowledgeGuest(guest, { alreadyEmailed: false }), 'failed');
    net.restore();
    net = fakeFetch({ mandrill: mandrillSends });
    assert.equal(await acknowledgeGuest(guest, { alreadyEmailed: false }), 'sent');
  });

  test('MAILCHIMP_TRANSACTIONAL_ACKNOWLEDGE=false keeps the team’s note and drops this one', async () => {
    start({ ...TRANSACTIONAL, MAILCHIMP_TRANSACTIONAL_ACKNOWLEDGE: 'false' });
    assert.equal(await acknowledgeGuest(request(), { alreadyEmailed: false }), 'skipped');
    assert.equal(await notifyTeam(request()), 'sent');
    assert.equal(net.calls.length, 1);
  });
});

describe('when Mailchimp Transactional says no', () => {
  const refusals = {
    'an unverified sending domain': () => ({
      json: [{ email: 'team@example.test', status: 'rejected', reject_reason: 'unsigned' }],
    }),
    'an address it calls invalid': () => ({
      json: [{ email: 'team@example.test', status: 'invalid' }],
    }),
    'a paused account': () => ({
      json: [{ email: 'team@example.test', status: 'queued', queued_reason: 'sending-paused' }],
    }),
    'a refused key': () => ({
      status: 401,
      json: { status: 'error', code: 401, name: 'Invalid_Key', message: 'Invalid API key' },
    }),
  };
  for (const [what, answer] of Object.entries(refusals)) {
    test(`${what} is a failure, not a sent email`, async () => {
      start(TRANSACTIONAL, answer);
      assert.equal(await notifyTeam(request()), 'failed');
    });
  }

  test('a message queued in the ordinary way counts as sent', async () => {
    start(TRANSACTIONAL, () => ({ json: [{ email: 'team@example.test', status: 'queued' }] }));
    assert.equal(await notifyTeam(request()), 'sent');
  });

  test('a network failure is a failure that throws nothing', async () => {
    env = setEnv(TRANSACTIONAL);
    const original = globalThis.fetch;
    globalThis.fetch = async () => {
      throw new TypeError('fetch failed');
    };
    try {
      assert.equal(await notifyTeam(request()), 'failed');
    } finally {
      globalThis.fetch = original;
    }
  });

  test('nothing logged names the guest or the key', async () => {
    start(TRANSACTIONAL, refusals['an unverified sending domain']);
    const guest = request();
    await notifyTeam(guest);
    await acknowledgeGuest(guest, { alreadyEmailed: false });
    const logged = logs.text();
    assert.match(logged, /unsigned/);
    assert.equal(logged.includes(guest.email), false);
    assert.equal(logged.includes('Jane'), false);
    assert.equal(logged.includes(TRANSACTIONAL.MAILCHIMP_TRANSACTIONAL_API_KEY), false);
  });
});
