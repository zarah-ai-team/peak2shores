/**
 * Stand-ins for the three services the forms talk to, so the tests never
 * touch the network: `fetch` is replaced for the length of a test, every call
 * is recorded, and a call to any other address fails the test.
 *
 * No real account, key or address is used anywhere in the tests: the values
 * below are made up.
 */
import assert from 'node:assert/strict';

/** Made-up settings: the shapes are right, the values belong to no account. */
export const WEBHOOK_URL = 'https://webhook.example.test/forms';
export const MAILCHIMP = {
  MAILCHIMP_API_KEY: 'test-key-not-real-us21',
  MAILCHIMP_AUDIENCE_ID: 'aud1234567',
};
export const TRANSACTIONAL = {
  MAILCHIMP_TRANSACTIONAL_ENABLED: 'true',
  MAILCHIMP_TRANSACTIONAL_API_KEY: 'test-transactional-key-not-real',
  MAILCHIMP_TRANSACTIONAL_FROM_EMAIL: 'sender@example.test',
  MAILCHIMP_TRANSACTIONAL_NOTIFY_TO: 'team@example.test',
};

/** Every variable the forms read, so a test starts from none of them. */
const FORM_VARIABLES = [
  'ENQUIRY_WEBHOOK_URL',
  'SUBSCRIBE_WEBHOOK_URL',
  'WEBHOOK_SECRET',
  'FORMS_WEBHOOK_SECRET',
  'MAILCHIMP_API_KEY',
  'MAILCHIMP_AUDIENCE_ID',
  'MAILCHIMP_SERVER_PREFIX',
  'MAILCHIMP_DOUBLE_OPT_IN',
  'MAILCHIMP_MERGE_FIELDS',
  'MAILCHIMP_MARKETING_PERMISSION_IDS',
  'MAILCHIMP_TRANSACTIONAL_ENABLED',
  'MAILCHIMP_TRANSACTIONAL_API_KEY',
  'MAILCHIMP_TRANSACTIONAL_FROM_EMAIL',
  'MAILCHIMP_TRANSACTIONAL_FROM_NAME',
  'MAILCHIMP_TRANSACTIONAL_REPLY_TO',
  'MAILCHIMP_TRANSACTIONAL_NOTIFY_TO',
  'MAILCHIMP_TRANSACTIONAL_ACKNOWLEDGE',
];

/** Sets exactly these variables (and none of the others) until `restore()`. */
export function setEnv(values = {}) {
  const before = Object.fromEntries(FORM_VARIABLES.map((name) => [name, process.env[name]]));
  for (const name of FORM_VARIABLES) delete process.env[name];
  Object.assign(process.env, values);
  return () => {
    for (const name of FORM_VARIABLES) {
      if (before[name] === undefined) delete process.env[name];
      else process.env[name] = before[name];
    }
  };
}

/** Keeps the console quiet and remembers what was logged, as one string. */
export function captureLogs() {
  const kept = { info: console.info, warn: console.warn, error: console.error };
  const lines = [];
  for (const level of Object.keys(kept)) {
    console[level] = (...parts) => {
      lines.push(
        parts.map((part) => (typeof part === 'string' ? part : JSON.stringify(part))).join(' '),
      );
    };
  }
  return {
    text: () => lines.join('\n'),
    restore: () => Object.assign(console, kept),
  };
}

