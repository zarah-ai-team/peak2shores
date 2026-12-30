'use client';

import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HIDE_AFTER } from '@/components/layout/Header';
import { ButtonLink } from '@/components/ui/Button';
import { availability, type DepartureStatus } from '@/lib/availability';
import { PER_PERSON } from '@/lib/journeyPrice';
import { PRICE_ON_REQUEST } from '@/lib/journeyTypes';
import { OpenJourneyForm } from './forms/JourneyForms';
import './journey-tabs.css';

export type JourneyTab = {
  id: string;
  label: string;
  /**
   * The tab's full name where `label` is its short one: "Journey Highlights"
   * for "Highlights". Shown in place of `label` at every width; on a laptop,
   * from 1280px, only while every tab still fits beside the booking block
   * (see JourneyTabs).
   */
  long?: string;
};

/**
 * From this width (Tailwind's `xl`) the tabs stand beside the booking block
 * without scrolling, so a full name (`long`) shows only while it fits.
 */
const LONG_NAMES_FROM = '(min-width: 80rem)';

/** The room, in px, the tabs keep to spare before a full name is shown again. */
const LONG_NAME_SPARE = 8;

/** A tab's name that is not the one on show: out of sight and out of the flow, still measured. */
const NAME_AWAY = 'invisible absolute';

/**
 * The bar's price while a journey has none. A price slot elsewhere reads "On
 * request" beside its label ("Price"); the bar has no label, so it says what
 * is on request. A journey with a price reads "USD 12,400 per person", as it
 * is given; on a phone "per person" is small, and stands under the figure
 * where the line has no room for both (`.per`, journey-editorial.css).
 */
const BAR_PRICE_ON_REQUEST = 'Price on request';
function BarPrice({ price }: { price: string }) {
  if (price === PRICE_ON_REQUEST) return BAR_PRICE_ON_REQUEST;
  if (!price.endsWith(` ${PER_PERSON}`)) return price;
  return (
    <>
      {price.slice(0, -PER_PERSON.length)}
      <span className="per">{PER_PERSON}</span>
    </>
  );
}

/**
 * A journey at a glance, in words: "13 days", "10–18 guests" and its
 * price, and its booking status (the best of its departures, from
 * journeyAvailability() in lib/availability.ts), which names the button:
 * "Request your place" while booking now, "Secure your place" once
 * guaranteed, "Explore other journeys" once sold out. Without a status the
 * journey is booking now.
 */
export type JourneyGlance = {
  days: string;
  group: string;
  price: string;
  status?: DepartureStatus;
};

/** Which ends of a tab strip that scrolls sideways have tabs hidden past them. */
type Edge = 'start' | 'end' | 'both';

/** The ends of the strip with tabs hidden past them, where it scrolls sideways. */
const edgeOf = (list: HTMLElement): Edge | null => {
  const max = list.scrollWidth - list.clientWidth;
  const start = list.scrollLeft > 1;
  const end = list.scrollLeft < max - 1;
  return start && end ? 'both' : start ? 'start' : end ? 'end' : null;
};

/** Where "Explore other journeys" leads once every departure is sold out. */
const OTHER_JOURNEYS = '/journeys#collection';

/** The reader moving the page themselves: an arrival is then left where it is. */
const TAKE_OVER = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;

/** When the reader last went Back or Forward within the visit (popstate). */
let traversedAt = Number.NEGATIVE_INFINITY;
if (typeof window !== 'undefined')
  window.addEventListener(
    'popstate',
    () => {
      traversedAt = performance.now();
    },
    true,
  );

/**
 * How the page on screen was reached. 'traverse': Back or Forward within the
 * site a moment ago; the router and the browser put the reader back where
 * they were, and SmoothScroll leaves them there too. 'restore': a reload, or
 * Back or Forward that loaded the page afresh, still on the entry the browser
 * loaded; the browser puts the reader back near where they were. 'visit':
 * anything else, a new visit to the section.
 */
