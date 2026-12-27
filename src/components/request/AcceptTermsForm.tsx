'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { LEGAL } from '@/lib/data/legal';
import {
  acceptance,
  acceptanceFields,
  acceptanceLimits,
  failureMessage,
  journeyFormLimits as limits,
  markedAbove,
  postForm,
  readAcceptance,
  type AcceptanceField,
} from '@/lib/forms';
import { site } from '@/lib/site';
import { Field, FieldError, Honeypot, NewTab } from './fields';
import '@/components/journeys/forms/journey-forms.css';
import './accept-terms.css';

const terms = LEGAL.bookingTerms;

type Given = ReturnType<typeof readAcceptance>['values'];
type Errors = ReturnType<typeof readAcceptance>['errors'];

/**
 * idle → sending → one of:
 *   recorded    the webhook accepted the record (`delivered: true`)
 *   unrecorded  no webhook is set, or it failed: nothing is on record, so the
 *               page says so and offers the same words as an email
 * A refusal (422 or 429) returns to the form with the route's sentence.
 */
type Status = 'idle' | 'sending' | 'recorded' | 'unrecorded';

/** What was accepted, for the result: the time in the server's words. */
type Accepted = Given & { on: string; confirmation: boolean };

/**
 * What stands in the form, read from the fields themselves: the page is opened
 * from an email, and a browser may fill them in before its scripts have run.
 */
function fieldsOf(form: HTMLFormElement) {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? '');
  return {
    name: text('name'),
    email: text('email'),
    reference: text('reference'),
    consent: data.has('consent'),
    website: text('website'),
  };
}

/** The acceptance as an email of the guest's own, for when it cannot be recorded here. */
function emailOf(given: Given, serviceTerms: string) {
  const subject = ['Acceptance of the booking conditions', given.reference].filter(Boolean);
  const lines = [
    acceptance.statement,
    '',
    `Booking reference: ${given.reference}`,
    `${terms.title}: effective ${terms.effective}`,
    `${acceptance.serviceTerms}: ${serviceTerms || 'as sent with my booking documents'}`,
    `Name: ${given.name}`,
    `Email: ${given.email}`,
  ];
  return {
    href: `mailto:${site.email}?subject=${encodeURIComponent(subject.join(': '))}&body=${encodeURIComponent(lines.join('\r\n'))}`,
    text: lines.join('\n'),
  };
}

/**
 * The form of /accept-terms: the two documents first, then who accepts, for
 * which booking, and the tick box, never ticked in advance. In the look, the
 * words and the checks of the request pop-up (RequestDialog).
 *
 * It says "recorded" only when the server says the record was taken, with the
 * server's date and time. Otherwise it says plainly that it could not be
 * recorded here and offers the same words as a ready-written email, with the
 * text to copy for a guest whose browser opens no mail program.
 */