function reply({ status = 200, json = {} }) {
  if (status === 204) return new Response(null, { status });
  return new Response(JSON.stringify(json), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

/**
 * A Mailchimp audience that behaves as the Marketing API documents:
 * add-or-update by the MD5 of the address, `status_if_new` for a new contact
 * only, tags that add up, notes. `existing` maps a subscriber hash to the
 * status the contact already has. `refuse` answers a step with an error.
 */
export function fakeAudience({ existing = {}, refuse = {} } = {}) {
  const members = new Map(
    Object.entries(existing).map(([hash, status]) => [
      hash,
      { status, tags: [], notes: [], fields: {} },
    ]),
  );
  const knownFields = new Set(refuse.unknownFields ? ['FNAME', 'LNAME'] : []);

  function handle(call) {
    const path = /^\/3\.0\/lists\/([^/]+)\/members\/([a-f0-9]{32})(\/tags|\/notes)?$/.exec(
      call.url.pathname,
    );
    assert.ok(path, `not a member address: ${call.url.pathname}`);
    const [, , hash, part] = path;
    const step = part ? part.slice(1) : call.method === 'PATCH' ? 'patch' : 'put';
    if (refuse[step]) return refuse[step];

    if (step === 'put') {
      const sent = call.body.merge_fields ?? {};
      if (refuse.unknownFields && Object.keys(sent).some((tag) => !knownFields.has(tag))) {
        return {
          status: 400,
          json: {
            title: 'Invalid Resource',
            status: 400,
            detail: 'Your merge fields were invalid.',
          },
        };
      }
      const member = members.get(hash) ?? {
        status: call.body.status_if_new,
        tags: [],
        notes: [],
        fields: {},
      };
      // An existing contact changes status only when `status` itself is sent.
      if (call.body.status) member.status = call.body.status;
      Object.assign(member.fields, sent);
      member.email = call.body.email_address;
      members.set(hash, member);
      return { json: { id: hash, email_address: member.email, status: member.status } };
    }

    const member = members.get(hash);
    if (!member) return { status: 404, json: { title: 'Resource Not Found', status: 404 } };
    if (step === 'patch') {
      member.status = call.body.status;
      return { json: { id: hash, status: member.status } };
    }
    if (step === 'tags') {
      for (const tag of call.body.tags) {
        if (tag.status === 'active' && !member.tags.includes(tag.name)) member.tags.push(tag.name);
      }
      return { status: 204 };
    }
    member.notes.push(call.body.note);
    return { json: { id: member.notes.length, note: call.body.note } };
  }

  return { members, handle, only: () => [...members.values()][0] };
}

/** The Google script's answer to a form: `{ ok: true, guestEmailed }`. */
export const webhookSaysEmailed = () => ({
  json: { ok: true, recorded: true, guestEmailed: true },
});
export const webhookSaysRecorded = () => ({
  json: { ok: true, recorded: true, guestEmailed: false },
});
export const webhookDown = () => ({ status: 500, json: {} });

/** Mailchimp Transactional's answer to a send: one result per recipient. */
export const mandrillSends = (call) => ({
  json: call.body.message.to.map(({ email }) => ({ email, status: 'sent', _id: 'test' })),
});

/**
 * Replaces `fetch`. `services` gives an answer for each one a test expects to
 * be called: `webhook`, `mailchimp` (a fakeAudience's `handle`) and
 * `mandrill`. Anything else is a failure, so no test can reach a real server.
 */
export function fakeFetch(services = {}) {
  const calls = [];
  const unexpected = [];
  const original = globalThis.fetch;
  globalThis.fetch = async (input, init = {}) => {
    const url = new URL(typeof input === 'string' ? input : (input.href ?? input.url));
    const call = {
      url,
      method: init.method ?? 'GET',
      headers: new Headers(init.headers),
      body: init.body ? JSON.parse(init.body) : undefined,
    };
    const service =
      url.origin + url.pathname === WEBHOOK_URL
        ? 'webhook'
        : url.hostname.endsWith('.api.mailchimp.com')
          ? 'mailchimp'
          : url.hostname === 'mandrillapp.com'
            ? 'mandrill'
            : null;
    call.service = service;
    calls.push(call);
    if (!service || !services[service]) {
      unexpected.push(`${call.method} ${url.origin}${url.pathname}`);
      throw new Error(`unexpected call to ${url.origin}${url.pathname}`);
    }
    return reply(services[service](call));
  };
  return {
    calls,
    to: (service) => calls.filter((call) => call.service === service),
    /** Puts `fetch` back, and fails the test if anything unexpected was called. */
    restore: () => {
      globalThis.fetch = original;
      assert.deepEqual(unexpected, [], 'a service no test expected was called');
    },
  };
}