function arrivalKind(): 'visit' | 'traverse' | 'restore' {
  if (performance.now() - traversedAt < 2000) return 'traverse';
  const entry = performance.getEntriesByType('navigation')[0] as
    PerformanceNavigationTiming | undefined;
  if (entry?.type !== 'reload' && entry?.type !== 'back_forward') return 'visit';
  // Still the entry the browser loaded, with no visit within the site since.
  // The router replaces the entry as the page starts (replaceState), which
  // gives it a new object but keeps its key; a visit gets a new key.
  const nav = (
    window as unknown as {
      navigation?: {
        activation?: { entry?: { key?: string } | null } | null;
        currentEntry?: { key?: string } | null;
      };
    }
  ).navigation;
  const loaded = nav?.activation?.entry?.key;
  if (loaded && nav?.currentEntry?.key)
    return loaded === nav.currentEntry.key ? 'restore' : 'visit';
  // Without the Navigation API: the address the browser loaded, in the first
  // seconds of the page.
  return performance.now() < 10_000 &&
    entry.name.split('#')[0] === window.location.href.split('#')[0]
    ? 'restore'
    : 'visit';
}

/**
 * The journey page's menu, after A&K: Journey Highlights │ Itinerary │ Stays
 * │ Dates & Prices │ Essential information, pinned at the top once the hero
 * has passed. The tab whose section is under the bar is marked current as
 * the page scrolls; above the first tab's section the first tab is current,
 * so on a journey's page "Journey Highlights" stays current while the reader
 * is still in "The journey" before it, and no later tab lights up there (the
 * first tab was "Overview" until December 2026; #overview still leads to
 * "The journey"). The tabs are plain anchor links, so they work before hydration and
 * every section keeps its own address. Where the tabs are wider than their
 * room they scroll sideways: the current one is kept in view, and the end
 * with tabs hidden past it fades out.
 *
 * A tab may carry a full name beside its short one (`long`: the first tab
 * of a journey's page, "Journey Highlights" for "Highlights"; Marc's ruling
 * of 7 December 2026 that the menu reads "Journey Highlights"). The full
 * name shows on a laptop, from 1280px, where the bar holds every tab beside
 * the booking block: on all six journeys it does at 1280px (measured 17
 * December 2026: 15px to spare with eight tabs and with nine, 16px with
 * seven). To make that room the tabs of a menu of eight or more sit a
 * little closer on the narrowest laptops alone, from 1280px to 1343px;
 * from 1344px the bar has the room at its usual spacing. Below 1280px the
 * tabs scroll sideways beside the booking block in any case, so the full
 * name shows there too (as the ruling asks). Should the tabs on a laptop
 * ever not fit with the full name (a price in the booking block, a longer
 * button, a larger text size), the short one takes its place, and the full
 * one returns once there is room for it. Type sizes never change.
 *
 * The header steps aside on a scroll down and the bar moves up to the very
 * top of the screen in its place, at every size, and back under the header
 * when it returns on a scroll up (the owner's decision of 25 November 2026;
 * globals.css). An in-page link (a tab, or any link to a part of the page)
 * lands its section flush under the bar in the state the header will be in
 * once the page has moved: away on the way down, back on the way up.
 *
 * With `glance` (a journey's own page), the bar also carries the journey's
 * booking (Ishika's notes of 9 November 2026, item 17a; the owner's decisions
 * of 18 November): from 1024px, at its right end, the journey's days, group
 * size and price and the booking button its status names; on a phone or
 * a tablet, a slim bar fixed to the foot of the screen with the days, the
 * group size (not under 430px wide), the price and the same button,
 * shown once the hero has gone and hidden while the footer is on the screen,
 * so that there the tabs keep the menu bar's whole width. That bar is marked
 * `data-fab-away`, so the floating "Connect with our team" steps aside while
 * it shows. On a short screen (a phone held sideways) the slim bar stays down
 * and the facts and the button join the tabs instead, as from 1024px
 * (journey-editorial.css: under 640px wide without the group size; under
 * 560px, a phone held upright on a short screen, the button alone). The
 * button opens the page's inquiry pop-up, so it must sit inside the page's
 * `JourneyFormsProvider`; once the journey is sold out it leads to the other
 * journeys instead.
 *
 * Without `glance`, a link button sits at the right of the bar only where
 * `cta` is given.
 *
 * The bar runs edge to edge on the header's own gutter, so its tabs start
 * under the logo and its right end lines up with the menu button, as the
 * sections of the pages that carry it (a journey's page and the Journeys
 * page) do.
 */
