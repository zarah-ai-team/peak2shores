/**
 * Peaks2Shores: every request from the website in one Google Sheet, with an
 * automatic reply to the guest from welcome@peaks2shores.com and a note to
 * welcome@ with all the details (the client's list of 21 December 2026, B1,
 * B3, B4 and B5).
 *
 * HOW TO USE IT: docs/integrations/requests-setup.md, step by step. In short:
 * paste this whole file into the Apps Script editor of the Sheet (Extensions >
 * Apps Script), add the script property WEBHOOK_SECRET, run setup() once,
 * then deploy it as a web app that executes as welcome@peaks2shores.com with
 * access "Anyone", and put its URL and the secret into Vercel.
 *
 * WHAT THE WEBSITE SENDS (src/lib/delivery.ts, FormPayload), one JSON object
 * per request:
 *   kind        'request' | 'circle' | 'flyer' | 'notify'  (the tab it goes to)
 *   form        which form: 'request' (the pop-up), 'plan', 'villa' (the villa
 *               inquiry form), 'circle', 'flyer', 'notify-departure',
 *               'notify-destination'
 *   name, email, phone, guests, message
 *   journey, journeySlug, date   a journey and its departure's dates
 *   way         the Experiences page ("Safari")
 *   topic       a featured voyage or event, a collection or a journey in the making
 *   destination a destination still to come ("Kenya & Tanzania")
 *   addOn       a journey's add-ons, comma-separated ("Rome extension, Continue to The Soul of Sicily")
 *   joinCircle  the guest also asked for The Circle, by ticking the newsletter
 *               box of the flyer form, the request pop-up or the villa inquiry
 *               form. A flyer alone joins nobody.
 *   flyerUrl    flyer requests only
 *   page, pageUrl                the page it was sent from
 *   source      where this visit came from ("Instagram (story)", "Direct")
 *   utm         { source, medium, campaign, content, term } of this visit
 *   firstSource, firstSeen       the very first visit's source and date
 *   consent     the sentence the guest agreed to
 *   sentAt      when the website sent it
 *   secret      the shared secret (checked, never stored)
 * Every value the guest's reply repeats (the journey, its dates, the
 * experience, the destination) has been checked by the website against its
 * own pages; the guest's message is never repeated to them.
 *
 * And, since 27 December 2026, kind 'acceptance' (AcceptancePayload): a guest
 * accepted the booking conditions on /accept-terms, before the team sends the
 * secure payment link. Its fields:
 *   name, email, reference       who accepted, and for which booking
 *   serviceTerms                 the Service-Specific Terms & Conditions, by
 *                                the name and version in the team's link
 *   bookingTermsVersion, bookingTermsEffective, bookingTermsUrl
 *                                the Booking Terms & Conditions in force
 *   consent                      the sentence accepted
 *   sentAt, acceptedOn           when: a timestamp, and the same in words
 *   form, page, pageUrl, secret  as above
 * The website cannot know which bookings exist, and anyone can open the page. So
 * the team makes the links in the tab "Acceptance links", which signs them: the
 * page shows a reference and a document only when they come from such a link.
 * Each acceptance is compared with that tab, and the row says whether they agree.
 * Only then does the guest get the confirmation, in the tab's own words;
 * otherwise welcome@ is asked to look into it first.
 *
 * WHAT IT ANSWERS: { ok: true, guestEmailed: true|false } once the request is
 * in the Sheet (or, if the Sheet failed, in welcome@'s inbox), else
 * { ok: false, error }. The website shows the guest its "email us instead"
 * fallback whenever ok is not true. The website waits 25 seconds for the
 * answer, so the script keeps its own waiting short (10 seconds for the Sheet).
 *
 * LIMITS: the forms email whatever address they are given, so one mailbox gets
 * the same automatic reply (the same form about the same thing) once every 6
 * hours, and at most SETTINGS.repliesPerMailbox replies in that time, whatever
 * they are about. A repeat is still written to the Sheet, but sends nothing to
 * the guest, and only a repeated request or acceptance is told to welcome@. And
 * when the day's email quota runs low (SETTINGS.mailReserve), guests get no
 * automatic reply and welcome@ gets notes about requests and acceptances only,
 * so the last emails of the day go to those.
 *
 * No prices appear in any email.
 */

/* -- Settings you may change ------------------------------------------------ */

