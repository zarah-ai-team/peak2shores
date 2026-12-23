'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PillarSymbol, type PillarId } from '@/components/ui/PillarSymbol';
import { holdHeader } from '@/lib/keepPlace';
import { STAGE_LIVE } from './stage';

/** A photograph and the frame it covers: which file to fetch, which point to keep. */
type Framed = {
  src: string;
  sizes: string;
  /** The crop: CSS object-position, two percentages where there is a `zoom`. */
  pos?: string;
  /** Closer in on that point: 2 shows half the photograph's width. */
  zoom?: number;
};

export type StagePillar = {
  id: PillarId;
  name: string;
  /** Marc's line. */
  line: string;
  /** The ground it stands on where the four follow one another (art.css). */
  ground: 'navy' | 'paper' | 'pale';
  photo: Framed & { alt: string; place?: string };
  /** Its signature experiences, each from a journey. */
  experiences: { title: string; journey: string; href: string; photo: Framed }[];
};

/** How far into its stretch of the scroll a name takes the reader. */
const INTO = 0.3;
/** How long a chosen name holds while the page glides to it. */
const HOLD_MS = 2000;

const STAGE = `screen and ${STAGE_LIVE}`;
const subscribe = (changed: () => void) => {
  const query = window.matchMedia(STAGE);
  query.addEventListener('change', changed);
  return () => query.removeEventListener('change', changed);
};
const isLive = () => window.matchMedia(STAGE).matches;
const notYet = () => false;

/**
 * A photograph in its frame. A closer crop is drawn larger than the frame that
 * cuts it (art.css), not scaled up once it is drawn: with the site's grade on
 * it, which is a filter, Safari would show that blurred.
 */
function Photo({ of: { src, sizes, pos, zoom }, alt }: { of: Framed; alt: string }) {
  const [x, y] = zoom && pos ? pos.split(' ') : [];
  return (
    <span className="xs-near" style={{ '--zoom': zoom, '--x': x, '--y': y } as CSSProperties}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="fill photo-grade"
        style={{ objectPosition: pos }}
      />
    </span>
  );
}

/**
 * Taste, Connect, Discover and Adventure on the Experiences page: a large
 * photograph each, Marc's line, and three signature experiences from the
 * journeys (the user's note of 22 December 2026: "now looks boring, please
 * make it professional and better").
 *
 * On a laptop (`STAGE_LIVE`) the four share one stage that stays in place
 * while the scroll carries the reader through them: the names stand as a list,
 * the one being read is bright and its line open beneath it, and its
 * photograph and experiences change with it. The names are tabs too: a press,
 * the arrow keys, Home and End, or a link to #taste … #adventure take the page
 * to that pillar's stretch of the scroll (`xs-runs`), as Space and Page Down
 * take it to the next one's, so what is shown always follows from where the
 * page stands.
 *
 * Everywhere else, and in the page as the server sends it, the four follow one
 * another, each complete, with its anchor.
 */
