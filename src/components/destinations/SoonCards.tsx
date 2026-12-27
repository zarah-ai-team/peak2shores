'use client';

import Image from 'next/image';
import { useEffect, useRef, type CSSProperties } from 'react';
import { NOTIFY_WORDS } from '@/components/request/bus';
import { NotifyLink } from '@/components/request/NotifyLink';
import { shareInView } from '@/lib/shareInView';

/** The Circle's sign-up on the homepage: where "Notify me" leads without its pop-up. */
const CIRCLE_HREF = '/#circle';

/** A destination still to come, as its card shows it. */
export type SoonCard = {
  slug: string;
  place: string;
  /** Its journey's name, once it has one. */
  title?: string;
  line: string;
  photo: { src: string; alt: string; pos?: string };
  /** Except on a phone, its photograph stands a step higher, clear of the place's name. */
  raised?: boolean;
  /**
   * The photograph's `sizes`: the page works it out from the file's shape,
   * as the card is upright and a landscape photograph is drawn wider than it
   * (kit/sizes.ts, coverSizes).
   */
  sizes: string;
};

/**
 * The places still to come on the Destinations page, under "The Next Chapter
 * of Discovery", as cards (the user's note of 10 December 2026: the open
 * destinations keep their scroll story, the ones to come become cards, with
 * movement). Each card is a photograph with "Coming soon" on it, the place's
 * name, its journey and line, and "Notify me", a small pop-up that asks for an
 * email alone (the client's list of 21 December 2026, B5); the whole card
 * answers the pointer.
 *
 * Moving (destinations.css draws every state): once the script has run and
 * found the cards below the fold they wait (`data-anim="wait"`), then pop up
 * from below one after another as they come up the screen, each card whole;
 * the dot beside "Coming soon" pulses. Nothing is hidden without the script, for a reader who asks
 * for less motion, or on a visit that lands on the cards.
 *
 * Each card keeps the place's anchor (/destinations#china, from the Private
 * Travel page), as its scroll story did.
 */
export function SoonCards({ places }: { places: SoonCard[] }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (list.getBoundingClientRect().top < window.innerHeight * 0.85) {
      list.dataset.anim = 'in';
      return;
    }
    list.dataset.anim = 'wait';
    // How much of the row must show hangs on its length and on the screen's
    // height, so it is worked out again when the device is turned or the
    // window changes size.
    let seen: IntersectionObserver | undefined;
    const watch = () => {
      seen?.disconnect();
      seen = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          list.dataset.anim = 'in';
          stop();
        },
        { threshold: shareInView(list, 0.15), rootMargin: '0px 0px -6% 0px' },
      );
      seen.observe(list);
    };
    const stop = () => {
      seen?.disconnect();
      window.removeEventListener('resize', watch);
    };
    watch();
    window.addEventListener('resize', watch);
    return stop;
  }, []);

  return (
    // data-no-settle: the cards rise on their own, so the site's slide-in
    // for a section's blocks leaves the row alone.
    <ul ref={ref} className="dz-soon" data-no-settle>
      {places.map((place, i) => (
        <li key={place.slug} id={place.slug} style={{ '--i': i } as CSSProperties}>
          <article
            className="dz-sc"
            data-raised={place.raised || undefined}
            aria-labelledby={`${place.slug}-soon`}
          >
            <span className="pic">
              <Image
                src={place.photo.src}
                alt={place.photo.alt}
                fill
                sizes={place.sizes}
                className="fill photo-grade"
                style={place.photo.pos ? { objectPosition: place.photo.pos } : undefined}
              />
            </span>
            <span className="shade" aria-hidden />
            <p className="chip">
              <i aria-hidden />
              Coming soon
            </p>
            <div className="body">
              <h3 id={`${place.slug}-soon`}>{place.place}</h3>
              {place.title && <p className="jt">{place.title}</p>}
              <p className="ln">{place.line}</p>
              <NotifyLink
                className="go"
                href={CIRCLE_HREF}
                label={`${NOTIFY_WORDS.destination} about ${place.place}`}
                notify={{ destination: place.place, topic: place.title }}
              >
                {NOTIFY_WORDS.destination} <span aria-hidden>→</span>
              </NotifyLink>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