const SETTINGS = {
  /**
   * The address guests see: the Reply-To and the signature of every guest
   * email. The emails come from the account the web app executes as.
   */
  guestEmail: 'welcome@peaks2shores.com',
  /**
   * Who receives the note about each request. Script property TEAM_EMAIL
   * overrides it; guests still see guestEmail.
   */
  teamEmail: 'welcome@peaks2shores.com',
  /** The name the emails come from. */
  senderName: 'Peaks2Shores',
  /** Who will be in touch, in the replies. */
  founder: 'Marc',
  siteUrl: 'https://peaks2shores.com',
  /**
   * The address this website answers at: the start of each link in LINKS.tab.
   * Once peaks2shores.com points at it, put that here and run setup() again.
   */
  linkSite: 'https://peak2shores-theta.vercel.app',
  /** Whether welcome@ gets an email for each kind (the row is always written). */
  tellTeam: { request: true, circle: true, flyer: true, notify: true, acceptance: true },
  /** Hours before the same address gets the same automatic reply again (6 at most). */
  replyOncePerHours: 6,
  /** Emails kept back each day for the notes about requests and acceptances. */
  mailReserve: 20,
  /** Automatic replies one mailbox may get in replyOncePerHours, whatever it asks about. */
  repliesPerMailbox: 10,
};

/** The Sheet's tab for each kind. */
const TABS = {
  request: 'Requests',
  circle: 'Circle',
  flyer: 'Flyers',
  notify: 'Notify',
  acceptance: 'Acceptances',
};

/**
 * The tab where the team makes a guest's link to /accept-terms: two columns to
 * fill in, and the link, which onEdit() writes beside them.
 */
const LINKS = {
  tab: 'Acceptance links',
  reference: 'Booking reference',
  document: 'Service-Specific Terms & Conditions',
  link: 'Link for the guest',
};

/* -- The columns ---------------------------------------------------------------
   Each tab's columns, in order, as [header, value]. Columns are found by their
   header, so they can be moved, and new ones added by hand are left alone. A
   column removed by hand comes back at the end with the next row. */

const ATTRIBUTION = [
  ['Page', (p) => p.pageUrl || p.page],
  ['Source (this visit)', (p) => p.source],
  ['UTM source', (p) => utm(p, 'source')],
  ['UTM medium', (p) => utm(p, 'medium')],
  ['UTM campaign', (p) => utm(p, 'campaign')],
  ['UTM content', (p) => utm(p, 'content')],
  ['UTM term', (p) => utm(p, 'term')],
  ['First source', (p) => p.firstSource],
  ['First visit', (p) => p.firstSeen],
  ['Consent', (p) => p.consent],
  ['Guest emailed', () => ''],
];

const COLUMNS = {
  request: [
    ['Received', () => new Date()],
    ['Type', (p) => requestType(p)],
    ['Name', (p) => p.name],
    ['Email', (p) => p.email],
    ['Phone', (p) => p.phone],
    ['Guests', (p) => p.guests],
    ['Journey', (p) => p.journey],
    ['Date', (p) => p.date],
    ['Experience', (p) => p.way],
    ['About', (p) => p.topic],
    ['Destination', (p) => p.destination],
    ['Add-on', (p) => p.addOn],
    ['Message', (p) => p.message],
    ['Form', (p) => p.form],
    ['Newsletter', (p) => (p.joinCircle ? 'Yes' : '')],
    ...ATTRIBUTION,
    ['Status', () => ''],
  ],
  circle: [['Received', () => new Date()], ['Email', (p) => p.email], ...ATTRIBUTION],
  flyer: [
    ['Received', () => new Date()],
    ['Email', (p) => p.email],
    ['Journey', (p) => p.journey],
    ['Join The Circle', (p) => (p.joinCircle ? 'Yes' : 'No')],
    ['Flyer link', (p) => p.flyerUrl],
    ...ATTRIBUTION,
    ['Flyer sent', () => ''],
  ],
  notify: [
    ['Received', () => new Date()],
    ['Type', (p) => (p.journey ? 'Sold-out departure' : 'Destination to come')],
    ['Email', (p) => p.email],
    ['Journey', (p) => p.journey],
    ['Date', (p) => p.date],
    ['Destination', (p) => p.destination],
    ['About', (p) => p.topic],
    ...ATTRIBUTION,
    ['Notified', () => ''],
  ],
  acceptance: [
    ['Accepted', (p) => new Date(p.sentAt)],
    ['Name', (p) => p.name],
    ['Email', (p) => p.email],
    ['Booking reference', (p) => p.reference],
    ['Service-Specific Terms & Conditions', (p) => p.serviceTerms || 'Not named in the link'],
    [
      'Booking Terms & Conditions',
      (p) => 'Version ' + p.bookingTermsVersion + ', effective ' + p.bookingTermsEffective,
    ],
    ['Sentence accepted', (p) => p.consent],
    ['Link check', (p) => p.link.check],
    ['Guest emailed', () => ''],
    ['Payment link sent', () => ''],
  ],
};

/* -- The web app -------------------------------------------------------------- */

