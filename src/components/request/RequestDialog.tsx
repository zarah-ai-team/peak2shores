'use client';

import { useEffect, useId, useRef, useState, type FormEvent, type RefObject } from 'react';
import { Dialog } from '@/components/ui/Dialog';
import {
  defaultDialCountry,
  dialCodeOf,
  dialCodes,
  fullPhone,
} from '@/components/journeys/forms/dialCodes';
import { track } from '@/lib/analytics';
import { formAttribution } from '@/lib/attribution';
import { rememberCircleJoined } from '@/lib/circle';
import {
  EMAIL_PATTERN,
  failureMessage,
  internationalPhone,
  journeyFormLimits as limits,
  markedAbove,
  postForm,
  privacyConsent,
} from '@/lib/forms';
import { site, whatsappHref } from '@/lib/site';
import type { RequestOpen } from './bus';
import {
  BookingTermsLink,
  ChatIcon,
  Chevron,
  ConsentBox,
  Field,
  Honeypot,
  NewsletterBox,
  readAnswer,
} from './fields';
import '@/components/journeys/forms/journey-forms.css';
import './request.css';

const FIRST_NAME = site.founder.name.split(' ')[0];
/** The guests a request can name: 1 to 18, the most on any journey. */
const GUEST_CHOICES = Array.from({ length: site.maxGuests }, (_, i) => String(i + 1));

type Values = {
  name: string;
  email: string;
  /** The ISO code of the country whose calling code the phone number follows. */
  country: string;
  /** The number as typed, without the calling code. */
  phone: string;
  /** '' until chosen. */
  guests: string;
  /** The value of a departure from the journey's dates, or '' for none. */
  departure: string;
  /** The ids of the journey's add-ons ticked (`journey.addOns`), in the order ticked. */
  addOns: string[];
  /** Each request's own message, by what it is about (`aboutKey`). */
  messages: Record<string, string>;
  consent: boolean;
  /** The newsletter's own box: optional, and never ticked in advance. */
  newsletter: boolean;
};

/** The fields a check can find wrong, in the order they stand in the form. */
const CHECKED = ['name', 'email', 'phone', 'consent'] as const;
type Checked = (typeof CHECKED)[number];
type Errors = Partial<Record<Checked, string>>;

/**
 * idle → sending → one of:
 *   sent         the route accepted it AND forwarded it (`delivered: true`)
 *   undelivered  accepted, but nothing is set up to receive it, so the
 *                pop-up says so and offers the same details as an email
 *   error        refused (422 or 429) or the webhook failed (502)
 */
type Status = 'idle' | 'sending' | 'sent' | 'undelivered' | 'error';

/** What was sent, kept for the result: the pop-up keeps to it until the result is seen. */
type Sent = {
  request: RequestOpen;
  about: string;
  email: string;
  confirmation: boolean;
  /** What became of a ticked newsletter box; null when it was left clear or went nowhere. */
  circle: 'joined' | 'pending' | null;
  subject: string;
  lines: [string, string][];
  /** "Message us on WhatsApp" about what was sent, for the undelivered result. */
  chat: string | null;
};

function check(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  const email = values.email.trim();
  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter an email address like name@example.com.';
  }
  if (values.phone.trim() && !internationalPhone(fullPhone(values.country, values.phone))) {
    errors.phone = 'Please check the number. Use digits, and choose the country code beside it.';
  }
  if (!values.consent) errors.consent = privacyConsent.unticked;
  return errors;
}

/** What a request is about, as one key: its message is kept under it. */
function aboutKey(r: RequestOpen) {
  // Its add-ons are tick boxes of the same request, not another request.
  if (r.journey) return `journey:${r.journey.slug}`;
  return `private:${r.way ?? ''}:${r.topic ?? ''}:${r.destination ?? ''}`;
}

/** What the request is about, in words for a sentence: "Swiss Elegance, June 7 – 19, 2027". */
function aboutWords(r: RequestOpen, date: string) {
  if (r.journey) return [r.journey.title, date].filter(Boolean).join(', ');
  if (r.topic) return [r.topic, r.date].filter(Boolean).join(', ');
  if (r.destination) return r.destination;
  return r.way ? `a Private Journey (${r.way})` : 'a Private Journey';
}

