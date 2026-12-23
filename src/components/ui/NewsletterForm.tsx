'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { site } from '@/lib/site';
import { circleConsent, failureMessage, postForm } from '@/lib/forms';
import { track } from '@/lib/analytics';
import { formAttribution } from '@/lib/attribution';

type Status = 'idle' | 'sending' | 'done' | 'undelivered' | 'error';

export type NewsletterVariant = 'compact' | 'large' | 'dark' | 'invite';

/**
 * "Join the circle" — a rule, a field and a flush-left label.
 *
 * - `compact`: the small inline form (sans field).
 * - `large`: the homepage / journal form — the field is set in the serif at
 *   `.h5` size, with an ink submit.
 * - `dark`: for navy / navy-deep grounds (the footer's Circle on every page
 *   but the homepage and the journal) — the invitation's white-edged pill of
 *   a field and blue pill of a button, set flush left on the ground, stacking
 *   on a phone, with the small print in the on-dark grey.
 * - `invite`: the homepage Circle over its photograph — a white pill of a
 *   field with a blue pill of a button beside it, the pair centred, stacking
 *   on a phone.
 *
 * Under the field every form carries the Privacy Policy tick box, unticked:
 * "I agree to the Privacy Policy" (the policy opens in a new tab, so a
 * half-filled form is not lost), and beside it "Unsubscribe at any time."
 * Nothing is sent until the box is ticked. A send without the tick says so
 * under the box, marks the box and moves focus to it; from then on the
 * message follows the box, and ticking it clears both. A failed send's
 * message goes once the box changes. The words live in lib/forms
 * (`circleConsent`). /api/subscribe refuses a sign-up without the tick, and
 * sends the line shown with the box (its label, then "Unsubscribe at any
 * time.") on with the address, and the page the form stood on, as the record
 * of consent.
 *
 * Posts to /api/subscribe, with where this visit came from
 * (`formAttribution()`), which answers `{ ok, delivered, confirmation }`.
 * `delivered: false` means no mailing provider is wired yet and nothing was
 * stored, so the form says so honestly and offers the email address instead
 * of claiming a sign-up. `confirmation` means the welcome note was emailed;
 * only then does the thank-you mention it. There is nothing to confirm: the
 * welcome note is a plain welcome. A hidden `website` field is the honeypot
 * the route checks.
 *
 * The status line is a persistent live region; on a result, focus moves to it,
 * since the button that had focus is gone.
 */