function doPost(e) {
  let payload;
  try {
    payload = JSON.parse((e && e.postData && e.postData.contents) || '');
  } catch (err) {
    return answer({ ok: false, error: 'not-json' });
  }
  const secret = property('WEBHOOK_SECRET');
  if (!secret) return answer({ ok: false, error: 'no-secret-set' });
  if (!payload || !sameSecret(payload.secret, secret)) {
    return answer({ ok: false, error: 'unauthorized' });
  }
  delete payload.secret;
  const problem = problemWith(payload);
  if (problem) return answer({ ok: false, error: problem });
  try {
    return answer(handle(tidy(payload)));
  } catch (err) {
    console.error('Unexpected: ' + err);
    return answer({ ok: false, error: 'script-error' });
  }
}

/** Opening the web app's address in a browser shows that it is running. */
function doGet() {
  return ContentService.createTextOutput('Peaks2Shores requests: ready.');
}

/**
 * Records the request, tells the team, then replies to the guest. The guest
 * is only told it has reached us once it is in the Sheet or in the team's
 * inbox. Once it is recorded, nothing that follows can turn the answer into a
 * failure: the website would ask the guest to send it again.
 */
function handle(p) {
  if (p.kind === 'acceptance') p.link = checkLink(p);
  let saved = null;
  let circleSaved = null;
  const lock = LockService.getScriptLock();
  try {
    // Short, so the whole run stays well inside the website's 25 seconds. A
    // request that cannot get in is still recorded in the team's note.
    lock.waitLock(10000);
    saved = saveRow(p);
    // A guest who also asked for The Circle (with a flyer, or with the villa
    // inquiry form's newsletter box) goes on the Circle list too, unless the
    // address is on it already.
    if ((p.kind === 'flyer' || p.kind === 'request') && p.joinCircle) {
      try {
        if (!inCircle(p.email)) circleSaved = saveRow(Object.assign({}, p, { kind: 'circle' }));
      } catch (err) {
        console.error('Circle row: ' + err);
      }
    }
  } catch (err) {
    console.error('Sheet: ' + err);
  } finally {
    // Written for certain before the next request takes its turn.
    try {
      SpreadsheetApp.flush();
    } catch (err) {
      console.error('Sheet flush: ' + err);
    }
    lock.releaseLock();
  }

  const first = firstReply(p);
  let teamTold = false;
  // When the row could not be written, the team's email is the record. A
  // repeat, or any other form near the day's limit, is not worth one: only the
  // notes about requests and acceptances always go.
  const alwaysTold = p.kind === 'request' || p.kind === 'acceptance';
  const noteWanted =
    SETTINGS.tellTeam[p.kind] && (alwaysTold || (first && mailLeft() > SETTINGS.mailReserve));
  if (noteWanted || !saved) {
    try {
      tellTeam(p, saved, circleSaved);
      teamTold = true;
    } catch (err) {
      console.error('Team email: ' + err);
    }
  }
  if (!saved && !teamTold) {
    if (first) forgetReply(p);
    return { ok: false, error: 'not-recorded' };
  }

  // What the Sheet says under "Guest emailed".
  let reply = 'No';
  if (p.kind === 'acceptance' && p.link.check !== 'OK') {
    // Anyone can type a reference and an address: no email says "recorded, the
    // payment link is next" for a booking that is not in the tab.
    if (first) forgetReply(p);
    reply = 'No (check the link)';
  } else if (!first) {
    reply = 'No (already emailed)';
  } else if (mailLeft() <= SETTINGS.mailReserve) {
    forgetReply(p);
    reply = 'No (daily limit)';
  } else {
    try {
      replyToGuest(p);
      reply = 'Yes';
    } catch (err) {
      forgetReply(p);
      console.error('Guest email: ' + err);
    }
  }
  const guestEmailed = reply === 'Yes';

  try {
    if (saved) {
      setCell(saved, 'Guest emailed', reply);
      if (p.kind === 'flyer') {
        const flyer =
          p.flyerUrl && guestEmailed
            ? 'Yes'
            : reply === 'No (already emailed)'
              ? 'See the earlier row'
              : 'To send';
        setCell(saved, 'Flyer sent', flyer);
      }
    }
    if (circleSaved) setCell(circleSaved, 'Guest emailed', reply);
  } catch (err) {
    console.error('Sheet status: ' + err);
  }
  return { ok: true, recorded: Boolean(saved), guestEmailed: guestEmailed };
}

/* -- One reply per mailbox ------------------------------------------------------ */

/** What makes two replies the same: the form, what it is about, the mailbox. */
function replyKey(p) {
  const about = {
    circle: [],
    // A corrected acceptance is confirmed again.
    acceptance: [p.reference, p.serviceTerms, p.name],
  }[p.kind] || [p.journeySlug, p.date, p.topic, p.destination, p.way];
  return (
    'reply:' + scrambled(p.kind + '|' + about.filter(Boolean).join('/') + '|' + mailbox(p.email))
  );
}

