import { Fragment, type ReactNode } from 'react';

/**
 * A line of facts, "Switzerland & Italy · 13 days · 2027". A line breaks
 * between facts, not inside one (but a fact too long for a line of its own,
 * where it wraps between its countries), and a fact that begins a line drops
 * its dot: the dot sits in the fact's own left padding, and the facts start
 * that much to the left inside a clipping box. A single fact is plain words,
 * balanced when they wrap so no word is left alone.
 */
export function Facts({ facts }: { facts: ReactNode[] }) {
  if (facts.length < 2) return <span className="text-balance">{facts[0]}</span>;
  return (
    <span className="block min-w-0 overflow-hidden">
      {/* 1em is the room " · " took in the caps (a space either side of the
          dot, each with the letter-spacing), so the line spacing is unchanged. */}
      <span className="-ml-[1em] flex flex-wrap">
        {facts.map((fact, i) => (
          <Fragment key={i}>
            {i > 0 && ' '}
            <span className="relative pl-[1em] text-balance">
              <span aria-hidden className="absolute left-0 top-0 w-[1em] text-center">
                ·
              </span>
              {fact}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  );
}
