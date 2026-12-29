import Image from 'next/image';
import type { ReactNode } from 'react';
import './upcoming-journeys.css';

/**
 * What a journey in the making shows on its card, the same on every page that
 * lists one (UpcomingCards on the Journeys and Destinations pages, WayJourneys
 * on the experience pages): the photograph under its pale-blue mist;
 * "Upcoming", where a live card has "Booking Now", with a ring still empty for
 * that one's dot; the place, the journey's name once it has one, its line and
 * one button. The card itself, `.jup-card`, is the list item or the article
 * around it.
 */
export function UpcomingCard({
  id,
  place,
  name,
  line,
  photo,
  sizes,
  children,
}: {
  /** The heading's id, where the card is named by it. */
  id?: string;
  place: string;
  /** The journey's name, once it has one. */
  name?: string;
  line?: string;
  photo?: { src: string; alt: string; pos?: string };
  /** The photograph's `sizes`, by its frame on the page. */
  sizes: string;
  /** Its button (`.jup-btn`), whose cover makes the whole card answer. */
  children: ReactNode;
}) {
  return (
    <>
      <div className="jup-pic">
        {photo && (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            style={photo.pos ? { objectPosition: photo.pos } : undefined}
          />
        )}
      </div>
      <p className="jup-chip">
        <i aria-hidden />
        Upcoming
      </p>
      <h3 id={id}>{place}</h3>
      {name && <p className="jup-name">{name}</p>}
      {line && <p className="jup-line">{line}</p>}
      {/* `data-fab-clear`: the floating "Connect with our team" steps aside
          rather than cover the button. */}
      <p className="jup-go" data-fab-clear>
        {children}
      </p>
    </>
  );
}