export function JourneyTabs({
  tabs,
  glance,
  cta,
  ctaHref = '/plan#contact',
  label = 'This journey',
}: {
  tabs: JourneyTab[];
  /** The journey's days, group size, price and status, for its booking block. */
  glance?: JourneyGlance;
  /** The button's label. Leave it out and the bar carries the tabs alone. */
  cta?: string;
  /** Where the button goes: the inquiry form on the Plan page by default. */
  ctaHref?: string;
  label?: string;
}) {
  const [current, setCurrent] = useState(tabs[0]?.id);
  const [edge, setEdge] = useState<Edge | null>(null);
  const [barOn, setBarOn] = useState(false);
  // No room for a tab's full name (`long`) where the screen's width would show it.
  const [tight, setTight] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const withBar = !!glance;
  const status = glance?.status ?? 'booking-now';

  // An in-page link lands its section flush under the bar in the state the
  // header will be in once the page has moved: on the way down the header
  // steps aside (past HIDE_AFTER, as Header.tsx decides), so the bar alone is
  // above the section; on the way up the header returns above the bar. The
  // landing is the page's scroll padding, set for this one move as the link is
  // followed (the browser still scrolls, focuses and updates the address
  // itself), then left to the stylesheet again (globals.css), which follows
  // the header as it is.
  useEffect(() => {
    const root = document.documentElement;
    let timer = 0;
    const release = () => {
      window.clearTimeout(timer);
      root.style.removeProperty('scroll-padding-top');
      window.removeEventListener('scrollend', release);
    };
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
      let id = link?.getAttribute('href')?.slice(1) ?? '';
      try {
        id = decodeURIComponent(id);
      } catch {
        // A malformed escape: the id as written.
      }
      const target = id ? document.getElementById(id) : null;
      const bar = navRef.current;
      if (!target || !bar) return;
      const header = document.querySelector<HTMLElement>('.site-header');
      const barHeight = bar.offsetHeight;
      const y = window.scrollY;
      // Where the section would land with the bar alone above it.
      const land = target.getBoundingClientRect().top + y - barHeight;
      const moves = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
      const away = header?.hasAttribute('data-hidden') ?? false;
      // Keyboard focus in the header holds it in place (Header.tsx `data-keyed`).
      const held = header?.hasAttribute('data-keyed') ?? false;
      // The header steps aside only on a move down of some length past
      // HIDE_AFTER (a short glide may not get there), and comes back on any
      // move up; under reduced motion it never moves at all.
      const willBeAway =
        moves && !held && land >= HIDE_AFTER && (land > y + 64 || (away && land >= y - 1));
      release();
      root.style.setProperty(
        'scroll-padding-top',
        `${willBeAway ? barHeight : barHeight + (header?.offsetHeight ?? 0)}px`,
      );
      window.addEventListener('scrollend', release, { once: true });
      timer = window.setTimeout(release, 1500);
    };
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      release();
    };
  }, []);

  // Arriving at a section (a shared address, /journeys/swiss-elegance#dates,
  // or a link from another page): the browser, or the router, sets off for it
  // reckoning with the header above the bar, but on the way down the header
  // steps aside, so the section would come to rest a header's height below
  // the bar (or under it, should the header come back). Once the page has
  // loaded and is still, a section left within a header and a bar's height of
  // where it belongs (more by as much as the cards above it have shrunk since
  // the page set off) is brought flush under the bar, in the state the header
  // will be in once the page has moved, as an in-page link lands (above). A
  // page put back (Back or Forward within the site, a reload: arrivalKind) is
  // left where it was put, but for a reload that left the section's start
  // just above the bar, and so is a page the reader has already taken over.
  useEffect(() => {
    const raw = window.location.hash.slice(1);
    const bar = navRef.current;
    if (!raw || !bar) return;
    let id = raw;
    try {
      id = decodeURIComponent(raw);
    } catch {
      // A malformed escape: the id as written.
    }
    const target = document.getElementById(id);
    const kind = arrivalKind();
    if (!target || kind === 'traverse') return;
    const restore = kind === 'restore';
    // Where the section stood in the page when the browser or the router set
    // off for it: the Journeys cards fit themselves to the screen a frame
    // later, and the section rises by as much as they shrink.
    const from = target.getBoundingClientRect().top + window.scrollY;
    // Where the last move was to leave the section. It is looked at once more
    // when the page rests: a glide of the browser's own that had only paused
    // adds what was left of it to the move, and the section is moved again.
    let aimed = Number.NaN;
    let timer = 0;
    let giveUp = 0;
    let stopped = false;
    // Still: no scroll for 200ms, counted once the page has loaded, and
    // waited for no longer than 6 seconds from then.
    const settle = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(align, 200);
    };
    const arm = () => {
      giveUp = window.setTimeout(stop, 6000);
      window.addEventListener('scroll', settle, { passive: true });
      settle();
    };
    const stop = () => {
      stopped = true;
      window.clearTimeout(timer);
      window.clearTimeout(giveUp);
      window.removeEventListener('load', arm);
      window.removeEventListener('scroll', settle);
      for (const type of TAKE_OVER) window.removeEventListener(type, stop);
    };
    const align = () => {
      if (stopped) return;
      // The page's own arrival (PageTransition's 12px rise) still carrying
      // the section: it is measured once that has finished.
      const moving = document.getAnimations().filter((a) => {
        const el = a.effect instanceof KeyframeEffect ? a.effect.target : null;
        const end = a.effect?.getComputedTiming().endTime;
        return (
          a.playState === 'running' &&
          a.timeline === document.timeline &&
          typeof end === 'number' &&
          Number.isFinite(end) &&
          el instanceof Element &&
          el.contains(target)
        );
      });
      if (moving.length) {
        void Promise.allSettled(moving.map((a) => a.finished)).then(align);
        return;
      }
      const header = document.querySelector<HTMLElement>('.site-header');
      const headerHeight = header?.offsetHeight ?? 0;
      const barHeight = bar.offsetHeight;
      const away = header?.hasAttribute('data-hidden') ?? false;
      const held = header?.hasAttribute('data-keyed') ?? false;
      const moves = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
      const y = window.scrollY;
      const top = target.getBoundingClientRect().top;
      if (Math.abs(top - aimed) < 2) {
        stop();
        return;
      }
      // Under the bar alone if the header is, or will be, away after the move
      // (as Header.tsx decides: past HIDE_AFTER, a move down of over 8px, or
      // none to speak of while it is away, and no keyboard focus in it); else
      // under the header and the bar.
      const under = top - barHeight;
      const willBeAway =
        moves && !held && y + under >= HIDE_AFTER && (under > 8 || (away && under >= -4));
      const move = willBeAway ? under : under - headerHeight;
      // A page put back (a reload): the reader is where they were, the header
      // perhaps back above the bar where it had stepped aside, so a section
      // they were reading at its start, left within a header and two bars'
      // height, is set back in place at once; one further off is left where
      // the browser put it. On a visit: further off than a header and a bar
      // (plus whatever the section has risen since), the page is still on its
      // way, in a pause of the browser's own glide, or was put back somewhere
      // else; it is looked at again the next time it comes to rest, until the
      // reader takes over or the six seconds are up.
      if (restore) {
        stop();
        if (Math.abs(move) < 2 || Math.abs(move) > headerHeight + 2 * barHeight) return;
        window.scrollTo({ top: y + move, behavior: 'instant' });
        return;
      }
      const shift = Math.abs(top + y - from);
      if (Number.isNaN(aimed) && Math.abs(move) > headerHeight + barHeight + shift) return;
      if (Math.abs(move) < 2) {
        stop();
        return;
      }
      aimed = top - move;
      window.scrollTo({ top: y + move, behavior: moves ? 'smooth' : 'instant' });
    };
    for (const type of TAKE_OVER) window.addEventListener(type, stop, { passive: true });
    if (document.readyState === 'complete') arm();
    else window.addEventListener('load', arm);
    return stop;
  }, []);

  useEffect(() => {
    const sections = tabs
      .map((tab) => document.getElementById(tab.id))
      .filter((el): el is HTMLElement => el !== null);
    let frame = 0;
    const measure = () => {
      frame = 0;
      // A section is current once its top has passed a line 30% of the way
      // down the screen, or the line where an in-page link lands it (the
      // page's scroll padding, under the pinned bar) when that is lower, as
      // on a phone held sideways: a tapped section is then always current.
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const line = Math.max(window.innerHeight * 0.3, pad + 2);
      // The lowest section on the page whose top has passed it — by position,
      // since the menu need not list the sections in page order. Until one
      // has (the hero, and "The journey" above the Journey Highlights), the
      // first tab.
      let active = sections[0]?.id;
      let best = -Infinity;
      for (const el of sections) {
        const top = el.getBoundingClientRect().top;
        if (top <= line && top > best) {
          best = top;
          active = el.id;
        }
      }
      setCurrent(active);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [tabs]);

  // Where the strip scrolls sideways, the ends with tabs hidden past them.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => setEdge(edgeOf(list));
    update();
    // The strip and each tab: a tab widens when its font arrives after the
    // first measure, while the strip itself keeps its size.
    const resize = new ResizeObserver(update);
    resize.observe(list);
    list.querySelectorAll('li').forEach((li) => resize.observe(li));
    list.addEventListener('scroll', update, { passive: true });
    return () => {
      resize.disconnect();
      list.removeEventListener('scroll', update);
    };
  }, [tabs]);

  // A tab's full name ("Journey Highlights") shows at every width as the
  // page is first drawn. Here, on a laptop (from 1280px, where the tabs do not
  // scroll), it gives way to the short name wherever the tabs would then no
  // longer all fit beside the booking block, and returns once they would again with a little to spare, so the
  // bar never switches back and forth at the edge.
  useEffect(() => {
    const list = listRef.current;
    const row = list?.parentElement;
    const full = list?.querySelector<HTMLElement>('[data-name="long"]');
    const short = list?.querySelector<HTMLElement>('[data-name="short"]');
    if (!list || !row || !full || !short) return;
    const laptop = window.matchMedia(LONG_NAMES_FROM);
    const fit = () => {
      if (!laptop.matches) {
        setTight(false);
        return;
      }
      const rowStyle = getComputedStyle(row);
      const listStyle = getComputedStyle(list);
      const px = (value: string) => parseFloat(value) || 0;
      // The widest the strip may be: the bar less its gutters, the booking
      // block and the gap before it (the strip's own side margins are
      // negative, so they add to its room).
      const beside = list.nextElementSibling?.getBoundingClientRect().width ?? 0;
      const room =
        row.clientWidth -
        px(rowStyle.paddingLeft) -
        px(rowStyle.paddingRight) -
        (beside ? beside + px(rowStyle.columnGap) : 0) -
        px(listStyle.marginLeft) -
        px(listStyle.marginRight);
      const shown = getComputedStyle(full).position !== 'absolute';
      const extra = full.getBoundingClientRect().width - short.getBoundingClientRect().width;
      setTight(
        shown ? list.scrollWidth > room + 0.5 : list.scrollWidth + extra > room - LONG_NAME_SPARE,
      );
    };
    // The bar, the strip and the booking block, and each tab: a tab widens
    // when its font arrives, the block when its price does.
    const resize = new ResizeObserver(fit);
    resize.observe(row);
    for (const el of row.children) resize.observe(el);
    list.querySelectorAll('li').forEach((li) => resize.observe(li));
    laptop.addEventListener('change', fit);
    return () => {
      resize.disconnect();
      laptop.removeEventListener('change', fit);
    };
  }, [tabs]);

  // The first tab's name has just changed: the strip's ends are read again
  // before the screen is drawn, so it never shows, even for a moment, the
  // fade of tabs that are no longer hidden.
  useLayoutEffect(() => {
    const list = listRef.current;
    if (list) setEdge(edgeOf(list));
  }, [tight]);

  /* Where the tabs overflow, a mouse wheel over the strip moves it sideways
     (while it can still move that way), and a tab reached by the keyboard
     is brought into view, so no tab is out of reach without a touch screen. */
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const onWheel = (e: WheelEvent) => {
      if (list.scrollWidth <= list.clientWidth + 1) return;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const max = list.scrollWidth - list.clientWidth;
      const room = e.deltaY > 0 ? list.scrollLeft < max - 1 : list.scrollLeft > 1;
      if (!room) return;
      e.preventDefault();
      list.scrollLeft += e.deltaY;
    };
    // Only for the keyboard: under a finger the focus comes as it goes down,
    // and a half-hidden tab moved from under it before it was lifted, so the
    // tap was lost.
    const onFocus = (e: FocusEvent) => {
      const link = e.target as HTMLElement;
      if (!link.matches(':focus-visible')) return;
      link.closest('li')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    };
    list.addEventListener('wheel', onWheel, { passive: false });
    list.addEventListener('focusin', onFocus);
    return () => {
      list.removeEventListener('wheel', onWheel);
      list.removeEventListener('focusin', onFocus);
    };
  }, []);

  // The current tab is brought into the strip's view, sideways only.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector('[aria-current]')?.parentElement;
    if (!list || !item || list.scrollWidth <= list.clientWidth + 1) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollTo({
      left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2,
      behavior: reduce ? 'auto' : 'smooth',
    });
  }, [current]);

  // The phone's and tablet's booking bar: on once the hero has gone up off
  // the screen or under the fixed header, off again while the footer is on
  // the screen. The header hides the strip of the screen it covers, so the
  // hero counts as gone once it has passed beneath it: a link to the
  // overview (#overview), which lands with the hero's foot just at the
  // header's, brings the bar up too.
  useEffect(() => {
    if (!withBar) return;
    const hero = document.querySelector('[data-hero]');
    const footer = document.querySelector('footer');
    // One pixel more than the header, so a hero ending exactly at its foot is past.
    const header = document.querySelector('.site-header');
    const under = Math.ceil(header?.getBoundingClientRect().height ?? 0) + 1;
    let past = !hero;
    let foot = false;
    const watch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === hero)
            past = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          else foot = entry.isIntersecting;
        }
        setBarOn(past && !foot);
      },
      { rootMargin: `-${under}px 0px 0px 0px` },
    );
    if (hero) watch.observe(hero);
    if (footer) watch.observe(footer);
    if (!hero && !footer) setBarOn(true);
    return () => watch.disconnect();
  }, [withBar]);

  // The booking button, named by the journey's status: the inquiry pop-up
  // while places can be requested or secured, the other journeys once every
  // departure is sold out. The same button in the bar and in the phone's bar.
  const pill =
    status === 'sold-out' ? (
      <Link href={OTHER_JOURNEYS} className="jt-pill">
        {availability[status].cta}
      </Link>
    ) : (
      <OpenJourneyForm kind="enquiry" className="jt-pill">
        {availability[status].cta}
      </OpenJourneyForm>
    );

  // A menu with a full name to show, and eight tabs or more: on the
  // narrowest laptops (1280px to 1343px) its tabs sit a little closer than
  // `data-many` sets them (journey-tabs.css), nine closer than eight, so the
  // full name fits beside the booking block. From 1344px the usual spacing has
  // the room. Spacing only.
  const closer = !tabs.some((tab) => tab.long) ? 0 : tabs.length > 8 ? 2 : tabs.length > 7 ? 1 : 0;

  return (
    <>
      <nav
        ref={navRef}
        aria-label={label}
        data-journey-tabs
        className="sticky top-[var(--nav-h-compact)] z-20 border-b border-line bg-ivory"
      >
        <div className="flex w-full items-center justify-between gap-6 px-[clamp(1.25rem,3.39vw,4rem)]">
          <ul
            ref={listRef}
            data-edge={edge ?? undefined}
            data-many={tabs.length > 7 ? '' : undefined}
            className={`jt-tabs relative m-0 flex min-w-0 list-none scroll-px-10 gap-1 overflow-x-auto p-0 [--tab-in:0.375rem] [scrollbar-width:none] ${
              // On a journey's page the tabs sit closer below 1280px: there
              // they share the bar with the booking block, or (on a tablet)
              // are too many for its width.
              glance
                ? 'md:[--tab-in:0.625rem] xl:gap-4 xl:[--tab-in:0.75rem]'
                : 'md:gap-4 md:[--tab-in:0.75rem]'
            } ${
              closer === 2
                ? 'xl:max-[84rem]:!gap-[0.0625rem] xl:max-[84rem]:![--tab-in:0.375rem]'
                : closer === 1
                  ? 'xl:max-[84rem]:![--tab-in:0.4375rem]'
                  : ''
            }`}
          >
            {tabs.map((tab) => {
              const on = tab.id === current;
              return (
                <li key={tab.id} className="shrink-0">
                  {/* The focus ring is drawn inside the tab: the strip scrolls
                      sideways, so it clips anything drawn outside its edges.
                      Below md the 11px label has a 12px line: an 11px line
                      centred in the 56px tab lands on a half pixel, and the
                      labels after the active one were drawn 1px higher. On a
                      phone it is 12px, as every label there, its letters a
                      little closer so the strip shows as many names. */}
                  <a
                    href={`#${tab.id}`}
                    aria-current={on ? 'location' : undefined}
                    className={`nav-label relative flex min-h-14 items-center transition-colors focus-visible:-outline-offset-2 duration-300 max-md:!text-[0.6875rem] max-md:!leading-[0.75rem] max-md:!tracking-[0.1em] max-[37.5rem]:!text-[0.75rem] max-[37.5rem]:!tracking-[0.06em] after:absolute after:bottom-0 after:h-0.5 after:transition-transform after:duration-300 ${
                      on
                        ? 'text-ink after:scale-x-100 after:bg-acqua-deep'
                        : 'text-muted after:scale-x-0 after:bg-acqua-deep hover:text-ink'
                    }`}
                  >
                    {/* Both names are in the page; the one not on show is
                        out of sight, out of the flow and unread (hidden
                        from assistive technology too), and still measured.
                        The full name, unless a laptop's bar has no room
                        for it (`tight`): then the short one. */}
                    {tab.long ? (
                      <>
                        <span
                          data-name="long"
                          className={`whitespace-nowrap ${tight ? NAME_AWAY : ''}`}
                        >
                          {tab.long}
                        </span>
                        <span
                          data-name="short"
                          className={`whitespace-nowrap ${tight ? '' : NAME_AWAY}`}
                        >
                          {tab.label}
                        </span>
                      </>
                    ) : (
                      tab.label
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          {glance ? (
            <div className="jt-aside">
              <ul className="jt-glance" aria-label="This journey at a glance">
                <li>{glance.days}</li>
                <li>{glance.group}</li>
                <li className="v">
                  <BarPrice price={glance.price} />
                </li>
              </ul>
              {pill}
            </div>
          ) : (
            cta && (
              <div className="hidden shrink-0 items-center gap-6 md:flex">
                <ButtonLink href={ctaHref} variant="navy" arrow className="!rounded-full !py-3.5">
                  {cta}
                </ButtonLink>
              </div>
            )
          )}
        </div>
      </nav>
      {glance && (
        <div className="jt-ibar" data-on={barOn ? '' : undefined} data-fab-away>
          <ul className="jt-glance" aria-label="This journey at a glance">
            <li>{glance.days}</li>
            <li>{glance.group}</li>
            <li className="v">
              <BarPrice price={glance.price} />
            </li>
          </ul>
          {pill}
        </div>
      )}
    </>
  );
}
