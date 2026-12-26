'use client';

import { useEffect, useId, useRef, useState, type FormEvent, type RefObject } from 'react';
import { Dialog } from '@/components/ui/Dialog';
import { track } from '@/lib/analytics';
import { formAttribution } from '@/lib/attribution';
import {
  EMAIL_PATTERN,
  failureMessage,
  journeyFormLimits as limits,
  postForm,
  privacyConsent,
} from '@/lib/forms';
import { site } from '@/lib/site';
import { NOTIFY_WORDS, type NotifyOpen } from './bus';
import { ConsentBox, Field, Honeypot, readAnswer } from './fields';
import '@/components/journeys/forms/journey-forms.css';
import './request.css';

type Status = 'idle' | 'sending' | 'sent' | 'undelivered' | 'error';
type Errors = { email?: string; consent?: string };

function check(email: string, consent: boolean): Errors {
  const errors: Errors = {};
  const typed = email.trim();
  if (!typed) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(typed)) {
    errors.email = 'Please enter an email address like name@example.com.';
  }
  if (!consent) errors.consent = privacyConsent.unticked;
  return errors;
}

/** What the guest asks to hear about, as one key: a new subject opens with the tick box clear. */
const keyOf = (n: NotifyOpen) =>
  `${n.journey?.slug ?? ''}:${n.departure ?? ''}:${n.destination ?? ''}`;

/**
 * "Notify me" (the client's list of 21 December 2026, B5): a small pop-up
 * that asks for an email alone, for a sold-out departure ("Tell me if a place
 * opens") or a destination still to come, on /destinations and /journeys
 * ("Notify me").
 * It posts to /api/subscribe as kind 'notify', which keeps it in its own
 * list (the Sheet's Notify tab), apart from The Circle.
 *
 * The Privacy Policy tick box stands under the field, as on every form of
 * the site. The result never claims more than the route confirmed.
 */