/** "Message us on WhatsApp", with what the request is about already written. */
function chatHref(r: RequestOpen, date: string, about: string) {
  return whatsappHref(
    `Hello ${site.name}, I’d like to talk about ${
      r.journey ? [r.journey.title, date && `(${date})`].filter(Boolean).join(' ') : about
    }.`,
  );
}

/** The add-on a button asked about, when it is one of its journey's tick boxes. */
function addOnIdOf(r: RequestOpen) {
  const id = r.addOn?.id;
  return id && r.journey?.addOns?.some((a) => a.id === id) ? id : undefined;
}

/**
 * The site's request pop-up (the client's list of 21 December 2026, B1): a
 * small panel over the page, opened from every "Request your place", "Plan a
 * private journey" and "Bespoke private travel" button and the Experiences
 * pages' buttons, in place of the long form on /plan.
 *
 * It opens already filled in with what its button was about: a journey and
 * the date clicked (the departure, which can still be changed), or a private
 * journey with the way to travel, the featured voyage or the destination of
 * its page. The fields are short: name and email (required), phone with its
 * country code and the number of guests (optional), a journey's add-ons as
 * tick boxes where it has any (its Rome extension; the one its button asked
 * about already ticked), and a message; then the Privacy Policy tick box, as
 * on every form of the site, and under it the newsletter's own (the client's
 * request of 31 December 2026): optional, never ticked in advance, and the
 * only thing that puts a request's guest on The Circle's list. Under the
 * form, "Prefer to chat? Message us on WhatsApp" (B2), when a number is set:
 * no call, only WhatsApp.
 *
 * After sending, a thank-you in the panel. It says a confirmation is on its
 * way only when the route says the guest was emailed; when nothing could be
 * delivered it says so and offers the same details as a ready-written email.
 * A ticked newsletter box is answered there too: on the list, or still to be
 * confirmed by email.
 *
 * What is typed stays while the site is open, from page to page: the name,
 * email, phone and guests carry to every request, the message stays with
 * what it was about. On a phone the panel is a full-height sheet (Dialog).
 */
