'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Tied } from '@/components/ui/Tied';
import { track } from '@/lib/analytics';
import { formAttribution } from '@/lib/attribution';
import { rememberCircleJoined, rememberCirclePromptSeen } from '@/lib/circle';
import {
  EMAIL_PATTERN,
  circleConsent,
  failureMessage,
  newsletterConsentText,
  postForm,
} from '@/lib/forms';
import { site } from '@/lib/site';

type Status = 'idle' | 'sending' | 'done' | 'undelivered' | 'error';

/**
 * What became of the newsletter box: left clear, on the list, waiting for the
 * guest to confirm by email, or ticked and not saved anywhere.
 */
type Circle = 'no' | 'joined' | 'pending' | 'unsaved';

/**
 * "Download the journey flyer" (the client's list of 21 December 2026, B3), in
 * the band under Essential information: the guest leaves an email and gets the
 * PDF.
 *
 * The Circle is a box of its own under the Privacy Policy's (the client's
 * request of 31 December 2026): optional and never ticked in advance. A flyer
 * alone is not a newsletter sign-up; only a guest who ticked the box joins
 * The Circle, and `newsletter: true` is posted for nobody else.
 *
 * - With a flyer (`pdf`, from lib/flyerLinks): once the request is accepted
 *   the download is offered at once, and the guest's email carries the link
 *   too.
 * - Without one yet: the same form takes the email and promises the flyer as
 *   soon as it is ready; the request then carries no flyer address, so the
 *   Sheet's Flyers tab is the list to send it to. Never "coming soon".
 *
 * Posts to /api/subscribe as `kind: 'flyer'` (the request contract of this
 * round), with the journey, `newsletter` (the box, ticked or not), the page
 * and where the visit came from (lib/attribution). Like the site's other
 * sign-ups it carries the Privacy Policy tick box, required by the route.
 *
 * Honest about delivery: when the route answers `delivered: false` (no
 * webhook set yet, or the static build) nothing was stored, so the band says
 * so and offers the email address instead, and still gives the flyer when
 * there is one. It promises an email only when the route says one was sent
 * (`confirmation`). Counted (`flyer_download`) only when the request was
 * stored.
 */