export function AcceptTermsForm({
  reference,
  serviceTerms,
}: {
  /** From the team's link, or '' for the guest to type. */
  reference: string;
  /** The Service-Specific Terms & Conditions, by the name and version in that link, or ''. */
  serviceTerms: string;
}) {
  const [errors, setErrors] = useState<Errors>({});
  /** True once a send has been tried: the checks then follow the typing. */
  const [tried, setTried] = useState(false);
  const [summary, setSummary] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const [given, setGiven] = useState<Given>({ name: '', email: '', reference });
  const [accepted, setAccepted] = useState<Accepted | null>(null);

  const uid = useId();
  const id = (field: string) => `${uid}-${field}`;
  /** A field the check found wrong is marked so, and described by its error. */
  const invalid = (field: AcceptanceField) =>
    errors[field]
      ? { 'aria-invalid': true as const, 'aria-describedby': `${id(field)}-error` }
      : { 'aria-invalid': false as const };

  const result = useRef<HTMLHeadingElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const before = useRef<Status>('idle');
  // A result takes the focus, so that it is read out and in view; "Back to the
  // form" returns to the button it was sent with.
  useEffect(() => {
    if (status === 'recorded' || status === 'unrecorded') result.current?.focus();
    else if (before.current === 'unrecorded') button.current?.focus();
    before.current = status;
  }, [status]);

  const sending = status === 'sending';

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const { website, ...fields } = fieldsOf(form);
    const { values, errors: found } = readAcceptance(fields);
    const wrong = acceptanceFields.filter((field) => found[field]);
    setErrors(found);
    setTried(true);
    setServerError('');
    setSummary(markedAbove(wrong.length));
    if (wrong.length > 0) {
      form.querySelector<HTMLElement>(`[name="${wrong[0]}"]`)?.focus();
      return;
    }
    setGiven(values);
    setStatus('sending');
    try {
      const res = await postForm('/api/acceptance', {
        ...values,
        consent: fields.consent,
        serviceTerms: serviceTerms || undefined,
        // The version this page shows: the server refuses it once another is in force.
        bookingTerms: terms.version,
        // The honeypot: a field no person sees or fills.
        website,
      });
      const refusal = res.ok ? '' : await failureMessage(res);
      if (refusal) {
        setServerError(refusal);
        setStatus('idle');
        return;
      }
      const answer = res.ok ? await res.json() : {};
      if (answer.delivered === true && typeof answer.acceptedOn === 'string') {
        setAccepted({
          ...values,
          on: answer.acceptedOn,
          confirmation: answer.confirmation === true,
        });
        setStatus('recorded');
      } else {
        setStatus('unrecorded');
      }
    } catch {
      setStatus('unrecorded');
    }
  }

  function onChange(event: FormEvent<HTMLFormElement>) {
    if (!tried) return;
    const { errors: found } = readAcceptance(fieldsOf(event.currentTarget));
    setErrors(found);
    setSummary(markedAbove(Object.keys(found).length));
  }

  const contact = <a href={`mailto:${site.email}`}>{site.email}</a>;

  if (status === 'recorded' && accepted) {
    return (
      <div className="jf at" data-fab-clear>
        <div className="jf-done">
          <h2 ref={result} tabIndex={-1} className="jf-done-h">
            Thank you. <span>Your acceptance is recorded.</span>
          </h2>
          <dl className="at-record">
            <div>
              <dt>Accepted</dt>
              <dd>{accepted.on}</dd>
            </div>
            <div>
              <dt>Booking reference</dt>
              <dd>{accepted.reference}</dd>
            </div>
            <div>
              <dt>{terms.title}</dt>
              <dd>Effective {terms.effective}</dd>
            </div>
            <div>
              <dt>{acceptance.serviceTerms}</dt>
              <dd>{serviceTerms || 'As sent with your booking documents'}</dd>
            </div>
          </dl>
          <p>
            We will send you the secure payment link next.
            {accepted.confirmation && ` A confirmation is on its way to ${accepted.email}.`} If
            anything is not right, write to {contact}.
          </p>
        </div>
      </div>
    );
  }

  const email = emailOf(given, serviceTerms);
  return (
    <div className="jf at" data-fab-clear>
      {status !== 'unrecorded' && (
        <div className="at-read">
          <h2 className="jf-label">Please read first</h2>
          <ul className="at-docs">
            <li>
              <a href={terms.href} target="_blank" rel="noopener" className="at-doc">
                <span className="at-doc-t">
                  <span className="at-doc-link">{terms.title}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                  {'\u00a0'}
                  <NewTab />
                </span>
                <span className="at-doc-s">Effective {terms.effective}</span>
              </a>
            </li>
            <li className="at-doc">
              <span className="at-doc-t">{acceptance.serviceTerms}</span>
              <span className="at-doc-s">
                {serviceTerms && <b>{serviceTerms}</b>}
                Sent to you with your booking documents
              </span>
            </li>
          </ul>
        </div>
      )}

      {status === 'unrecorded' && (
        <div className="jf-done">
          <h2 ref={result} tabIndex={-1} className="jf-done-h">
            One more step, please.
          </h2>
          <p>
            Your acceptance could not be recorded here. Please send it to {contact} instead: the
            button below opens a message with everything already written. If no message opens, copy
            this text into an email of your own.
          </p>
          <p className="at-copy">{email.text}</p>
          <div className="jf-actions">
            <a href={email.href} className="jf-btn jf-btn-blue">
              Email your acceptance
            </a>
            <button type="button" className="jf-btn jf-btn-line" onClick={() => setStatus('idle')}>
              Back to the form
            </button>
          </div>
        </div>
      )}

      {/* `method`: should the page's scripts fail to load, what was typed must
          still never land in the address. The form stays in the page behind
          the email, so "Back to the form" finds everything as it was. */}
      <form
        className="jf-form"
        method="post"
        noValidate
        hidden={status === 'unrecorded'}
        aria-busy={sending}
        onSubmit={onSubmit}
        onChange={onChange}
      >
        <div className="jf-grid">
          <Field id={id('name')} label="Full name" error={errors.name} className="jf-c3">
            <input
              id={id('name')}
              name="name"
              autoComplete="name"
              required
              maxLength={limits.name}
              placeholder="Your full name"
              {...invalid('name')}
              className="jf-control"
            />
          </Field>
          <Field id={id('email')} label="Email" error={errors.email} className="jf-c3">
            <input
              id={id('email')}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              maxLength={limits.email}
              placeholder="you@example.com"
              {...invalid('email')}
              className="jf-control"
            />
          </Field>
          <Field
            id={id('reference')}
            label="Booking reference"
            error={errors.reference}
            className="jf-c6"
          >
            <input
              id={id('reference')}
              name="reference"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              required
              maxLength={acceptanceLimits.reference}
              placeholder="As in our email"
              defaultValue={reference}
              {...invalid('reference')}
              className="jf-control"
            />
          </Field>
        </div>

        <div className="jf-field">
          {/* `autoComplete`: Firefox would otherwise bring back a tick on reload. */}
          <label className="jf-consent">
            <input
              type="checkbox"
              name="consent"
              required
              autoComplete="off"
              {...invalid('consent')}
            />
            <span>{acceptance.statement}</span>
          </label>
          {errors.consent && (
            <FieldError id={`${id('consent')}-error`}>{errors.consent}</FieldError>
          )}
        </div>

        <Honeypot inputRef={null} />

        {/* As in RequestDialog: the two messages stay in the page while empty,
            so what they come to say is announced. */}
        <div className="jf-end">
          <p className="jf-msg" aria-live="polite">
            {summary}
          </p>
          <p className="jf-msg" role="alert">
            {serverError}
          </p>
          <div className="jf-foot">
            <p className="jf-reply">
              We keep this with your booking.{' '}
              <a href={LEGAL.privacy.href} target="_blank" rel="noopener" className="jf-link">
                {LEGAL.privacy.title}
                <span className="sr-only"> (opens in a new tab)</span>
                <NewTab />
              </a>
            </p>
            <button
              ref={button}
              type="submit"
              className="jf-btn jf-btn-blue"
              aria-disabled={sending || undefined}
            >
              {sending ? 'Sending…' : 'Accept the conditions'}
            </button>
          </div>
        </div>
      </form>

      {/* Without JavaScript the form cannot be sent (accept-terms.css takes it
          away): the same words, as an email to complete. */}
      <noscript>
        <div className="jf-done">
          <p>
            This form needs JavaScript, which is switched off in your browser. Please send us your
            acceptance by email instead: the button below opens a message to {contact} with the text
            already written. Add what is missing, then send it.
          </p>
          <p className="at-copy">{email.text}</p>
          <div className="jf-actions">
            <a href={email.href} className="jf-btn jf-btn-blue">
              Email your acceptance
            </a>
          </div>
        </div>
      </noscript>
    </div>
  );
}