export function RequestDialog({
  request,
  open,
  onClose,
  returnFocus,
}: {
  request: RequestOpen & { n: number };
  open: boolean;
  onClose: () => void;
  returnFocus: RefObject<HTMLElement | null>;
}) {
  const departures = request.journey?.departures ?? [];
  const departureOf = (value: string | undefined) =>
    departures.find((d) => d.value === value)?.value ?? '';

  const [values, setValues] = useState<Values>(() => ({
    name: '',
    email: '',
    country: defaultDialCountry(),
    phone: '',
    guests: '',
    departure: departureOf(request.departure),
    addOns: request.addOn && addOnIdOf(request) ? [request.addOn.id] : [],
    messages: {},
    consent: false,
    newsletter: false,
  }));
  const [errors, setErrors] = useState<Errors>({});
  /** True once a send has been tried: the checks then follow the typing. */
  const [tried, setTried] = useState(false);
  const [summary, setSummary] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const [sent, setSent] = useState<Sent | null>(null);
  /** True once the result has been on screen, so the next opening returns to the form. */
  const [seen, setSeen] = useState(false);

  // Each press of a button is a new request: the form opens afresh, keeping
  // what was typed. A result not yet seen (the panel was closed while it
  // sent) is shown first. A request about something else opens with the
  // tick boxes clear and its own departure. A button that names an add-on
  // ticks it; the add-ons ticked stay while it is the same journey.
  const key = aboutKey(request);
  const journeySlug = request.journey?.slug ?? '';
  const [last, setLast] = useState({ n: request.n, key, journey: journeySlug });
  if (last.n !== request.n) {
    setLast({ n: request.n, key, journey: journeySlug });
    if (status === 'error' && !seen) {
      // It failed after the pop-up was closed: say so, and offer it as an email.
      setStatus('undelivered');
    } else if (status === 'error' || ((status === 'sent' || status === 'undelivered') && seen)) {
      setStatus('idle');
      setSeen(false);
    }
    setErrors({});
    setTried(false);
    setSummary('');
    setServerError('');
    const other = key !== last.key;
    const otherJourney = journeySlug !== last.journey;
    const departure = departureOf(request.departure);
    const addOn = addOnIdOf(request);
    if (departure || other || addOn) {
      setValues((v) => {
        const kept = otherJourney ? [] : v.addOns;
        return {
          ...v,
          departure: departure || (other ? '' : v.departure),
          addOns: addOn && !kept.includes(addOn) ? [...kept, addOn] : kept,
          consent: other ? false : v.consent,
          newsletter: other ? false : v.newsletter,
        };
      });
    }
  }

  const uid = useId();
  const id = (field: string) => `${uid}-${field}`;
  const aboutId = id('about');
  /** A field the check found wrong is marked so, and described by its error. */
  const invalid = (field: Checked) =>
    errors[field]
      ? { 'aria-invalid': true as const, 'aria-describedby': `${id(field)}-error` }
      : { 'aria-invalid': false as const };

  const refs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    phone: useRef<HTMLInputElement>(null),
    consent: useRef<HTMLInputElement>(null),
  } satisfies Record<Checked, RefObject<HTMLInputElement | null>>;
  const honeypot = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  // With a finger the panel opens on its title, so the keyboard does not
  // cover the form before it has been read; with a mouse, in the first field.
  const [coarse] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches,
  );

  const result = status === 'sent' || status === 'undelivered';
  useEffect(() => {
    if (!open || !result) return;
    setSeen(true);
    resultRef.current?.focus();
  }, [open, result]);
  // An error shown under the form has been seen too.
  useEffect(() => {
    if (open && status === 'error') setSeen(true);
  }, [open, status]);

  const sending = status === 'sending';
  const date = departures.find((d) => d.value === values.departure)?.label ?? '';
  const about = aboutWords(request, date);
  const message = values.messages[key] ?? '';
  const journey = request.journey;
  const interest = !journey && Boolean(request.interest);
  // While a request is on its way, or its result is showing, the top of the
  // pop-up keeps to the request that was sent.
  const shown = (sending || result) && sent ? sent.request : request;

  // The title: the button's own words ("Request your place"), else what the
  // request is.
  const title =
    shown.title ??
    (shown.journey
      ? 'Request your place'
      : shown.interest
        ? 'Register your interest'
        : 'Plan a Private Journey');
  const intro = journey
    ? request.addOn
      ? `Tell us what you have in mind. Sending a request commits you to nothing: ${FIRST_NAME} will reply personally.`
      : `Sending a request commits you to nothing. ${FIRST_NAME} will reply personally to confirm availability; a deposit then holds your place.`
    : interest
      ? `This journey is still taking shape. Tell us you’re interested, and ${FIRST_NAME} will be in touch as soon as its dates are set.`
      : `Tell us a little about your plans. Sending a request commits you to nothing: it starts a conversation with ${FIRST_NAME}.`;

  const chat = chatHref(request, date, about);
  // The journey's add-ons, each a tick box (Marc, 30 November 2026: on La
  // Dolce Vita, the Rome extension and "Continue to The Soul of Sicily").
  const addOnChoices = journey?.addOns ?? [];
  const ticked = addOnChoices.filter((a) => values.addOns.includes(a.id));

  function set<K extends keyof Values>(field: K, value: Values[K]) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (!tried) return;
    const found = check(next);
    setErrors(found);
    setSummary(markedAbove(CHECKED.filter((f) => found[f]).length));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const found = check(values);
    const wrong = CHECKED.filter((field) => found[field]);
    setErrors(found);
    setTried(true);
    setServerError('');
    setSummary(markedAbove(wrong.length));
    if (wrong.length > 0) {
      refs[wrong[0]].current?.focus();
      return;
    }

    const phone = values.phone.trim()
      ? (internationalPhone(fullPhone(values.country, values.phone)) ?? '')
      : '';
    const page = window.location.pathname;
    // The address of the page on screen, for the email's "Page" line: the
    // site answers at more than one.
    const origin = /^https?:$/.test(window.location.protocol) ? window.location.origin : site.url;
    const subject = journey ? `Request: ${journey.title}` : `Request: ${about}`;
    const lines = (
      [
        ['Journey', journey?.title ?? ''],
        ['Departure', date],
        ['Add-ons', ticked.map((a) => a.label).join(', ')],
        ['Private Journey', journey || interest ? '' : (request.way ?? 'Yes')],
        ['Coming soon', interest ? 'Register interest' : ''],
        ['About', journey ? '' : (request.topic ?? request.destination ?? '')],
        ['Date', journey ? '' : (request.date ?? '')],
        ['Name', values.name.trim()],
        ['Email', values.email.trim()],
        ['Phone', phone],
        ['Guests', values.guests],
        ['Message', message.trim()],
        ['Newsletter', values.newsletter ? 'Yes, please' : ''],
        ['Page', `${origin}${page}`],
      ] as [string, string][]
    ).filter(([, value]) => value);

    setSent({
      request,
      about,
      email: values.email.trim(),
      confirmation: false,
      circle: null,
      subject,
      lines,
      chat: chatHref(request, date, about),
    });
    setSeen(false);
    setStatus('sending');
    try {
      const res = await postForm('/api/enquiry', {
        form: 'request',
        journeySlug: journey?.slug,
        departure: values.departure || undefined,
        // The add-ons ticked, by id, in the journey's order (the button's own
        // add-on among them while it stays ticked).
        addOns: ticked.length ? ticked.map((a) => a.id) : undefined,
        way: request.way,
        topic: request.topic,
        date: journey ? undefined : request.date,
        destination: request.destination,
        name: values.name.trim(),
        email: values.email.trim(),
        phone: phone || undefined,
        guests: values.guests ? Number(values.guests) : undefined,
        message: message.trim() || undefined,
        consent: values.consent,
        // The newsletter's own box: true only when the guest ticked it.
        newsletter: values.newsletter,
        // The page the request came from, and where this visit (and the
        // first) came from: the client's list of 21 December 2026, B4.
        page,
        ...formAttribution(),
        // The honeypot: a field no person sees or fills.
        website: honeypot.current?.value ?? '',
      });
      if (!res.ok) {
        setServerError(await failureMessage(res));
        setStatus('error');
        return;
      }
      const { delivered, confirmation, newsletter } = await readAnswer(res);
      // The newsletter box, when it was ticked: on the list (the mailing list
      // took it, or the request that carries it reached us), or waiting for
      // the guest to confirm by email.
      const circle =
        newsletter === 'pending'
          ? 'pending'
          : newsletter === 'subscribed' || (delivered && values.newsletter)
            ? 'joined'
            : null;
      if (circle) rememberCircleJoined();
      track('enquiry_sent', {
        form: 'request',
        journey: journey?.slug ?? 'private',
        way: request.way,
        delivered,
      });
      setTried(false);
      setSent((s) => (s ? { ...s, confirmation: delivered && confirmation, circle } : s));
      if (delivered) {
        // Sent: the next request starts afresh, with who the guest is kept.
        setValues((v) => ({
          ...v,
          addOns: [],
          messages: { ...v.messages, [key]: '' },
          consent: false,
          newsletter: false,
        }));
        setStatus('sent');
      } else {
        setStatus('undelivered');
      }
    } catch {
      setServerError('');
      setStatus('error');
    }
  }

  const mailto = sent
    ? `mailto:${site.email}?subject=${encodeURIComponent(sent.subject)}&body=${encodeURIComponent(
        sent.lines.map(([label, value]) => `${label}: ${value}`).join('\n'),
      )}`
    : `mailto:${site.email}`;
  // The undelivered result offers WhatsApp about what was sent, not about a
  // button pressed since.
  const sentChat = sent ? sent.chat : chat;
  const country = dialCodeOf(values.country);

  // The top of the panel: what the request is about, given by its button.
  const aboutLabel = shown.journey ? 'Journey' : shown.interest ? 'Coming soon' : 'Private Journey';
  const aboutTitle =
    shown.journey?.title ??
    shown.topic ??
    shown.destination ??
    shown.way ??
    'Bespoke Private Travel';
  const aboutTag = shown.journey
    ? shown.addOn && values.addOns.includes(shown.addOn.id)
      ? shown.addOn.label
      : undefined
    : (shown.date ?? (shown.topic ? shown.destination : undefined));

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      describedBy={aboutId}
      initialFocus={coarse ? undefined : refs.name}
      returnFocus={returnFocus}
    >
      <div className="jf rq">
        <p id={aboutId} className="sr-only">
          {`About ${shown === request ? about : (sent?.about ?? about)}.`}
        </p>
        <p className="jf-about" aria-hidden>
          <span className="jf-about-k">{aboutLabel}</span>
          <span className="jf-about-t">{aboutTitle}</span>
          {aboutTag && <span className="jf-tag">{aboutTag}</span>}
        </p>

        {status === 'sent' && sent ? (
          <div className="jf-done">
            <h3 ref={resultRef} tabIndex={-1} className="jf-done-h">
              Thank you. {FIRST_NAME} will be in touch within two days.
            </h3>
            <p>
              We’ve received your request about {sent.about}.
              {sent.confirmation && ` A confirmation is on its way to ${sent.email}.`} If anything
              changes before then, write to <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
            {sent.circle && (
              <p>
                {sent.circle === 'pending'
                  ? 'To receive The Circle, our newsletter, please confirm by the email we’ve just sent you.'
                  : 'You’ll also receive The Circle, our newsletter.'}
              </p>
            )}
            <div className="jf-actions">
              <button type="button" className="jf-btn jf-btn-line" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        ) : status === 'undelivered' ? (
          <div className="jf-done">
            <h3 ref={resultRef} tabIndex={-1} className="jf-done-h">
              One more step, please.
            </h3>
            <p>
              Your details were not sent to us automatically. Please email them to{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>: the button below opens a message
              with what you have written already filled in.
            </p>
            {sent?.circle && (
              <p>
                {sent.circle === 'pending'
                  ? 'Your sign-up for The Circle, our newsletter, did reach us: please confirm it by the email we’ve just sent you.'
                  : 'Your sign-up for The Circle, our newsletter, did reach us.'}
              </p>
            )}
            <div className="jf-actions">
              <a href={mailto} className="jf-btn jf-btn-blue">
                Email your request
              </a>
              {sentChat && (
                <a href={sentChat} target="_blank" rel="noopener" className="jf-btn jf-btn-line">
                  WhatsApp us
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              <button type="button" className="jf-btn jf-btn-line" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        ) : (
          <>
            {request.note && <p className="jf-intro">{request.note}</p>}
            <p className="jf-intro">
              {intro}
              {request.terms && (
                <>
                  {' '}
                  <BookingTermsLink />
                </>
              )}
            </p>
            <form className="jf-form" noValidate aria-busy={sending} onSubmit={onSubmit}>
              <div className="jf-grid">
                {departures.length > 0 && (
                  <Field id={id('departure')} label="Departure" optional className="jf-c6">
                    <span className="jf-select">
                      <select
                        id={id('departure')}
                        name="departure"
                        value={values.departure}
                        onChange={(e) => set('departure', e.target.value)}
                        className="jf-control"
                      >
                        <option value="">Not sure yet</option>
                        {departures.map((d) => (
                          <option key={d.value} value={d.value}>
                            {d.label}
                          </option>
                        ))}
                      </select>
                      <Chevron className="jf-chev" />
                    </span>
                  </Field>
                )}

                <Field id={id('name')} label="Name" error={errors.name} className="jf-c3">
                  <input
                    ref={refs.name}
                    id={id('name')}
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={limits.name}
                    placeholder="Your name"
                    value={values.name}
                    onChange={(e) => set('name', e.target.value)}
                    {...invalid('name')}
                    className="jf-control"
                  />
                </Field>

                <Field id={id('email')} label="Email" error={errors.email} className="jf-c3">
                  <input
                    ref={refs.email}
                    id={id('email')}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    maxLength={limits.email}
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => set('email', e.target.value)}
                    {...invalid('email')}
                    className="jf-control"
                  />
                </Field>

                <Field
                  id={id('phone')}
                  label="Phone"
                  optional
                  error={errors.phone}
                  className="jf-c4"
                >
                  <span className="jf-phone" data-invalid={errors.phone ? '' : undefined}>
                    <span className="jf-code">
                      <span aria-hidden className="jf-code-iso">
                        {country[0]}
                      </span>
                      <span aria-hidden>+{country[2]}</span>
                      <Chevron />
                      <select
                        aria-label="Country calling code"
                        value={country[0]}
                        onChange={(e) => set('country', e.target.value)}
                      >
                        {dialCodes.map(([iso, name, code]) => (
                          <option key={iso} value={iso}>
                            {name} (+{code})
                          </option>
                        ))}
                      </select>
                    </span>
                    <input
                      ref={refs.phone}
                      id={id('phone')}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      maxLength={limits.phoneNumber}
                      placeholder="Your number"
                      value={values.phone}
                      onChange={(e) => set('phone', e.target.value)}
                      {...invalid('phone')}
                      className="jf-control"
                    />
                  </span>
                </Field>

                <Field id={id('guests')} label="Guests" optional className="jf-c2">
                  <span className="jf-select">
                    <select
                      id={id('guests')}
                      name="guests"
                      value={values.guests}
                      onChange={(e) => set('guests', e.target.value)}
                      className="jf-control"
                    >
                      <option value="">Choose</option>
                      {GUEST_CHOICES.map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                    <Chevron className="jf-chev" />
                  </span>
                </Field>

                {addOnChoices.length > 0 && (
                  <fieldset className="jf-field jf-c6">
                    <legend className="jf-label">
                      Add to your journey<span className="jf-opt"> (optional)</span>
                    </legend>
                    <div className="jf-addons">
                      {addOnChoices.map((a) => (
                        <label key={a.id} className="jf-addon">
                          <input
                            type="checkbox"
                            name="addOns"
                            value={a.id}
                            checked={values.addOns.includes(a.id)}
                            onChange={(e) =>
                              set(
                                'addOns',
                                e.target.checked
                                  ? [...values.addOns, a.id]
                                  : values.addOns.filter((x) => x !== a.id),
                              )
                            }
                          />
                          <span>
                            <b>{a.label}</b>
                            {a.detail && <small>{a.detail}</small>}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}

                <Field id={id('message')} label="Your message" optional className="jf-c6">
                  <textarea
                    id={id('message')}
                    name="message"
                    rows={3}
                    maxLength={limits.notes}
                    placeholder={
                      journey
                        ? `Questions about ${journey.title}, a celebration, dietary needs…`
                        : 'Where you’d like to go, when, and who is traveling…'
                    }
                    value={message}
                    onChange={(e) => set('messages', { ...values.messages, [key]: e.target.value })}
                    className="jf-control"
                  />
                </Field>
              </div>

              {/* The Privacy Policy's box and, under it, the newsletter's own
                  (the client's request of 31 December 2026): optional, and
                  never ticked in advance. */}
              <div className="rq-boxes">
                <ConsentBox
                  inputRef={refs.consent}
                  checked={values.consent}
                  onChange={(checked) => set('consent', checked)}
                  error={errors.consent}
                  errorId={`${id('consent')}-error`}
                />
                <NewsletterBox
                  checked={values.newsletter}
                  onChange={(checked) => set('newsletter', checked)}
                />
              </div>

              <Honeypot inputRef={honeypot} />

              {/* The two messages stand over the button, and stay in the page
                  while empty, so what they come to say is announced: the
                  checks' summary politely, a failed send at once. */}
              <div className="jf-end">
                <p className="jf-msg" aria-live="polite">
                  {summary}
                </p>
                <p className="jf-msg" role="alert">
                  {status === 'error'
                    ? serverError || `That didn’t send. Please try again, or email ${site.email}.`
                    : ''}
                </p>
                <div className="jf-foot">
                  <p className="jf-reply">We reply personally. No newsletters unless you ask.</p>
                  <button
                    type="submit"
                    className="jf-btn jf-btn-blue"
                    aria-disabled={sending || undefined}
                  >
                    {sending ? 'Sending…' : 'Send request'}
                  </button>
                </div>
              </div>
            </form>

            {/* B2: a text conversation instead (the client's list of 21
                December 2026): WhatsApp only, never a call. Hidden while no
                number is set. */}
            {chat && (
              <p className="rq-chat">
                <ChatIcon />
                <span>
                  Prefer to chat?{' '}
                  <a href={chat} target="_blank" rel="noopener" className="jf-link">
                    Message us on WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </span>
              </p>
            )}
          </>
        )}
      </div>
    </Dialog>
  );
}
