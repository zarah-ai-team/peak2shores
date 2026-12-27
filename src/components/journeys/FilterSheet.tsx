'use client';

import { useId, useRef, useState, type RefObject, type TransitionEvent } from 'react';
import { Dialog } from '@/components/ui/Dialog';

/** One filter of The Collection: a menu on a laptop, a row of this sheet on a phone. */
export type Filter = {
  label: string;
  /** What is chosen, in words. */
  value: string;
  /** Each with the number of journeys that choosing it would show. */
  options: { key: string; label: string; count: number; on: boolean }[];
  onPick: (key: string) => void;
  /** Several options can be on at once. */
  multi?: boolean;
};

/**
 * The Collection's filters on a phone held upright, behind its one Filters
 * button (the client's layout of 24 December 2026): one under another in a
 * sheet from the foot of the screen. A press opens a filter in place, the one
 * open before it closing, with its options as pills. The list behind follows
 * every choice, and the button at the foot says how many journeys it holds
 * and closes the sheet on them.
 */
export function FilterSheet({
  open,
  onClose,
  returnFocus,
  lit,
  filters,
  shown,
  onClear,
}: {
  open: boolean;
  onClose: () => void;
  /** Where focus goes as the sheet closes. */
  returnFocus: RefObject<HTMLElement | null>;
  /** How much of the page's top stays lit above the sheet, in px: its pinned menu. */
  lit: number;
  filters: Filter[];
  /** How many journeys the filters let through. */
  shown: number;
  /** Takes every filter off; absent while none is on. */
  onClear?: () => void;
}) {
  const [at, setAt] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const id = useId();
  /* Opened, a filter's options are brought into the sheet's sight whole. */
  const onGrown = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || event.currentTarget.inert) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    event.currentTarget.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
  };
  const count = `${shown} ${shown === 1 ? 'journey' : 'journeys'}`;
  return (
    <Dialog
      variant="sheet"
      open={open}
      onClose={onClose}
      returnFocus={returnFocus}
      title="Filters"
      closeLabel="Close the filters"
      lit={lit}
      aside={
        onClear && (
          <button
            type="button"
            className="jx-fs-clear"
            onClick={() => {
              onClear();
              // The button goes with the last filter; focus on it goes to the first row.
              list.current?.querySelector('button')?.focus();
            }}
          >
            Clear
          </button>
        )
      }
      foot={
        <>
          <button type="button" className="jx-fs-show" onClick={onClose}>
            Show {count}
          </button>
          <span className="sr-only" role="status">
            {count}
          </span>
        </>
      }
    >
      <ul ref={list} className="jx-fs" role="list">
        {filters.map(({ label, value, options, onPick, multi }, i) => {
          const on = at === label;
          return (
            <li key={label}>
              <button
                type="button"
                className="jx-fs-row"
                aria-expanded={on}
                aria-controls={`${id}-${i}`}
                onClick={() => setAt(on ? null : label)}
              >
                <span>{label}</span>
                <b>{value}</b>
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <div id={`${id}-${i}`} className="jx-fs-more" inert={!on} onTransitionEnd={onGrown}>
                <div role="group" aria-label={multi ? `${label}, one or more` : label}>
                  {options.map((o) => (
                    <button
                      key={o.key}
                      type="button"
                      className={o.on ? 'on' : undefined}
                      aria-pressed={o.on}
                      disabled={o.count === 0 && !o.on}
                      onClick={() => onPick(o.key)}
                    >
                      {o.label} <i>{o.count}</i>
                    </button>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Dialog>
  );
}
