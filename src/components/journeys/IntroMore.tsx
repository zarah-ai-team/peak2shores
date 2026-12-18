'use client';

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from 'react';
import { keepPlace } from '@/lib/keepPlace';

/** How many of the paragraphs after the opening one show before "Read more". */
const KEEP = 1;

/** Where "The journey" stands in two columns (journey-editorial.css). */
const TWO_COLUMNS = '(min-width: 801px)';
const watchColumns = (onChange: () => void) => {
  const mq = window.matchMedia(TWO_COLUMNS);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};
const inColumns = () => window.matchMedia(TWO_COLUMNS).matches;
const notYet = () => false;

/**
 * The body of Marc's introduction on a journey's overview (JyIntro), under
 * its opening paragraph (the owner's brief of 30 November 2026: "a
 * well-designed Read More button for users who wish to read the complete
 * description"). A long introduction shows its first paragraph whole and the
 * start of the next fading out, then a button that opens the rest in place;
 * open, the same button closes it again. Every word is in the page from the
 * start, for search engines; while folded, the rest is out of reach of
 * screen readers and the keyboard too (`inert`), so that "collapsed" is true
 * for them as well. An introduction of two paragraphs or fewer shows whole,
 * without the button.
 *
 * `wide`: what changes where the overview stands in two columns (from
 * 801px), beside Marc's note, so the introduction does not end well above the
 * note's card; a phone keeps the fold as it is. 'whole': the rest shows whole
 * and the button is away (`data-wide`, journey-editorial.css), and the rest
 * is in reach of screen readers and the keyboard there. 'more': one more
 * paragraph shows before the fold. The second takes effect once the page has
 * hydrated.
 *
 * Marc's last line, where short, is his closing thought ("It is a place you
 * feel."): set apart in the serif's italic (`ip end`).
 */
export function IntroMore({ paras, wide }: { paras: string[]; wide?: 'whole' | 'more' }) {
  const [open, setOpen] = useState(false);
  /* In two columns now (false until the page has hydrated: the stylesheet
     already shows a 'whole' rest there). */
  const columns = useSyncExternalStore(watchColumns, inColumns, notYet);
  const whole = wide === 'whole' && columns;
  const keep = wide === 'more' && columns ? KEEP + 1 : KEEP;
  const [full, setFull] = useState<number | null>(null);
  /* Closing folds the rest away at once (`data-snap`), so the page can move
     by what it lost in the same frame; opening glides. `pressed` is where
     the button was when "Show less" was pressed. */
  const [snap, setSnap] = useState(false);
  const pressed = useRef<number | null>(null);
  const rest = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  const folds = paras.length > KEEP + 1;
  const shown = folds ? paras.slice(0, keep) : paras;
  const hidden = folds ? paras.slice(keep) : [];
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

  /* Closed again from far down the introduction, the button would rise by
     everything folded away, often off the top of the screen: the page moves
     by as much, so it stays where it was pressed, with the reader. */
  useLayoutEffect(() => {
    const at = pressed.current;
    if (open || at === null) return;
    pressed.current = null;
    const b = button.current;
    if (b) keepPlace(b.getBoundingClientRect().top - at);
    // The next opening glides again.
    const t = window.setTimeout(() => setSnap(false), 50);
    return () => window.clearTimeout(t);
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
            data-snap={snap ? '' : undefined}
            data-wide={wide === 'whole' ? '' : undefined}
            inert={!open && !whole}
            style={full ? ({ '--full': `${full}px` } as CSSProperties) : undefined}
          >
            <div>
              {hidden.map((p, k) => (
                <p key={p} className={classOf(p, k + keep)}>
                  {p}
                </p>
              ))}
            </div>
          </div>
          <button
            ref={button}
            type="button"
            className="ov-toggle"
            data-wide={wide === 'whole' ? '' : undefined}
            aria-expanded={open}
            aria-controls={id}
            onClick={(e) => {
              if (open) {
                pressed.current = e.currentTarget.getBoundingClientRect().top;
                setSnap(true);
              }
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