/** The key under which a mailbox's replies are counted. */
function countKey(p) {
  return 'replies:' + scrambled(mailbox(p.email));
}

function scrambled(text) {
  return Utilities.base64EncodeWebSafe(
    Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, text, Utilities.Charset.UTF_8),
  );
}

/** The mailbox behind an address: no "+tag", and at Gmail no dots. */
function mailbox(email) {
  const at = email.lastIndexOf('@');
  let user = email.slice(0, at).split('+')[0];
  let host = email.slice(at + 1);
  if (host === 'googlemail.com') host = 'gmail.com';
  if (host === 'gmail.com') user = user.replace(/\./g, '');
  return user + '@' + host;
}

/**
 * True, and noted for SETTINGS.replyOncePerHours, when this mailbox has not
 * had this reply lately, nor its fill of others. Only a hash of the address is kept, in the script's
 * cache, which forgets it by itself. If the cache cannot be read, the guest
 * gets the reply.
 */
function firstReply(p) {
  try {
    const cache = CacheService.getScriptCache();
    const key = replyKey(p);
    if (cache.get(key)) return false;
    const sent = Number(cache.get(countKey(p))) || 0;
    if (sent >= SETTINGS.repliesPerMailbox) return false;
    const seconds = Math.min(Math.max(SETTINGS.replyOncePerHours, 0), 6) * 3600;
    if (seconds) {
      cache.put(key, '1', seconds);
      cache.put(countKey(p), String(sent + 1), seconds);
    }
  } catch (err) {
    console.error('Reply cache: ' + err);
  }
  return true;
}

/** Lets the reply go again: after a reply that could not be sent, or for a test. */
function forgetReply(p) {
  try {
    const cache = CacheService.getScriptCache();
    const key = replyKey(p);
    if (!cache.get(key)) return;
    cache.remove(key);
    const sent = Number(cache.get(countKey(p))) || 0;
    if (sent > 1) cache.put(countKey(p), String(sent - 1), 21600);
    else cache.remove(countKey(p));
  } catch (err) {
    console.error('Reply cache: ' + err);
  }
}

/** Emails the account may still send today (0 if Google cannot say). */
function mailLeft() {
  try {
    return MailApp.getRemainingDailyQuota();
  } catch (err) {
    console.error('Quota: ' + err);
    return 0;
  }
}

/* -- The Sheet ------------------------------------------------------------------ */

function spreadsheet() {
  const id = property('SHEET_ID');
  return id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
}

function tab(kind) {
  const book = spreadsheet();
  return book.getSheetByName(TABS[kind]) || book.insertSheet(TABS[kind]);
}