export function NotifyDialog({
  notify,
  open,
  onClose,
  returnFocus,
}: {
  notify: NotifyOpen & { n: number };
  open: boolean;
  onClose: () => void;
  returnFocus: RefObject<HTMLElement | null>;
}) {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const [confirmation, setConfirmation] = useState(false);
  const [seen, setSeen] = useState(false);
  /** What was sent, and to which address: the result keeps to it, whatever was pressed since. */
  const [sentFor, setSentFor] = useState<{ notify: NotifyOpen; email: string } | null>(null);

  // Each press opens the form afresh; the address typed is kept.
  const key = keyOf(notify);
  const [last, setLast] = useState({ n: notify.n, key });
  if (last.n !== notify.n) {
    setLast({ n: notify.n, key });
    if (status === 'error' && !seen) {
      // It failed after the pop-up was closed: say so, and offer it as an email.
      setStatus('undelivered');
    } else if (status === 'error' || ((status === 'sent' || status === 'undelivered') && seen)) {
      setStatus('idle');
      setSeen(false);
    }
    setErrors({});
    setTried(false);
    setServerError('');
    if (key !== last.key) setConsent(false);
  }

  const uid = useId();
  const emailId = `${uid}-email`;
  const aboutId = `${uid}-about`;
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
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
  // While a sign-up is on its way, or its result is showing, the pop-up keeps
  // to what was sent: a result not yet seen when another "Notify me" is
  // pressed is shown first, and must name what was registered.
  const shown = (sending || result) && sentFor ? sentFor.notify : notify;
  const sentEmail = sentFor?.email ?? email.trim();
  const departure = Boolean(shown.journey);
  const title = departure ? NOTIFY_WORDS.departure : NOTIFY_WORDS.destination;
  const subject = shown.journey
    ? [shown.journey.title, shown.date].filter(Boolean).join(', ')
    : (shown.destination ?? '');
  const intro = departure
    ? 'This departure is full. Leave your email and we’ll tell you if a place opens.'
    : `Leave your email and we’ll tell you as soon as our journey to ${shown.destination} opens for booking.`;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const found = check(email, consent);
    setErrors(found);
    setTried(true);
    setServerError('');
    if (found.email || found.consent) {
      (found.email ? emailRef : consentRef).current?.focus();
      return;
    }
    setSentFor({ notify, email: email.trim() });
    setSeen(false);
    setStatus('sending');
    try {
      const res = await postForm('/api/subscribe', {
        kind: 'notify',
        email: email.trim(),
        journeySlug: notify.journey?.slug,
        departure: notify.departure,
        destination: notify.destination,
        topic: notify.topic,
        consent,
        page: window.location.pathname,
        ...formAttribution(),
        website: honeypot.current?.value ?? '',
      });
      if (!res.ok) {
        setServerError(await failureMessage(res));
        setStatus('error');
        return;
      }
      const answer = await readAnswer(res);
      track('interest_registered', {
        form: departure ? 'notify-departure' : 'notify-destination',
        journey: notify.journey?.slug,
        destination: notify.destination,
        delivered: answer.delivered,
      });
      setTried(false);
      setConfirmation(answer.confirmation);
      if (answer.delivered) {
        setConsent(false);
        setStatus('sent');
      } else {
        setStatus('undelivered');
      }
    } catch {
      setServerError('');
      setStatus('error');
    }
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `${title}: ${subject}`,
  )}&body=${encodeURIComponent(
    [
      `${title}: ${subject}`,
      `Email: ${sentEmail}`,
      `Page: ${typeof window === 'undefined' ? '' : window.location.href}`,
    ].join('\n'),
  )}`;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      describedBy={aboutId}
      initialFocus={coarse ? undefined : emailRef}
      returnFocus={returnFocus}
    >
      <div className="jf rq rq-notify">
        <p id={aboutId} className="sr-only">
          {`About ${subject}.`}
        </p>
        <p className="jf-about" aria-hidden>
          <span className="jf-about-k">{departure ? 'Journey' : 'Coming soon'}</span>
          <span className="jf-about-t">{shown.journey?.title ?? shown.destination}</span>
          {departure && shown.date && <span className="jf-tag">{shown.date}</span>}
        </p>

        {status === 'sent' ? (
          <div className="jf-done">
            <h3 ref={resultRef} tabIndex={-1} className="jf-done-h">
              Thank you. We’ll let you know.
            </h3>
            <p>
              {departure
                ? `If a place opens on ${subject}, you’ll hear from us at ${sentEmail}.`
                : `You’ll hear from us at ${sentEmail} as soon as ${shown.destination} opens for booking.`}
              {confirmation && ' We’ve sent you a short confirmation.'}
            </p>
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
              Your email was not sent to us automatically. Please write to{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>: the button below opens a message
              that is ready to send.
            </p>
            <div className="jf-actions">
              <a href={mailto} className="jf-btn jf-btn-blue">
                Email us
              </a>
              <button type="button" className="jf-btn jf-btn-line" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="jf-intro">{intro}</p>
            <form className="jf-form" noValidate aria-busy={sending} onSubmit={onSubmit}>
              <Field id={emailId} label="Email" error={errors.email}>
                <input
                  ref={emailRef}
                  id={emailId}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  maxLength={limits.email}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (tried) setErrors(check(e.target.value, consent));
                  }}
                  {...(errors.email
                    ? { 'aria-invalid': true as const, 'aria-describedby': `${emailId}-error` }
                    : { 'aria-invalid': false as const })}
                  className="jf-control"
                />
              </Field>

              <ConsentBox
                inputRef={consentRef}
                checked={consent}
                onChange={(checked) => {
                  setConsent(checked);
                  if (tried) setErrors(check(email, checked));
                }}
                error={errors.consent}
                errorId={`${uid}-consent-error`}
              />

              <Honeypot inputRef={honeypot} />

              <div className="jf-end">
                <p className="jf-msg" role="alert">
                  {status === 'error'
                    ? serverError || `That didn’t send. Please try again, or email ${site.email}.`
                    : ''}
                </p>
                <div className="jf-foot">
                  <p className="jf-reply">We’ll write to you about this only.</p>
                  <button
                    type="submit"
                    className="jf-btn jf-btn-blue"
                    aria-disabled={sending || undefined}
                  >
                    {sending ? 'Sending…' : 'Notify me'}
                  </button>
                </div>
              </div>
            </form>
          </>
        )}
      </div>
    </Dialog>
  );
}
