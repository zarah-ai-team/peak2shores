'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState, type FormEvent, type RefObject } from 'react';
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
import {
  VILLA_FORM,
  VILLA_UNDECIDED,
  villaBedrooms,
  villaFlexibility,
  villaLimits,
  villaNewsletter,
  villaParty,
  villaWishes,
} from '@/lib/villaInquiry';
import { ChatIcon, Chevron, ConsentBox, Field, Honeypot, readAnswer } from './fields';
import '@/components/journeys/forms/journey-forms.css';
import './villa-inquiry.css';

const FIRST_NAME = site.founder.name.split(' ')[0];
const ADULTS = Array.from({ length: villaParty.adults }, (_, i) => String(i + 1));
const CHILDREN = Array.from({ length: villaParty.children + 1 }, (_, i) => String(i));

type Values = {
  name: string;
  email: string;
  /** The ISO code of the country whose calling code the phone number follows. */
  country: string;
  /** The number as typed, without the calling code. */
  phone: string;
  /** The regions ticked, and "Not sure yet". */
  destinations: string[];
  dates: string;
  /** '' until chosen, as are the four below. */
  flexibility: string;
  adults: string;
  children: string;
  bedrooms: string;
  budget: string;
  /** The amenities and services ticked. */
  wishes: string[];
  message: string;
  consent: boolean;
  /** The newsletter: optional, and never ticked in advance. */
  newsletter: boolean;
};

const EMPTY: Values = {
  name: '',
  email: '',
  country: dialCodeOf('')[0],
  phone: '',
  destinations: [],
  dates: '',
  flexibility: '',
  adults: '',
  children: '',
  bedrooms: '',
  budget: '',
  wishes: [],
  message: '',
  consent: false,
  newsletter: false,
};

/** The fields a check can find wrong, in the order they stand in the form. */
const CHECKED = ['name', 'email', 'phone', 'consent'] as const;
type Checked = (typeof CHECKED)[number];
type Errors = Partial<Record<Checked, string>>;

/**
 * idle → sending → one of:
 *   sent         the route accepted it AND forwarded it (`delivered: true`)
 *   undelivered  accepted, but nothing is set up to receive it, so the page
 *                says so and offers the same details as an email
 *   error        refused (422 or 429) or the webhook failed (502)
 */
type Status = 'idle' | 'sending' | 'sent' | 'undelivered' | 'error';

/** What was sent, kept for the result. */
type Sent = { email: string; confirmation: boolean; lines: [string, string][] };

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

/** A list with one value ticked or unticked, in the order of `all`. */
function ticked(all: readonly string[], chosen: string[], value: string, on: boolean) {
  return all.filter((v) => (v === value ? on : chosen.includes(v)));
}

/**
 * What the fields show, read from the form itself. A browser can fill a field
 * without telling the page: it puts back what was typed after a reload, and a
 * visitor may type before the page's scripts have taken the form over. The
 * choices need no checking here: a tick box or a list can only hold a value
 * the form itself offers.
 */
function shown(form: HTMLFormElement): Omit<Values, 'country'> {
  const data = new FormData(form);
  const text = (name: string) => {
    const value = data.get(name);
    return typeof value === 'string' ? value : '';
  };
  const list = (name: string) =>
    data.getAll(name).filter((value): value is string => typeof value === 'string');
  return {
    name: text('name'),
    email: text('email'),
    phone: text('phone'),
    destinations: list('destinations'),
    dates: text('dates'),
    flexibility: text('flexibility'),
    adults: text('adults'),
    children: text('children'),
    bedrooms: text('bedrooms'),
    budget: text('budget'),
    wishes: list('wishes'),
    message: text('message'),
    consent: data.has('consent'),
    newsletter: data.has('newsletter'),
  };
}

/**
 * The villa inquiry form (the client's review of 30 December 2026): where
 * every "Find a Villa" button of Private Villas leads. It asks who is
 * traveling and what the villa should be: name, email and phone; the regions
 * of the page to choose from; the dates and how far they can move; adults,
 * children and bedrooms; an indicative budget, in the guest's own words; the
 * amenities and services wished for; and anything else. Only the name and the
 * email are required. Then the Privacy Policy tick box, as on every form of
 * the site, and under it the newsletter's own: optional, never ticked in
 * advance.
 *
 * It is sent as the site's other requests are (/api/enquiry), in the look,
 * the words and the checks of the request pop-up (RequestDialog). After
 * sending, a thank-you in its place; it says a confirmation is on its way
 * only when the route says the guest was emailed, and when nothing could be
 * delivered it says so and offers the same details as a ready-written email.
 */
