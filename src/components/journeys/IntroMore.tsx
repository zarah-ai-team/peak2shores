'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

/** How many of the paragraphs after the opening one show before "Read more". */
const KEEP = 1;

/**
 * The body of Marc's introduction on a journey's overview (JyIntro), under
 * its opening paragraph (the owner's brief of 30 November 2026: "a
 * well-designed Read More button for users who wish to read the complete
 * description"). A long introduction shows its first paragraph whole and the
 * start of the next fading out, then a button that opens the rest in place;
 * open, the same button closes it again. Every word is in the page from the
 * start, for search engines and screen readers alike; the button only
 * changes what is drawn. An introduction of two paragraphs or fewer shows
 * whole, without the button.
 *
 * Marc's last line, where short, is his closing thought ("It is a place you
 * feel."): set apart in the serif's italic (`ip end`).
 */
export function IntroMore({ paras }: { paras: string[] }) {
  const [open, setOpen] = useState(false);
  const [full, setFull] = useState<number | null>(null);
  const rest = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const id = useId();

  const folds = paras.length > KEEP + 1;
  const shown = folds ? paras.slice(0, KEEP) : paras;
  const hidden = folds ? paras.slice(KEEP) : [];
  const classOf = (p: string, k: number) =>
    k === paras.length - 1 && paras.length > 1 && p.length <= 100 ? 'ip end' : 'ip';

  /* The rest's full height, so it opens to exactly that (and follows a change
     of width or of the reader's text size). */
  useEffect(() => {
    const el = rest.current;
    if (!el) return;
    const measure = () => setFull(el.scrollHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el.firstElementChild ?? el);
    return () => ro.disconnect();
  }, []);

  /* Closed again from far down the introduction, the button would be left
     above the screen: it is brought back into view, where the reader was. */
  useLayoutEffect(() => {
    if (open || !closing.current) return;
    closing.current = false;
    const b = button.current;
    if (!b) return;
    const top = b.getBoundingClientRect().top;
    if (top < 120) b.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [open]);

  return (
    <>
      {shown.map((p, k) => (
        <p key={p} className={classOf(p, k)}>
          {p}
        </p>
      ))}
      {folds && (
        <>
          <div
            ref={rest}
            id={id}
            className="ov-rest"
            data-open={open ? '' : undefined}
            style={full ? ({ '--full': `${full}px` } as CSSProperties) : undefined}
          >
            <div>
              {hidden.map((p, k) => (
                <p key={p} className={classOf(p, k + KEEP)}>
                  {p}
                </p>
              ))}
            </div>
          </div>
          <button
            ref={button}
            type="button"
            className="ov-toggle"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => {
              if (open) closing.current = true;
              setOpen(!open);
            }}
          >
            <span>{open ? 'Show less' : 'Read the full introduction'}</span>
            <svg viewBox="0 0 24 24" aria-hidden focusable="false">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </>
      )}
    </>
  );
}