export function NewsletterForm({
  variant: variantProp,
  compact = false,
  className = '',
}: {
  variant?: NewsletterVariant;
  /** Legacy alias for `variant="compact"`. */
  compact?: boolean;
  className?: string;
}) {
  const variant: NewsletterVariant = variantProp ?? (compact ? 'compact' : 'large');
  const invite = variant === 'invite';
  const large = variant === 'large';
  const dark = variant === 'dark' || invite;
  /** A pill of a field with a pill of a button beside it (Marc, 29 Oct: "a
      clearly identifiable email input and an elegant, contrasting button"). */
  const pill = invite || variant === 'dark';
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [consented, setConsented] = useState(false);
  /** True once a send was tried without the tick: the box's message then follows it. */
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  /** The route said the welcome note went out. */
  const [emailed, setEmailed] = useState(false);
  const [errorText, setErrorText] = useState('');
  const resultRef = useRef<HTMLParagraphElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const id = `email-${useId().replace(/:/g, '')}`;
  /** A send found the box unticked, and it still is. */
  const unticked = tried && !consented;
  /** The last send went to the route and failed. */
  const failed = status === 'error' && !unticked;

  useEffect(() => {
    if (status === 'done' || status === 'undelivered') resultRef.current?.focus();
  }, [status]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    // The box as it shows decides, and the form's state follows it: a browser
    // can change a box behind React's back.
    const ticked = consentRef.current?.checked ?? consented;
    if (ticked !== consented) setConsented(ticked);
    if (!ticked) {
      // Nothing is sent without the tick. The message under the box takes the
      // place of an earlier failed send's, and the reader is taken to the box.
      setTried(true);
      setStatus('idle');
      setErrorText('');
      consentRef.current?.focus();
      return;
    }
    setStatus('sending');
    try {
      const res = await postForm('/api/subscribe', {
        email,
        website,
        // For the list's record of consent: the page this form stands on, and
        // that the visitor ticked the box.
        page: window.location.pathname,
        consent: ticked,
        ...formAttribution(),
      });
      if (res.ok) {
        const data = (await res.json().catch(() => ({}))) as {
          delivered?: boolean;
          confirmation?: boolean;
        };
        if (data.delivered === false) {
          setStatus('undelivered');
        } else {
          setEmailed(data.confirmation === true);
          setStatus('done');
          track('newsletter_signup');
        }
      } else {
        setErrorText(await failureMessage(res));
        setStatus('error');
      }
    } catch {
      setErrorText('');
      setStatus('error');
    }
  }

  const resultClass = `outline-none ${
    variant === 'compact' ? 'prose-body-sm' : dark ? 'h5 text-on-dark' : 'h5'
  }`;

  if (status === 'done') {
    return (
      <p ref={resultRef} tabIndex={-1} role="status" className={`${resultClass} ${className}`}>
        Welcome to The Circle.{emailed && ' A welcome note is on its way to your inbox.'}
      </p>
    );
  }

  if (status === 'undelivered') {
    return (
      <p
        ref={resultRef}
        tabIndex={-1}
        role="status"
        className={`outline-none ${variant === 'compact' ? 'prose-body-sm' : 'prose-body'} ${
          dark ? 'text-on-dark-body' : ''
        } ${className}`}
      >
        We couldn’t add you automatically just now. To join The Circle, email{' '}
        <a href={`mailto:${site.email}`} className="prose-link">
          {site.email}
        </a>{' '}
        and we’ll add you by hand.
      </p>
    );
  }

  // The band's field and the footer's are set at 1rem, not at the body size:
  // that is 16px on a phone or tablet, the size below which iOS Safari zooms
  // the whole page in when a field takes focus.
  // The band's field is a pill of dark glass the height of its button (no blur:
  // a translucent night ground with a white edge, so it sits in the photograph;
  // 37.8px with a mouse on a laptop, 44px
  // under a finger), its text 16px on every screen. The footer's is the same
  // white-edged pill on the navy, a shade lighter than the ground so it reads
  // as a field, and keeps the navy when a browser fills it in. The others are
  // a transparent line of text over the form's rule, which is their focus
  // indicator (`.field-rule`), so they drop the outline and it keeps one.
  const fieldText = invite
    ? 'prose-body min-h-(--pill-h) rounded-full border border-white/60 bg-[rgb(8_20_28/0.42)] px-5 text-[16px] leading-[1.25] text-white caret-white outline-2 outline-offset-2 outline-transparent placeholder:text-white/80 focus:bg-[rgb(8_20_28/0.55)] focus:outline-white'
    : large
      ? 'font-display text-[clamp(1.375rem,1.48vw,1.75rem)] font-normal leading-[1.2] py-3 placeholder:text-muted'
      : variant === 'dark'
        ? 'prose-body min-h-(--pill-h) rounded-full border border-white/60 bg-white/[0.06] px-5 text-[16px] leading-[1.25] text-white caret-white outline-2 outline-offset-2 outline-transparent placeholder:text-white/75 focus:bg-white/10 focus:outline-white autofill:shadow-[inset_0_0_0_100rem_var(--color-navy-deep)] autofill:[-webkit-text-fill-color:var(--color-on-dark)]'
        : 'prose-body-sm py-3 text-ink placeholder:text-muted';

  // The band's button is a blue pill beside the white field, the brand blue a
  // step deeper so its white label reads (4.9:1); white under the pointer.
  // The footer's is the same pill. While it sends it keeps its width and
  // stays solid: faded over a photograph, as the other forms fade on paper,
  // "Sending" could not be read.
  const submit = pill
    ? 'min-h-(--pill-h) shrink-0 rounded-full bg-brand-deep px-(--pill-px) text-(length:--pill-fs) font-medium tracking-(--caps-ls) text-white transition-colors duration-300 hover:bg-white hover:text-ink focus-visible:outline-white aria-disabled:cursor-progress aria-disabled:bg-brand-deep aria-disabled:text-white sm:min-w-[160px]'
    : large
      ? 'btn ml-5 shrink-0 bg-ink px-[calc(var(--btn-px)-0.25rem)] py-[calc(var(--btn-py)-2px)] text-ivory hover:bg-brand-deep @max-[26rem]:ml-0 @max-[26rem]:mt-4'
      : 'shrink-0 py-3 pl-5 transition-colors duration-300 hover:text-brand';

  // The tick box's line on each ground, a quiet line in the small print's
  // place. Over the photograph: white words, centred, and a white-edged box of
  // the field's dark glass that fills white once ticked, with a white focus
  // ring. On the footer's navy: its muted on-dark words, the box edged in the
  // same, water-blue once ticked. On paper: the muted ink, the box edged in it,
  // navy once ticked, as the journey pop-ups' box is. Off the photograph a
  // send without the tick also edges the box in the error colour until it is
  // ticked; over it the white message under the box says so alone. Under
  // forced colours (Windows high contrast) the fills give way to the system's,
  // so the tick takes the system's text colour to stay seen.
  const consentTone = invite
    ? {
        line: 'justify-center text-center text-white',
        box: 'border-white bg-[rgb(8_20_28/0.42)] checked:bg-white focus-visible:outline-white',
        tick: 'text-navy',
      }
    : dark
      ? {
          line: 'text-on-dark-muted',
          box: 'border-on-dark-muted checked:border-acqua checked:bg-acqua aria-[invalid=true]:border-error-dark',
          tick: 'text-navy-deep',
        }
      : {
          line: 'text-muted',
          box: 'border-muted checked:border-navy checked:bg-navy aria-[invalid=true]:border-error',
          tick: 'text-white',
        };

  const field = (
    <input
      id={id}
      type="email"
      required
      maxLength={254}
      pattern="[^\s@]+@[^\s@]+\.[^\s@]{2,}"
      title="An address like name@example.com"
      autoComplete="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="Your email"
      aria-describedby={failed ? `${id}-error` : undefined}
      aria-invalid={failed ? true : undefined}
      className={`min-w-0 ${
        pill ? 'sm:flex-1' : `${large ? 'w-full' : 'flex-1'} border-0 bg-transparent outline-none`
      } ${fieldText}`}
    />
  );

  return (
    <div
      className={`w-full ${variant === 'compact' ? '' : invite ? 'mx-auto max-w-[30rem]' : 'max-w-[32.5rem]'} ${
        large ? 'pointer-coarse:@container max-lg:@container' : ''
      } ${className}`}
    >
      {/* `.field-rule` re-rules the line in water-blue while the field has
          focus; the pill fields (the invitation's, the footer's) take a white
          outline instead.
          The large form keeps its 22px field beside the button while it is
          26rem wide or more. Narrower, on a phone held upright or beside the
          Circle's words on a touch tablet, the field takes the whole width
          with a rule of its own and the button goes under it. The query is
          on the form's own width, and only under a finger or below 1024px:
          a laptop keeps its one row. */}
      <form
        aria-busy={status === 'sending'}
        onSubmit={onSubmit}
        className={
          pill
            ? 'relative flex flex-col gap-2 sm:flex-row'
            : `field-rule relative flex items-center border-b ${
                dark ? 'border-on-dark/40' : 'border-ink'
              } ${
                large
                  ? 'pb-2 @max-[26rem]:flex-wrap @max-[26rem]:border-b-0 @max-[26rem]:pb-0 @max-[26rem]:after:hidden'
                  : ''
              }`
        }
      >
        <label htmlFor={id} className="sr-only">
          Your email address
        </label>
        {large ? (
          <div className="field-rule min-w-0 flex-1 after:hidden @max-[26rem]:basis-full @max-[26rem]:border-b @max-[26rem]:border-ink @max-[26rem]:pb-2 @max-[26rem]:after:block">
            {field}
          </div>
        ) : (
          field
        )}
        {/* Honeypot: hidden from people, screen readers and page captures;
            bots reading the markup still fill it. */}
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
          aria-disabled={status === 'sending'}
          className={`font-ui uppercase leading-none ${
            pill
              ? ''
              : 'min-h-(--btn-h) text-(length:--type-button) font-medium tracking-(--caps-ls) aria-disabled:opacity-40'
          } ${submit}`}
        >
          {status === 'sending' ? 'Sending' : 'Join The Circle'}
        </button>
      </form>
      {/* The tick box, then "Unsubscribe at any time." beside it as plain
          words. On a narrow screen the line breaks between the two, never
          inside the label. It stands outside the <form> so the field's row
          keeps its own layout; the form's send reads its state. */}
      <p
        className={`prose-body-sm mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 ${consentTone.line}`}
      >
        {/* The box and its words are one target: 24px tall with a mouse,
            44px under a finger. Under a finger the link is a 44px target of
            its own, centred on its words, so a press just above or below them
            opens the policy rather than ticking the box. */}
        <label className="inline-flex min-h-[24px] cursor-pointer items-center gap-3 pointer-coarse:min-h-11">
          <span className="relative inline-flex shrink-0">
            {/* Named by the sentence alone: the label around it also holds
                the link's "(opens in a new tab)". Marked valid outright until
                a send finds it unticked: a browser would otherwise announce
                the required box as invalid before anything has been sent.
                It starts clear on every visit, as the journey pop-ups' box
                does: `autoComplete="off"` keeps a browser that reloads the
                page on Back from bringing back a tick the form's state cannot
                see. A change to it drops a failed send's message, so that
                message never comes back once the box has been touched. */}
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
              className={`peer m-0 block size-5 cursor-pointer appearance-none border-[1.5px] transition-colors duration-200 ${consentTone.box}`}
            />
            <svg
              aria-hidden
              focusable="false"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`pointer-events-none absolute inset-0 hidden size-full peer-checked:block forced-colors:text-[color:CanvasText] ${consentTone.tick}`}
            >
              <path d="M5.5 10.5l3 3 6-7" />
            </svg>
          </span>
          <span>
            {circleConsent.before}{' '}
            <a
              href={circleConsent.policy.href}
              target="_blank"
              rel="noopener"
              className="relative inline-flex items-baseline gap-1 whitespace-nowrap underline underline-offset-2 hover:no-underline pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:top-1/2 pointer-coarse:after:h-11 pointer-coarse:after:-translate-y-1/2"
            >
              {circleConsent.policy.label}
              <span className="sr-only"> (opens in a new tab)</span>
              <NewTab />
            </a>
          </span>
        </label>
        <span>{circleConsent.after}</span>
      </p>
      {/* The form's one message, under the box: the tick box's, or a failed
          send's. It stays in the page so that what it comes to say is
          announced; the box, or the field, is described by it while it
          speaks of them. Over the photograph it takes the band's soft dark
          glow, as the line above it does, so it holds 4.5:1 where the
          photograph is bright. */}
      <p
        id={`${id}-error`}
        role="alert"
        aria-live="assertive"
        className={`prose-body-sm mt-3 ${
          invite
            ? 'text-white [text-shadow:0_0_1.25rem_rgb(0_0_0/0.45),0_1px_0.25rem_rgb(0_0_0/0.35)]'
            : dark
              ? 'text-error-dark'
              : 'text-error'
        }`}
      >
        {unticked
          ? circleConsent.unticked
          : failed
            ? errorText || `That didn’t send. Please try again, or email ${site.email}.`
            : ''}
      </p>
    </div>
  );
}

/** The small arrow that marks a link opening in a new tab, as the journey pop-ups draw it. */
function NewTab() {
  return (
    <svg
      aria-hidden
      focusable="false"
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      className="shrink-0"
    >
      <path d="M3 1.5h5.5V7M8.5 1.5L1.5 8.5" />
    </svg>
  );
}
