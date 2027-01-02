import Link from 'next/link';
import type { ReactNode, Ref } from 'react';
import { LEGAL } from '@/lib/data/legal';
import { newsletterConsentText, privacyConsent } from '@/lib/forms';

/* The parts the request and "Notify me" pop-ups share, in the journey forms'
   look (journeys/forms/journey-forms.css, scoped to `.jf`). */

export function Field({
  id,
  label,
  optional = false,
  error,
  className = '',
  children,
}: {
  id: string;
  label: string;
  /** Marks the field optional beside its label. */
  optional?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`jf-field ${className}`}>
      <label htmlFor={id} className="jf-label">
        {label}
        {optional && <span className="jf-opt"> (optional)</span>}
      </label>
      {children}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  );
}

export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="jf-error">
      <svg
        aria-hidden
        focusable="false"
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="8" cy="8" r="6.75" />
        <path d="M8 4.5v4.25M8 10.75v.75" strokeLinecap="round" />
      </svg>
      {children}
    </p>
  );
}

export function Chevron({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      width="12"
      height="8"
      viewBox="0 0 12 8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className={className ?? 'jf-chev'}
    >
      <path d="M1 1.5l5 5 5-5" />
    </svg>
  );
}

/** The small arrow that marks a link opening in a new tab. */
export function NewTab() {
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
    >
      <path d="M3 1.5h5.5V7M8.5 1.5L1.5 8.5" />
    </svg>
  );
}

/**
 * "Read the Booking Terms & Conditions". It opens in a new tab, as the Privacy
 * Policy does, so the form and what was typed in it are still here.
 */
export function BookingTermsLink() {
  return (
    <Link href={LEGAL.bookingTerms.href} target="_blank" rel="noopener" className="jf-link">
      Read the {LEGAL.bookingTerms.title}
      <span className="sr-only"> (opens in a new tab)</span>
      <NewTab />
    </Link>
  );
}

/**
 * The Privacy Policy tick box, in the words of lib/forms, which the routes
 * also hold as the record of consent.
 */
export function ConsentBox({
  inputRef,
  checked,
  onChange,
  error,
  errorId,
}: {
  inputRef: Ref<HTMLInputElement>;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  errorId: string;
}) {
  return (
    <div className="jf-field">
      <label className="jf-consent">
        {/* Named by the sentence alone: the label around it also holds the
            link's "(opens in a new tab)". */}
        <input
          ref={inputRef}
          type="checkbox"
          name="consent"
          required
          aria-label={`${privacyConsent.before} ${privacyConsent.policy.label}`}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          {...(error
            ? { 'aria-invalid': true as const, 'aria-describedby': errorId }
            : { 'aria-invalid': false as const })}
        />
        <span>
          {privacyConsent.before}{' '}
          <a href={privacyConsent.policy.href} target="_blank" rel="noopener" className="jf-link">
            {privacyConsent.policy.label}
            <span className="sr-only"> (opens in a new tab)</span>
            <NewTab />
          </a>
        </span>
      </label>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}

/**
 * The newsletter tick box, under the Privacy Policy's: a box of its own,
 * optional and never ticked in advance (the client's request of 31 December
 * 2026). Its sentence is lib/forms' `newsletterConsentText`, which the route
 * keeps as the record of that consent when the box is ticked.
 */
export function NewsletterBox({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="jf-field">
      <label className="jf-consent jf-news">
        <input
          type="checkbox"
          name="newsletter"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span>
          {newsletterConsentText}
          <span className="jf-opt"> (optional)</span>
        </span>
      </label>
    </div>
  );
}

/**
 * The honeypot. `hidden` takes it off the page, out of the accessibility
 * tree and out of the Tab ring; bots reading the markup still fill it, and
 * the routes drop a request where it has a value.
 */
export function Honeypot({ inputRef }: { inputRef: Ref<HTMLInputElement> }) {
  return (
    <div hidden aria-hidden>
      <label>
        Leave this empty
        <input ref={inputRef} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

/** A chat bubble, for "Prefer to chat?": drawn in the page's ink, not WhatsApp's green. */
export function ChatIcon() {
  return (
    <svg
      aria-hidden
      focusable="false"
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    >
      <path d="M10 2.75a7.25 7.25 0 0 0-6.3 10.83L2.75 17.25l3.77-.93A7.25 7.25 0 1 0 10 2.75Z" />
      <path d="M7 8.75h6M7 11.5h4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Read a route's answer: whether it was delivered, whether the guest was
 * emailed and, for a newsletter box that was ticked, what the mailing list
 * made of it ('pending': the guest still has to confirm by email).
 */
export async function readAnswer(res: Response): Promise<{
  delivered: boolean;
  confirmation: boolean;
  flyerUrl?: string;
  newsletter?: 'subscribed' | 'pending';
}> {
  try {
    const body: unknown = await res.json();
    if (!body || typeof body !== 'object') return { delivered: false, confirmation: false };
    const get = (key: string) => (key in body ? (body as Record<string, unknown>)[key] : undefined);
    const flyerUrl = get('flyerUrl');
    const newsletter = get('newsletter');
    return {
      delivered: get('delivered') === true,
      confirmation: get('confirmation') === true,
      flyerUrl: typeof flyerUrl === 'string' ? flyerUrl : undefined,
      newsletter: newsletter === 'subscribed' || newsletter === 'pending' ? newsletter : undefined,
    };
  } catch {
    return { delivered: false, confirmation: false };
  }
}