export function VillaInquiryForm({ regions }: { regions: readonly string[] }) {
  const places = [...regions, VILLA_UNDECIDED];

  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  /** True once a send has been tried: the checks then follow the typing. */
  const [tried, setTried] = useState(false);
  const [summary, setSummary] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const [sent, setSent] = useState<Sent | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  // Once the page is in the browser: what the fields already show becomes the
  // form's answers, and the calling code starts on the visitor's own country,
  // which the server cannot know.
  useEffect(() => {
    const form = formRef.current;
    const country = defaultDialCountry();
    // The calling-code list has no name, so it is read on its own: a browser
    // that puts a number back puts its code back too.
    const code = form?.querySelector<HTMLSelectElement>('.jf-code select')?.value;
    setValues((v) => {
      const next = form ? { ...v, ...shown(form), country: code || v.country } : v;
      return next.phone || next.country === country ? next : { ...next, country };
    });
  }, []);

  const uid = useId();
  const id = (field: string) => `${uid}-${field}`;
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
  const sendRef = useRef<HTMLButtonElement>(null);
  const wasResult = useRef(false);

  const result = status === 'sent' || status === 'undelivered';
  // A result takes the focus, so that it is read out and in view; "Back to the
  // form" returns to the button the form was sent with.
  useEffect(() => {
    if (result) {
      resultRef.current?.focus();
      resultRef.current?.scrollIntoView({ block: 'center' });
    } else if (wasResult.current) {
      sendRef.current?.focus();
    }
    wasResult.current = result;
  }, [result]);

  const sending = status === 'sending';
  const country = dialCodeOf(values.country);
  const chat = whatsappHref(`Hello ${site.name}, I’d like to talk about a private villa.`);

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

    // What is sent is what the form shows, whoever filled it in.
    const live = { ...values, ...shown(event.currentTarget) };
    setValues(live);

    const found = check(live);
    const wrong = CHECKED.filter((field) => found[field]);
    setErrors(found);
    setTried(true);
    setServerError('');
    setSummary(markedAbove(wrong.length));
    if (wrong.length > 0) {
      refs[wrong[0]].current?.focus();
      return;
    }

    const phone = live.phone.trim()
      ? (internationalPhone(fullPhone(live.country, live.phone)) ?? '')
      : '';
    const page = window.location.pathname;
    const lines = (
      [
        ['Name', live.name.trim()],
        ['Email', live.email.trim()],
        ['Phone', phone],
        ['Preferred destinations', live.destinations.join(', ')],
        ['Approximate travel dates', live.dates.trim()],
        ['Flexibility', live.flexibility],
        ['Adults', live.adults],
        ['Children', live.children],
        ['Bedrooms', live.bedrooms],
        ['Indicative accommodation budget', live.budget.trim()],
        ['Amenities and services', live.wishes.join(', ')],
        ['Special occasions or other requirements', live.message.trim()],
        ['Newsletter', live.newsletter ? 'Yes, please' : ''],
      ] as [string, string][]
    ).filter(([, value]) => value);

    setSent({ email: live.email.trim(), confirmation: false, lines });
    setStatus('sending');
    try {
      const res = await postForm('/api/enquiry', {
        form: VILLA_FORM,
        name: live.name.trim(),
        email: live.email.trim(),
        phone: phone || undefined,
        destinations: live.destinations,
        dates: live.dates.trim() || undefined,
        flexibility: live.flexibility || undefined,
        adults: live.adults ? Number(live.adults) : undefined,
        children: live.children ? Number(live.children) : undefined,
        bedrooms: live.bedrooms || undefined,
        budget: live.budget.trim() || undefined,
        wishes: live.wishes,
        message: live.message.trim() || undefined,
        consent: live.consent,
        newsletter: live.newsletter,
        // The page the inquiry came from, and where this visit (and the
        // first) came from, as with every request.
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
      const { delivered, confirmation } = await readAnswer(res);
      track('enquiry_sent', {
        form: VILLA_FORM,
        journey: 'private',
        way: 'Private Villas',
        delivered,
      });
      setTried(false);
      if (delivered) {
        if (live.newsletter) rememberCircleJoined();
        setSent((s) => (s ? { ...s, confirmation } : s));
        setValues((v) => ({ ...EMPTY, country: v.country }));
        setStatus('sent');
      } else {
        setStatus('undelivered');
      }
    } catch {
      setServerError('');
      setStatus('error');
    }
  }

  /** What was written, one answer to a line: the email's text, and the text to copy. */
  const written = sent ? sent.lines.map(([label, value]) => `${label}: ${value}`).join('\n') : '';
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Villa inquiry')}&body=${encodeURIComponent(written)}`;

  if (status === 'sent' && sent) {
    return (
      <div className="jf vi" data-fab-clear>
        <div className="jf-done">
          <h2 ref={resultRef} tabIndex={-1} className="jf-done-h">
            Thank you. {FIRST_NAME} will be in touch within two days.
          </h2>
          <p>
            We’ve received your villa inquiry.
            {sent.confirmation && ` A confirmation is on its way to ${sent.email}.`} If anything
            changes before then, write to <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
          <div className="jf-actions">
            <Link href="/experiences/villas" className="jf-btn jf-btn-line">
              Back to Private Villas
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (status === 'undelivered') {
    return (
      <div className="jf vi" data-fab-clear>
        <div className="jf-done">
          <h2 ref={resultRef} tabIndex={-1} className="jf-done-h">
            One more step, please.
          </h2>
          <p>
            Your details were not sent to us automatically. Please email them to{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a>: the button below opens a message with
            what you have written already filled in. If no message opens, copy this text into an
            email of your own.
          </p>
          <p className="vi-copy">{written}</p>
          <div className="jf-actions">
            <a href={mailto} className="jf-btn jf-btn-blue">
              Email your inquiry
            </a>
            {chat && (
              <a href={chat} target="_blank" rel="noopener" className="jf-btn jf-btn-line">
                WhatsApp us
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            <button type="button" className="jf-btn jf-btn-line" onClick={() => setStatus('idle')}>
              Back to the form
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="jf vi" data-fab-clear>
      {/* `method`: should the page's scripts fail to load, what was typed must
          still never land in the address. */}
      <form
        ref={formRef}
        className="jf-form"
        method="post"
        noValidate
        aria-busy={sending}
        onSubmit={onSubmit}
      >
        <div className="jf-grid">
          <Field id={id('name')} label="Name" error={errors.name} className="jf-c6">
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

          <Field id={id('phone')} label="Phone" optional error={errors.phone} className="jf-c3">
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

          <fieldset className="jf-field jf-c6">
            <legend className="jf-label">
              Preferred destinations<span className="jf-opt"> (optional)</span>
            </legend>
            <div className="jf-chips">
              {places.map((place) => (
                <label key={place} className="jf-chip">
                  <input
                    type="checkbox"
                    name="destinations"
                    value={place}
                    checked={values.destinations.includes(place)}
                    onChange={(e) =>
                      set(
                        'destinations',
                        ticked(places, values.destinations, place, e.target.checked),
                      )
                    }
                  />
                  <span>{place}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <Field
            id={id('dates')}
            label="Approximate travel dates"
            optional
            className="jf-c3 vi-low"
          >
            <input
              id={id('dates')}
              name="dates"
              maxLength={villaLimits.dates}
              placeholder="Two weeks in July"
              value={values.dates}
              onChange={(e) => set('dates', e.target.value)}
              className="jf-control"
            />
          </Field>

          <Field id={id('flexibility')} label="Flexibility" optional className="jf-c3 vi-low">
            <span className="jf-select">
              <select
                id={id('flexibility')}
                name="flexibility"
                value={values.flexibility}
                onChange={(e) => set('flexibility', e.target.value)}
                className="jf-control"
              >
                <option value="">Choose</option>
                {villaFlexibility.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
              <Chevron className="jf-chev" />
            </span>
          </Field>

          <Field id={id('adults')} label="Adults" optional className="jf-c2">
            <span className="jf-select">
              <select
                id={id('adults')}
                name="adults"
                value={values.adults}
                onChange={(e) => set('adults', e.target.value)}
                className="jf-control"
              >
                <option value="">Choose</option>
                {ADULTS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <Chevron className="jf-chev" />
            </span>
          </Field>

          <Field id={id('children')} label="Children" optional className="jf-c2">
            <span className="jf-select">
              <select
                id={id('children')}
                name="children"
                value={values.children}
                onChange={(e) => set('children', e.target.value)}
                className="jf-control"
              >
                <option value="">Choose</option>
                {CHILDREN.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <Chevron className="jf-chev" />
            </span>
          </Field>

          <Field id={id('bedrooms')} label="Bedrooms" optional className="jf-c2">
            <span className="jf-select">
              <select
                id={id('bedrooms')}
                name="bedrooms"
                value={values.bedrooms}
                onChange={(e) => set('bedrooms', e.target.value)}
                className="jf-control"
              >
                <option value="">Choose</option>
                {villaBedrooms.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <Chevron className="jf-chev" />
            </span>
          </Field>

          <Field
            id={id('budget')}
            label="Indicative accommodation budget"
            optional
            className="jf-c6"
          >
            <input
              id={id('budget')}
              name="budget"
              maxLength={villaLimits.budget}
              placeholder="Per night or per week"
              value={values.budget}
              onChange={(e) => set('budget', e.target.value)}
              className="jf-control"
            />
          </Field>

          <fieldset className="jf-field jf-c6">
            <legend className="jf-label">
              Preferred amenities and services<span className="jf-opt"> (optional)</span>
            </legend>
            <div className="jf-chips">
              {villaWishes.map((wish) => (
                <label key={wish} className="jf-chip">
                  <input
                    type="checkbox"
                    name="wishes"
                    value={wish}
                    checked={values.wishes.includes(wish)}
                    onChange={(e) =>
                      set('wishes', ticked(villaWishes, values.wishes, wish, e.target.checked))
                    }
                  />
                  <span>{wish}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <Field
            id={id('message')}
            label="Special occasions or other requirements"
            optional
            className="jf-c6"
          >
            <textarea
              id={id('message')}
              name="message"
              rows={4}
              maxLength={limits.notes}
              placeholder="A birthday or an anniversary, a villa you have in mind, anything we should know…"
              value={values.message}
              onChange={(e) => set('message', e.target.value)}
              className="jf-control"
            />
          </Field>
        </div>

        <div className="vi-boxes">
          <ConsentBox
            inputRef={refs.consent}
            checked={values.consent}
            onChange={(checked) => set('consent', checked)}
            error={errors.consent}
            errorId={`${id('consent')}-error`}
          />
          <div className="jf-field">
            <label className="jf-consent">
              <input
                type="checkbox"
                name="newsletter"
                checked={values.newsletter}
                onChange={(e) => set('newsletter', e.target.checked)}
              />
              <span>
                {villaNewsletter}
                <span className="jf-opt"> (optional)</span>
              </span>
            </label>
          </div>
        </div>

        <Honeypot inputRef={honeypot} />

        {/* The two messages stand over the button, and stay in the page while
            empty, so what they come to say is announced: the checks' summary
            politely, a failed send at once. */}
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
            <p className="jf-reply">
              {FIRST_NAME} replies personally. Sending an inquiry commits you to nothing.
            </p>
            <button
              ref={sendRef}
              type="submit"
              className="jf-btn jf-btn-blue"
              aria-disabled={sending || undefined}
            >
              {sending ? 'Sending…' : 'Send inquiry'}
            </button>
          </div>
        </div>
      </form>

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

      {/* Without JavaScript the form cannot be sent (villa-inquiry.css takes it
          away): the way by email instead. */}
      <noscript>
        <div className="jf-done">
          <p>
            This form needs JavaScript, which is switched off in your browser. Please write to{' '}
            <a href={`mailto:${site.email}?subject=${encodeURIComponent('Villa inquiry')}`}>
              {site.email}
            </a>{' '}
            instead, and tell us who is traveling, where and when.
          </p>
        </div>
      </noscript>
    </div>
  );
}
