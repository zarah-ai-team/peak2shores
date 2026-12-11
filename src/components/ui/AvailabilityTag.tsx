import { availability, type DepartureStatus } from '@/lib/availability';

/**
 * A departure's or a journey's booking status, drawn the same wherever it is
 * shown: a small mark and the label in the house's caps, one of exactly
 * three (Marc's review of 9 December 2026): "BOOKING NOW", "GUARANTEED",
 * "SOLD OUT". Quiet by design (no pill, no bright colour): the mark is a dot
 * in the brand blue, ringed once the departure is guaranteed; Sold Out is
 * muted. `tone`: the ground it sits on.
 */
export function AvailabilityTag({
  status,
  tone = 'light',
  className = '',
}: {
  status: DepartureStatus;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const out = status === 'sold-out';
  const text =
    tone === 'dark'
      ? out
        ? 'text-on-dark-muted'
        : 'text-on-dark'
      : out
        ? 'text-muted'
        : 'text-ink';
  const mark =
    tone === 'dark'
      ? out
        ? 'text-on-dark-muted'
        : 'text-acqua'
      : out
        ? 'text-muted'
        : 'text-acqua-deep';
  return (
    <span
      className={`kicker-sm inline-flex items-center gap-2 whitespace-nowrap align-middle font-semibold ${text} ${className}`}
    >
      <StatusMark status={status} className={mark} />
      {availability[status].label}
    </span>
  );
}

/**
 * The mark alone: a dot for Booking Now, the dot ringed for Guaranteed (the
 * departure is confirmed), a plain dot for Sold Out, in the colour given.
 */
export function StatusMark({
  status,
  className = '',
}: {
  status: DepartureStatus;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden
      focusable="false"
      className={`h-[0.6875rem] w-[0.6875rem] flex-none ${className}`}
    >
      {status === 'guaranteed' ? (
        <>
          <circle cx="6" cy="6" r="5.1" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="6" cy="6" r="2.6" fill="currentColor" />
        </>
      ) : (
        <circle cx="6" cy="6" r="3.4" fill="currentColor" />
      )}
    </svg>
  );
}