export function PillarStage({ pillars }: { pillars: StagePillar[] }) {
  const live = useSyncExternalStore(subscribe, isLive, notYet);
  const [on, setOn] = useState(0);
  const stage = useRef<HTMLElement>(null);
  const runs = useRef<HTMLDivElement>(null);
  /** The rule over each name, which fills as the scroll goes through it. */
  const rules = useRef<(HTMLSpanElement | null)[]>([]);
  /** The pillar a name has asked for and the page has not reached yet. */
  const held = useRef<number | null>(null);
  const release = useRef(0);
  /** Reads the scroll again on the next frame. */
  const readSoon = useRef(() => {});

  // Which of the four the scroll stands at, and how far through it.
  useEffect(() => {
    const el = stage.current;
    if (!live || !el) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const list = [...(runs.current?.children ?? [])] as HTMLElement[];
      // The page has gone and this frame was still to come.
      if (!list.length) return;
      const gone = -el.getBoundingClientRect().top;
      let i = 0;
      while (i < list.length - 1 && gone >= list[i + 1].offsetTop) i++;
      const asked = held.current;
      const waiting = asked !== null && asked !== i;
      // Straight onto the one rule: a value set for the list would have every
      // name in it styled anew at each step of the scroll.
      const part = waiting ? 0 : (gone - list[i].offsetTop) / list[i].offsetHeight;
      const rule = rules.current[waiting ? asked : i];
      if (rule) rule.style.transform = `scaleX(${Math.max(0, Math.min(1, part)).toFixed(3)})`;
      if (waiting) return;
      held.current = null;
      setOn(i);
    };
    const soon = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    readSoon.current = soon;
    // The reader takes the page over from a glide to a chosen name: with the
    // wheel, or a finger that moves it (a tap leaves the glide to run on).
    const free = () => {
      held.current = null;
    };
    read();
    window.addEventListener('scroll', soon, { passive: true });
    window.addEventListener('resize', soon);
    window.addEventListener('wheel', free, { passive: true });
    window.addEventListener('touchmove', free, { passive: true });
    return () => {
      window.removeEventListener('scroll', soon);
      window.removeEventListener('resize', soon);
      window.removeEventListener('wheel', free);
      window.removeEventListener('touchmove', free);
      readSoon.current = () => {};
      if (frame) cancelAnimationFrame(frame);
    };
  }, [live]);

  // The page goes to a pillar's stretch of the scroll. While the stage is
  // pinned nothing is seen to move but the change itself, so it goes at once
  // and the header keeps its state; from outside the stage it glides there.
  const go = useCallback((i: number) => {
    const el = stage.current;
    const run = runs.current?.children[i] as HTMLElement | undefined;
    if (!el || !run) return;
    const { top, bottom } = el.getBoundingClientRect();
    const now = top <= 1 && bottom >= window.innerHeight - 1;
    held.current = i;
    setOn(i);
    window.clearTimeout(release.current);
    release.current = window.setTimeout(() => {
      held.current = null;
      readSoon.current();
    }, HOLD_MS);
    if (now) holdHeader();
    window.dispatchEvent(
      new CustomEvent('p2s:scroll-to', {
        detail: { top: window.scrollY + top + run.offsetTop + run.offsetHeight * INTO, now },
      }),
    );
  }, []);
  useEffect(() => () => window.clearTimeout(release.current), []);

  // The page opened at a pillar's address (/experiences#connect). The browser
  // is on its way to the anchor as the server sent it, or there already: the
  // head of the stage. The page goes on from there to that pillar, a frame
  // later, when SmoothScroll is there to move it. A reader who is further
  // down by then is left alone, and so is a reload or a return.
  useEffect(() => {
    const i = pillars.findIndex((p) => `#${p.id}` === window.location.hash);
    const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    if (i < 1 || (visit && visit.type !== 'navigate')) return;
    const frame = requestAnimationFrame(() => {
      const top = stage.current?.getBoundingClientRect().top ?? -Infinity;
      if (isLive() && top > -window.innerHeight / 2) go(i);
    });
    return () => cancelAnimationFrame(frame);
  }, [pillars, go]);

  // Pinned, the four stand in one place: their photographs are fetched and
  // decoded together as the stage comes near, so no change shows an empty
  // frame. Where they follow one another each loads in its turn.
  useEffect(() => {
    const el = stage.current;
    if (!live || !el) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        el.querySelectorAll('img').forEach((img) => {
          img.loading = 'eager';
          img.decode().catch(() => {});
        });
      },
      { rootMargin: '100% 0px' },
    );
    near.observe(el);
    return () => near.disconnect();
  }, [live]);

  // With wider spacing of the text than ours, set by the reader, the names can
  // be taller than their column (art.css): the one being read is kept in sight.
  useEffect(() => {
    const at = (i: number) => rules.current[i]?.parentElement?.offsetTop ?? 0;
    if (live) stage.current?.querySelector('.xs-left')?.scrollTo(0, at(on) - at(0));
  }, [live, on]);

  // Space and Page Down take the pinned page to the next pillar, with Shift
  // and Page Up to the one before. The browser's own step is longer than a
  // pillar's stretch of the scroll, and could pass one by unseen. At the ends
  // the keys are the page's again.
  useEffect(() => {
    if (!live) return;
    const onPage = (e: globalThis.KeyboardEvent) => {
      const space = e.key === ' ';
      const by =
        e.key === 'PageDown' || (space && !e.shiftKey) ? 1 : e.key === 'PageUp' || space ? -1 : 0;
      if (!by || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      // Space is a button's or a field's that has the focus; the menu and a
      // pop-up keep their keys.
      const theirs = `${space ? 'button, input, ' : ''}select, textarea, [role="dialog"], dialog`;
      if (e.target instanceof Element && e.target.closest(theirs)) return;
      if (document.documentElement.hasAttribute('data-nav-open')) return;
      const box = stage.current?.getBoundingClientRect();
      if (!box || box.top > 1 || box.bottom < window.innerHeight - 1) return;
      if (!runs.current?.children[on + by]) return;
      e.preventDefault();
      go(on + by);
    };
    window.addEventListener('keydown', onPage);
    return () => window.removeEventListener('keydown', onPage);
  }, [live, on, go]);

  // With a name in focus, the arrow keys, Home and End go from name to name,
  // counted from the one being read: the scroll may have moved on from the one
  // that has the focus. Past the first and the last they move the page, as
  // they do with Alt, Ctrl or Cmd. A name the reader has scrolled away from lets go of the focus, so
  // that no key pulls the page back to it.
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const at = e.currentTarget.getBoundingClientRect();
    if (at.bottom < 0 || at.top > window.innerHeight) {
      e.currentTarget.blur();
      return;
    }
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const last = pillars.length - 1;
    const next = on === last ? undefined : on + 1;
    const before = on === 0 ? undefined : on - 1;
    const to = {
      ArrowDown: next,
      ArrowRight: next,
      ArrowUp: before,
      ArrowLeft: before,
      Home: 0,
      End: last,
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    document.getElementById(`xs-tab-${pillars[to].id}`)?.focus({ preventScroll: true });
    go(to);
  };

  return (
    // `data-header-aside`: the site's header steps aside however slowly the
    // page is scrolled down (Header.tsx).
    <section ref={stage} className="xs" aria-label="The four pillars" data-header-aside>
      {/* The stretch of scroll each of the four has, one after another, while
          the stage is pinned over them; each holds its pillar's anchor. */}
      <div ref={runs} className="xs-runs" data-no-settle>
        {pillars.map((p) => (
          <div key={p.id} className="xs-run">
            {live && <span id={p.id} className="xs-mark" />}
          </div>
        ))}
      </div>

      <div className="xs-pin" data-no-settle>
        <div className="xs-left">
          <div
            role="tablist"
            aria-label="The four pillars"
            aria-orientation="vertical"
            className="xs-tabs"
          >
            {pillars.map((p, i) => (
              <div key={p.id} role="presentation" className={i === on ? 'xs-tab is-on' : 'xs-tab'}>
                <span
                  ref={(el) => {
                    rules.current[i] = el;
                  }}
                  className="xs-rule"
                />
                <button
                  type="button"
                  role="tab"
                  id={`xs-tab-${p.id}`}
                  aria-controls={`xs-${p.id}`}
                  aria-selected={i === on}
                  aria-describedby={`xs-line-${p.id}`}
                  tabIndex={i === on ? 0 : -1}
                  onClick={() => go(i)}
                  onKeyDown={onKey}
                >
                  <span>{p.name}</span>
                  <PillarSymbol pillar={p.id} size={30} weight={1.25} />
                </button>
                {/* Read out with the name; the panel itself has it too. */}
                <div className="xs-more" aria-hidden>
                  <p id={`xs-line-${p.id}`}>{p.line}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="lab" aria-hidden>
            Signature experiences
          </p>
        </div>

        {pillars.map((p, i) => (
          // Not a <section>: the site's scroll slide-in takes each part of one
          // on its own (globals.css), and here they arrive together. On the
          // stage the three not being read are out of reach at once, also while
          // the last one still fades.
          <div
            key={p.id}
            id={`xs-${p.id}`}
            role={live ? 'tabpanel' : 'region'}
            aria-labelledby={live ? `xs-tab-${p.id}` : `xs-name-${p.id}`}
            inert={live && i !== on}
            className={`xs-p on-${p.ground}${i === on ? ' is-on' : ''}`}
          >
            {!live && <span id={p.id} className="xs-mark" />}
            <figure className="xs-photo">
              <Photo of={p.photo} alt={p.photo.alt} />
              {p.photo.place && <figcaption>{p.photo.place}</figcaption>}
            </figure>
            <div className="xs-words">
              <div className="xs-name">
                <h2 id={`xs-name-${p.id}`}>{p.name}</h2>
                <PillarSymbol pillar={p.id} size={30} weight={1.25} />
              </div>
              <p>{p.line}</p>
            </div>
            <p className="lab">Signature experiences</p>
            <ul className="xs-list">
              {p.experiences.map((x) => (
                <li key={x.title}>
                  <Link href={x.href} className="xs-x">
                    <span className="pic">
                      {/* The link's own words name it. */}
                      <Photo of={x.photo} alt="" />
                    </span>
                    <span className="w">
                      <span className="t">{x.title}</span>
                      <span className="j">
                        {x.journey}&nbsp;<span aria-hidden>→</span>
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