export function FlyerForm({
  slug,
  title,
  pdf,
}: {
  slug: string;
  title: string;
  pdf: string | null;
}) {
  const ready = Boolean(pdf);
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [consented, setConsented] = useState(false);
  /** The newsletter's own box: optional, and never ticked in advance. */
  const [newsletter, setNewsletter] = useState(false);
  const [circle, setCircle] = useState<Circle>('no');
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [errorText, setErrorText] = useState('');
  /** The route said the guest's email went out. */
  const [emailed, setEmailed] = useState(false);
  /** The flyer's address: the route's answer when it gives one. */
  const [href, setHref] = useState(pdf);
  const resultRef = useRef<HTMLParagraphElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const newsletterRef = useRef<HTMLInputElement>(null);
  const id = `fly-${useId().replace(/:/g, '')}`;
  const unticked = tried && !consented;
  const failed = status === 'error' && !unticked;

  useEffect(() => {
    if (status === 'done' || status === 'undelivered') resultRef.current?.focus();
  }, [status]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const ticked = consentRef.current?.checked ?? consented;
    if (ticked !== consented) setConsented(ticked);
    if (!ticked) {
      setTried(true);
      setStatus('idle');
      setErrorText('');
      consentRef.current?.focus();
      return;
    }
    const address = email.trim();
    if (!EMAIL_PATTERN.test(address)) {
      setErrorText('Please enter an email address like name@example.com.');
      setStatus('error');
      emailRef.current?.focus();
      return;
    }
    // The box as it stands on the page, as the Privacy Policy's is read above.
    const wants = newsletterRef.current?.checked ?? newsletter;
    if (wants !== newsletter) setNewsletter(wants);
    setStatus('sending');
    try {
      const res = await postForm('/api/subscribe', {
        kind: 'flyer',
        email: address,
        journey: title,
        journeySlug: slug,
        newsletter: wants,
        consent: ticked,
        page: window.location.pathname,
        ...formAttribution(),
        sentAt: new Date().toISOString(),
        website,
      });
      if (!res.ok) {
        setErrorText(await failureMessage(res));
        setStatus('error');
        return;
      }
      const data = (await res.json().catch(() => ({}))) as {
        delivered?: boolean;
        confirmation?: boolean;
        flyerUrl?: string;
        newsletter?: string;
      };
      const delivered = data.delivered !== false;
      setEmailed(data.confirmation === true);
      if (typeof data.flyerUrl === 'string' && /^(https:\/\/|\/(?!\/))/.test(data.flyerUrl)) {
        setHref(data.flyerUrl);
      }
      // The newsletter box: on the list when the mailing list took it or the
      // flyer request that carries it was stored; 'pending' while the guest
      // still has to confirm by email.
      const joined: Circle = !wants
        ? 'no'
        : data.newsletter === 'pending'
          ? 'pending'
          : data.newsletter === 'subscribed' || delivered
            ? 'joined'
            : 'unsaved';
      setCircle(joined);
      if (joined === 'joined' || joined === 'pending') rememberCircleJoined();
      // Offered here and left clear: the Circle's pop-up does not ask again.
      else if (joined === 'no') rememberCirclePromptSeen();
      track('flyer_download', { journey: title, flyer_ready: ready ? 'yes' : 'no', delivered });
      setStatus(delivered ? 'done' : 'undelivered');
    } catch {
      setErrorText('');
      setStatus('error');
    }
  }

  const label = (
    <p className="lab" id="jy-ess-pdf">
      Download the journey flyer
    </p>
  );

  const download = href && (
    <a className="btn btn-ink ess-fly-dl" href={href} download>
      Download the flyer <span className="ess-fly-pdf">(PDF)</span>
    </a>
  );

  if (status === 'done' || status === 'undelivered') {
    const done = status === 'done';
    const welcome =
      circle === 'joined'
        ? 'Welcome to The Circle.'
        : circle === 'pending'
          ? 'To join The Circle, please confirm by the email we’ve just sent you.'
          : '';
    const emailUs = <a href={`mailto:${site.email}`}>{site.email}</a>;
    // Under the flyer: what else happened, and nothing when nothing did.
    const note = done ? (
      ready && emailed ? (
        <>
          We’ve also sent the link to {email.trim()}.{welcome && ` ${welcome}`}
        </>
      ) : (
        welcome
      )
    ) : ready ? (
      circle === 'unsaved' ? (
        <>We couldn’t save your email just now. To join The Circle, email {emailUs}.</>
      ) : (
        welcome
      )
    ) : (
      <>
        Please email{' '}
        <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Journey flyer: ${title}`)}`}>
          {site.email}
        </a>{' '}
        and we’ll send you the flyer as soon as it is ready.
        {circle === 'unsaved' ? ' Please mention The Circle there too.' : welcome && ` ${welcome}`}
      </>
    );
    return (
      <div className="ess-fly" data-state="sent">
        <div className="ess-fly-txt">
          {label}
          <p ref={resultRef} tabIndex={-1} role="status" className="t ess-fly-r">
            {done
              ? ready
                ? 'Thank you. Your flyer is ready.'
                : `Thank you. We’ll send the flyer for ${title} to ${email.trim()} as soon as it is ready.`
              : ready
                ? 'Your flyer is ready.'
                : 'We couldn’t save your request just now.'}
          </p>
        </div>
        <div className="ess-fly-box">
          {download}
          {note && <p className="ess-fly-n">{note}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="ess-fly">
      <div className="ess-fly-txt">
        {label}
        <p className="t">
          <Tied>
            {ready
              ? `Enter your email to download the flyer for ${title}.`
              : 'Leave your email and we’ll send you the journey flyer as soon as it is ready.'}
          </Tied>
        </p>
      </div>

      <div className="ess-fly-box">
        {/* `aria-busy`: The Circle's pop-up waits while this is on its way (CirclePrompt). */}
        <form className="ess-fly-f" aria-busy={status === 'sending'} onSubmit={onSubmit} noValidate>
          <label htmlFor={id} className="sr-only">
            Your email address
          </label>
          <input
            ref={emailRef}
            id={id}
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === 'error') {
                setStatus('idle');
                setErrorText('');
              }
            }}
            placeholder="Your email"
            aria-describedby={failed ? `${id}-error` : undefined}
            aria-invalid={failed ? true : undefined}
            className="ess-fly-in"
          />
          {/* Honeypot: hidden from people and screen readers; bots fill it. */}
          <div hidden aria-hidden>
            <label htmlFor={`${id}-website`}>Website</label>
            <input
              id={`${id}-website`}
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="btn btn-ink ess-fly-go"
            aria-disabled={status === 'sending'}
          >
            {status === 'sending' ? 'Sending' : ready ? 'Download the flyer' : 'Send me the flyer'}
          </button>
        </form>

        {/* The Privacy Policy box, as under every Circle field, then the
            newsletter's own: optional, and never ticked in advance. */}
        <div className="ess-fly-c">
          <label className="ess-fly-tick">
            <span className="ess-fly-box-i">
              <input
                ref={consentRef}
                type="checkbox"
                name="consent"
                required
                autoComplete="off"
                aria-label={`${circleConsent.before} ${circleConsent.policy.label}`}
                aria-invalid={unticked}
                aria-describedby={unticked ? `${id}-error` : undefined}
                checked={consented}
                onChange={(e) => {
                  setConsented(e.target.checked);
                  if (status === 'error') {
                    setStatus('idle');
                    setErrorText('');
                  }
                }}
              />
              <svg aria-hidden focusable="false" viewBox="0 0 20 20">
                <path d="M5.5 10.5l3 3 6-7" />
              </svg>
            </span>
            <span>
              {circleConsent.before}{' '}
              <a href={circleConsent.policy.href} target="_blank" rel="noopener">
                {circleConsent.policy.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </span>
          </label>
          <label className="ess-fly-tick ess-fly-news">
            <span className="ess-fly-box-i">
              <input
                ref={newsletterRef}
                type="checkbox"
                name="newsletter"
                autoComplete="off"
                checked={newsletter}
                onChange={(e) => setNewsletter(e.target.checked)}
              />
              <svg aria-hidden focusable="false" viewBox="0 0 20 20">
                <path d="M5.5 10.5l3 3 6-7" />
              </svg>
            </span>
            <span>
              {newsletterConsentText}
              <span className="ess-fly-opt"> (optional)</span>
            </span>
          </label>
        </div>
        <p id={`${id}-error`} role="alert" className="ess-fly-e">
          {unticked
            ? circleConsent.unticked
            : failed
              ? errorText || `That didn’t send. Please try again, or email ${site.email}.`
              : ''}
        </p>
      </div>
    </div>
  );
}