/** The header row, with any of `wanted` that is missing added at the end. */
function headers(sheet, wanted) {
  const width = sheet.getLastColumn();
  let row = width ? sheet.getRange(1, 1, 1, width).getValues()[0].map(String) : [];
  if (!row.some(Boolean)) row = [];
  const missing = wanted.filter((h) => row.indexOf(h) === -1);
  if (missing.length) {
    sheet.getRange(1, row.length + 1, 1, missing.length).setValues([missing]);
    row = row.concat(missing);
    sheet.getRange(1, 1, 1, row.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return row;
}

function saveRow(p) {
  const sheet = tab(p.kind);
  const columns = COLUMNS[p.kind];
  const names = headers(
    sheet,
    columns.map((c) => c[0]),
  );
  const valueOf = {};
  columns.forEach((c) => (valueOf[c[0]] = c[1]));
  // An acceptance is kept as it was given: the Sheet may not read a reference
  // such as "2027-01" as a date, nor drop the zero of "014".
  const asText = p.kind === 'acceptance';
  sheet.appendRow(names.map((name) => (valueOf[name] ? cell(valueOf[name](p), asText) : '')));
  return { sheet: sheet, row: sheet.getLastRow(), names: names };
}

/** Whether the address is on the Circle tab already. */
function inCircle(email) {
  const sheet = tab('circle');
  const last = sheet.getLastRow();
  if (last < 2) return false;
  const names = headers(
    sheet,
    COLUMNS.circle.map((c) => c[0]),
  );
  const listed = sheet.getRange(2, names.indexOf('Email') + 1, last - 1, 1).getValues();
  return listed.some((row) => String(row[0]).trim().toLowerCase() === email);
}

function setCell(saved, header, value) {
  const column = saved.names.indexOf(header);
  if (column !== -1) saved.sheet.getRange(saved.row, column + 1).setValue(value);
}

/**
 * A value as the Sheet should hold it: text that starts like a formula stays
 * text, and with `asText` so does everything written.
 */
function cell(value, asText) {
  if (value === undefined || value === null || value === '') return '';
  if (value instanceof Date || typeof value === 'number') return value;
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  const text = String(value);
  return asText || /^[=+\-@]/.test(text) ? "'" + text : text;
}

/* -- The links to /accept-terms --------------------------------------------------- */

/**
 * What the website takes as a booking reference and as the name of a document
 * (src/lib/forms.ts: bookingReference, serviceTermsName). Change both together.
 */
const REFERENCE = /^#?[\p{L}\p{N}][\p{L}\p{M}\p{N} ._/#-]*$/u;
const DOCUMENT = /^[\p{L}\p{N}][\p{L}\p{M}\p{N} .,:;'‘’&+/()#_·–—-]*$/u;
const WEB_ADDRESS = /[\p{L}\p{N}-]\.\p{L}{2,}/u;
const LONGEST = { reference: 40, document: 120 };

/**
 * Google runs this by itself after every edit made by hand: once a row of the
 * tab "Acceptance links" has its reference and its document, the link stands
 * beside them.
 */
function onEdit(e) {
  const sheet = e.range.getSheet();
  if (sheet.getName() !== LINKS.tab) return;
  const from = Math.max(e.range.getRow(), 2);
  writeLinks(sheet, from, e.range.getLastRow() - from + 1);
}

/** Writes the links of `count` rows, from row `from` on. */
function writeLinks(sheet, from, count) {
  if (count < 1) return;
  const names = headers(sheet, [LINKS.reference, LINKS.document, LINKS.link]);
  const rows = sheet.getRange(from, 1, count, names.length).getDisplayValues();
  const links = rows.map((row) => [
    linkFor(row[names.indexOf(LINKS.reference)], row[names.indexOf(LINKS.document)]),
  ]);
  sheet.getRange(from, names.indexOf(LINKS.link) + 1, count, 1).setValues(links);
}

/** A guest's link, or in its place what is still missing or cannot be used. */
function linkFor(givenReference, givenDocument) {
  const reference = oneLine(givenReference).replace(/[\p{Pd}\u2212]/gu, '-');
  const doc = oneLine(givenDocument);
  if (!reference && !doc) return '';
  if (!reference) return 'Add the booking reference';
  if (!doc) return 'Add the document, with its version';
  const usable = (text, rule, longest) =>
    text.length <= longest && rule.test(text) && !WEB_ADDRESS.test(text);
  if (!usable(reference, REFERENCE, LONGEST.reference)) {
    return 'Reference: letters, digits and dashes only, ' + LONGEST.reference + ' at most';
  }
  if (!usable(doc, DOCUMENT, LONGEST.document)) {
    return (
      'Document: no quotation marks, no web address, ' + LONGEST.document + ' characters at most'
    );
  }
  const secret = property('WEBHOOK_SECRET');
  if (!secret) return 'Add the script property WEBHOOK_SECRET, then run setup';
  const page = SETTINGS.linkSite.replace(/\/+$/, '') + '/accept-terms';
  const link = page + '?ref=' + inAddress(reference) + '&doc=' + inAddress(doc);
  return link + '&sig=' + signatureOf(reference, doc, secret);
}

/**
 * A link's signature: only who has the secret can make it, so nobody else can
 * put words on the page. The website makes the same sum before it shows what a
 * link says (src/lib/acceptanceLink.ts): change both together.
 */
function signatureOf(reference, doc, secret) {
  return Utilities.computeHmacSha256Signature(
    ['accept-terms', reference, doc].join('\n'),
    secret,
    Utilities.Charset.UTF_8,
  )
    .map((byte) => ('0' + (byte & 255).toString(16)).slice(-2))
    .join('')
    .slice(0, 32);
}

/** Text for an address, without a mark that a mail program would not take as part of a link. */
function inAddress(text) {
  return encodeURIComponent(text).replace(
    /[.'()]/g,
    (mark) => '%' + mark.charCodeAt(0).toString(16).toUpperCase(),
  );
}

/**
 * Compares an acceptance with the tab "Acceptance links". The last row of its
 * reference counts, since a new version of a document gets a new row.
 * `check` is what the Sheet says under "Link check"; `reference` and `document`
 * are the team's own words, or '' where they differ.
 */
function checkLink(p) {
  const link = { check: 'Check the reference', reference: '', document: '' };
  try {
    const sheet = spreadsheet().getSheetByName(LINKS.tab);
    const last = sheet ? sheet.getLastRow() : 0;
    if (last < 2) return link;
    const names = headers(sheet, []);
    const made = sheet
      .getRange(2, 1, last - 1, names.length)
      .getDisplayValues()
      .map((row) => ({
        reference: oneLine(row[names.indexOf(LINKS.reference)]),
        document: oneLine(row[names.indexOf(LINKS.document)]),
      }))
      .filter((row) => alike(row.reference, p.reference))
      .pop();
    if (!made) return link;
    link.reference = made.reference;
    if (alike(made.document, p.serviceTerms)) {
      link.check = 'OK';
      link.document = made.document;
    } else {
      link.check = 'Check the document';
    }
  } catch (err) {
    console.error('Link check: ' + err);
  }
  return link;
}

/** Whether two texts say the same, whatever their capitals, spaces and dashes. */
function alike(a, b) {
  const plain = (text) =>
    String(text || '')
      .toLowerCase()
      .split(/[^\p{L}\p{M}\p{N}]+/u)
      .filter(Boolean)
      .join('-');
  return plain(a) !== '' && plain(a) === plain(b);
}

/** Text on one line, its spaces tidied, with nothing invisible in it. */
function oneLine(text) {
  return String(text || '')
    .replace(/\p{Cf}/gu, '')
    .replace(/[\s\p{C}]+/gu, ' ')
    .trim();
}

/* -- The emails ----------------------------------------------------------------- */

/** The guest's replies go to welcome@ whatever TEAM_EMAIL says. */
function replyToGuest(p) {
  const mail = guestMail(p);
  MailApp.sendEmail({
    to: p.email,
    subject: mail.subject,
    body: mail.lines.join('\n'),
    name: SETTINGS.senderName,
    replyTo: SETTINGS.guestEmail,
  });
}

/** The automatic reply: plain, warm, signed Peaks2Shores. */
function guestMail(p) {
  const sign = [
    '',
    'Warm regards,',
    '',
    'Peaks2Shores',
    SETTINGS.guestEmail,
    SETTINGS.siteUrl.replace(/^https?:\/\//, ''),
  ];
  const hello = greeting(p);

  if (p.kind === 'circle') {
    return {
      subject: 'Welcome to The Circle',
      lines: [
        hello,
        '',
        'Welcome to The Circle. You’ll be among the first to hear of new journeys, the places we love and the stories behind them. We write only when there is something worth sharing.',
        '',
        'If you didn’t sign up, or would rather not hear from us, simply reply to this email and we’ll remove you.',
      ].concat(sign),
    };
  }

  if (p.kind === 'flyer') {
    const lines = [hello, ''];
    if (p.flyerUrl) {
      lines.push(
        'Thank you for your interest in ' + p.journey + '. Your journey flyer is here:',
        '',
        p.flyerUrl,
      );
    } else {
      lines.push(
        'Thank you for your interest in ' +
          p.journey +
          '. Its journey flyer is being finalized, and we’ll send it to you as soon as it’s ready.',
      );
    }
    if (p.joinCircle) {
      lines.push(
        '',
        'You’re now also part of The Circle, so you’ll be among the first to hear of new journeys. To leave at any time, simply reply to this email.',
      );
    }
    lines.push('', 'Should you have any questions about the journey, simply reply to this email.');
    return { subject: 'Your journey flyer: ' + p.journey, lines: lines.concat(sign) };
  }

  if (p.kind === 'notify') {
    const departure = Boolean(p.journey);
    return {
      subject: 'We’ll let you know: ' + (departure ? p.journey : p.destination),
      lines: [
        hello,
        '',
        departure
          ? 'Thank you. ' +
            (p.date ? 'The ' + p.date + ' departure' : 'This departure') +
            ' of ' +
            p.journey +
            ' is fully reserved at the moment. We’ve noted your email and will let you know if a place opens.'
          : 'Thank you. We’ve noted your email and will let you know as soon as our journey to ' +
            p.destination +
            ' opens for booking.',
        '',
        'We’ll write to you about this only.',
      ].concat(sign),
    };
  }

  if (p.kind === 'acceptance') {
    return {
      subject: 'Your acceptance of the booking conditions',
      lines: [
        hello,
        '',
        'Thank you. We have recorded your acceptance of the booking conditions, given on ' +
          p.acceptedOn +
          ':',
        '',
        '“' + p.consent + '”',
        '',
        'Booking reference: ' + p.link.reference,
        'Booking Terms & Conditions, effective ' +
          p.bookingTermsEffective +
          ': ' +
          p.bookingTermsUrl,
        'Service-Specific Terms & Conditions: ' + p.link.document,
        '',
        'We will send you the secure payment link next.',
        '',
        'If you did not accept these conditions, or if anything is not right, simply reply to this email.',
      ].concat(sign),
    };
  }

  // A request.
  const about = aboutOf(p);
  return {
    subject:
      'Your request: ' +
      (p.journey ||
        p.topic ||
        p.destination ||
        (p.form === 'villa' ? 'a Private Villa' : 'a Private Journey')),
    lines: [
      hello,
      '',
      'Thank you for your request about ' +
        about +
        '. It has reached us, and ' +
        SETTINGS.founder +
        ' will be in touch personally within two days.',
    ]
      .concat(
        // A request with its newsletter box ticked (the pop-up, the villa
        // inquiry): the guest is told so, and how to leave, as with a flyer.
        p.joinCircle
          ? [
              '',
              'You’re now also part of The Circle, so you’ll be among the first to hear of new journeys. To leave at any time, simply reply to this email.',
            ]
          : [],
      )
      .concat(['', 'Should anything come to mind in the meantime, simply reply to this email.'])
      .concat(sign),
  };
}

/** The note to welcome@ (or TEAM_EMAIL): every detail, and Reply goes to the guest. */
function tellTeam(p, saved, circleSaved) {
  const who = p.name ? p.name + ', ' + p.email : p.email;
  const subjects = {
    request: 'New request: ' + aboutOf(p) + ' (' + (p.name || p.email) + ')',
    circle: 'New Circle member: ' + p.email,
    flyer: 'Flyer request: ' + p.journey + ' (' + p.email + ')',
    notify:
      'Notify me: ' +
      (p.journey ? [p.journey, p.date].filter(Boolean).join(', ') : p.destination) +
      ' (' +
      p.email +
      ')',
    acceptance:
      (p.kind === 'acceptance' && p.link.check !== 'OK' ? 'Check first: conditions' : 'Conditions') +
      ' accepted: ' +
      p.reference +
      ' (' +
      p.name +
      ')',
  };
  const lines = ['From the website: ' + who, ''];
  COLUMNS[p.kind].forEach((c) => {
    const name = c[0];
    if (name === 'Received' || name === 'Guest emailed' || name === 'Status') return;
    if (name === 'Flyer sent' || name === 'Notified') return;
    const value = name === 'Accepted' ? p.acceptedOn : c[1](p);
    if (value !== undefined && value !== null && value !== '') lines.push(name + ': ' + value);
  });
  lines.push('');
  const tabs = TABS[p.kind] + (circleSaved ? ' (and ' + TABS.circle + ')' : '');
  lines.push(
    saved
      ? 'In the Sheet, tab ' + tabs + ': ' + spreadsheet().getUrl()
      : 'NOT in the Sheet: it could not be written. Please add it by hand.',
  );
  if (p.kind === 'request') lines.push('Reply to this email to answer the guest directly.');
  if (p.kind === 'acceptance') {
    const doubt = p.link.reference
      ? 'the tab “' + LINKS.tab + '” names another document for this reference.'
      : 'this booking reference is not in the tab “' + LINKS.tab + '”.';
    lines.push(
      '',
      p.link.check === 'OK'
        ? 'Next: compare the name and the email with the booking, then send the payment link.'
        : 'Check first: ' +
            doubt +
            ' The guest has had no confirmation. Write to them, and send the payment link, only once that is clear.',
      'Reply to this email to write to the guest directly.',
    );
  }

  MailApp.sendEmail({
    to: teamEmail(),
    subject: subjects[p.kind],
    body: lines.join('\n'),
    name: 'Peaks2Shores website',
    replyTo: p.email,
  });
}

/* -- Words ------------------------------------------------------------------------ */

/** What a request is about, for a sentence: "Swiss Elegance, June 7 – 19, 2027". */
function aboutOf(p) {
  if (p.journey) {
    return [p.journey, p.date].filter(Boolean).join(', ') + (p.addOn ? ' (' + p.addOn + ')' : '');
  }
  if (p.topic) return [p.topic, p.date].filter(Boolean).join(', ');
  if (p.destination) return 'our journey to ' + p.destination;
  if (p.form === 'villa') return 'a Private Villa';
  return p.way ? 'a Private Journey (' + p.way + ')' : 'a Private Journey';
}

function requestType(p) {
  if (p.form === 'plan') return p.journey ? 'Journey (long form)' : 'Private (long form)';
  if (p.form === 'villa') return 'Villa';
  if (p.journey) return 'Journey';
  if (p.destination) return 'Coming soon: interest';
  return 'Private';
}

/**
 * "Dear Jane," from a first name made of letters ("José", "O’Neil",
 * "Anne-Marie"), else "Hello,". The name is the one thing a visitor types that
 * reaches the guest email, and the address can be anyone's, so it may not
 * carry a dot, a digit or anything else a mail app could turn into a link
 * ("claim-prize.top").
 */
function greeting(p) {
  const first = String(p.name || '')
    .trim()
    .split(/\s+/)[0];
  return /^\p{L}[\p{L}\p{M}'’-]{0,29}$/u.test(first) ? 'Dear ' + first + ',' : 'Hello,';
}

/* -- Checks and helpers ------------------------------------------------------------ */

/** One bare address: no brackets, quotes or commas. The website checks the same (src/lib/forms.ts). */
const EMAIL = /^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[^\s@<>(),;:"\\[\]]{2,}$/;

/** What an acceptance cannot do without: a record that lacks one of these proves nothing. */
const ACCEPTANCE = [
  'name',
  'reference',
  'bookingTermsVersion',
  'bookingTermsEffective',
  'bookingTermsUrl',
  'consent',
  'sentAt',
  'acceptedOn',
];

function problemWith(p) {
  if (!TABS[p.kind]) return 'unknown-kind';
  if (typeof p.email !== 'string' || !EMAIL.test(p.email.trim())) {
    return 'bad-email';
  }
  const given = (key) => typeof p[key] === 'string' && p[key].trim() !== '';
  if (p.kind === 'request' && !given('name')) return 'no-name';
  if (
    p.kind === 'acceptance' &&
    !(ACCEPTANCE.every(given) && !isNaN(new Date(p.sentAt).getTime()))
  ) {
    return 'incomplete-acceptance';
  }
  return '';
}

/** Strings trimmed and kept to a sensible length. */
function tidy(p) {
  Object.keys(p).forEach((key) => {
    if (typeof p[key] === 'string') p[key] = p[key].trim().slice(0, 5000);
  });
  p.email = p.email.toLowerCase();
  return p;
}

function utm(p, key) {
  return p.utm && typeof p.utm === 'object' ? p.utm[key] : '';
}

function teamEmail() {
  return property('TEAM_EMAIL') || SETTINGS.teamEmail;
}

function property(name) {
  return PropertiesService.getScriptProperties().getProperty(name);
}

function sameSecret(given, expected) {
  if (typeof given !== 'string' || given.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < given.length; i++) diff |= given.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

function answer(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

/* -- Run these from the editor ----------------------------------------------------- */

/**
 * Run once after pasting the script: creates the tabs with their headers and
 * asks Google for the permissions the script needs (the Sheet, sending email as
 * you). Check the log for the result. It may be run again at any time: nothing
 * in the tabs is lost, and the links in "Acceptance links" are written anew,
 * for example after a change of SETTINGS.linkSite.
 */
function setup() {
  Object.keys(TABS).forEach((kind) => {
    headers(
      tab(kind),
      COLUMNS[kind].map((c) => c[0]),
    );
  });
  const links = spreadsheet().getSheetByName(LINKS.tab) || spreadsheet().insertSheet(LINKS.tab);
  const names = headers(links, [LINKS.reference, LINKS.document, LINKS.link]);
  // As plain text, or Sheets would read a reference such as "2027-01" as a date.
  [LINKS.reference, LINKS.document].forEach((name) => {
    links.getRange(1, names.indexOf(name) + 1, links.getMaxRows(), 1).setNumberFormat('@');
  });
  writeLinks(links, 2, links.getLastRow() - 1);
  const first = spreadsheet().getSheetByName('Sheet1');
  if (first && first.getLastRow() === 0 && spreadsheet().getSheets().length > 1) {
    spreadsheet().deleteSheet(first);
  }
  const left = MailApp.getRemainingDailyQuota();
  if (left <= 100) {
    console.warn(
      'This account may send only ' +
        left +
        ' more emails today. Each request uses two. See Limits in requests-setup.md.',
    );
  }
  console.log(
    'Tabs ready. Emails left today: ' +
      left +
      '. WEBHOOK_SECRET is ' +
      (property('WEBHOOK_SECRET')
        ? 'set.'
        : 'NOT set: add it under Project Settings > Script properties.'),
  );
}

/**
 * A test request, as the website would send it, addressed to the team: it
 * writes a row (marked TEST) and sends both emails to welcome@ (or
 * TEAM_EMAIL). It may be run again and again: each run sends both emails.
 * Delete the row afterwards.
 */
function sendTestRequest() {
  const test = tidy({
    kind: 'request',
    form: 'request',
    name: 'TEST Guest',
    email: teamEmail(),
    guests: 2,
    message: 'A test from the Apps Script editor.',
    journey: 'Swiss Elegance',
    journeySlug: 'swiss-elegance',
    page: '/journeys/swiss-elegance',
    pageUrl: SETTINGS.siteUrl + '/journeys/swiss-elegance',
    source: 'Instagram (social)',
    utm: { source: 'instagram', medium: 'social', campaign: 'test' },
    consent: 'I agree to the Privacy Policy.',
    sentAt: new Date().toISOString(),
  });
  forgetReply(test);
  console.log(JSON.stringify(handle(test)));
}
