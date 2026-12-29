import Image from 'next/image';
import Link from 'next/link';
import { coverSizes, type FrameStep } from '@/components/experiences/kit/sizes';
import { NOTIFY_WORDS } from '@/components/request/bus';
import { NotifyLink } from '@/components/request/NotifyLink';
import { Arrow } from '@/components/ui/Button';
import type { HorizonJourney } from '@/lib/data/copy';
import { PRIVATE_TRAVEL_HREF } from '@/lib/links';
import { UpcomingCard } from './UpcomingCard';
import './upcoming-journeys.css';

/** The Circle's sign-up on the homepage: where "Notify me" leads without its pop-up. */
const CIRCLE_HREF = '/#circle';

/**
 * The photograph's frame at each screen (upcoming-journeys.css): beside the
 * words on a phone held sideways, a quarter of the row on a laptop, half a
 * tablet's, and three-quarters of the screen in an upright phone's row.
 */
const FRAME: FrameStep[] = [
  ['(max-width: 1099.98px) and (max-height: 500px) and (orientation: landscape)', '26vw', 3 / 5],
  ['(min-width: 1100px)', '22.4vw', 5 / 4],
  ['(min-width: 560px)', '46vw', 3 / 2],
  [null, '78vw', 1],
];

/** The last tile's frame on a laptop, where its row has two or three columns left for it. */
const WIDE_FRAME: Record<number, FrameStep> = {
  2: ['(min-width: 1100px)', '46vw', 2.6],
  3: ['(min-width: 1100px)', '70vw', 3.9],
};

/** The last tile's photograph, Marc's choice of 28 December 2026. */
const ASK_PHOTO = {
  src: '/images/journeys/jx-rio-christ-the-redeemer-sunrise.jpg',
  alt: 'Christ the Redeemer above Rio de Janeiro at sunrise, with Sugarloaf Mountain and Guanabara Bay beyond',
};

/**
 * The journeys in the making as a grid of cards, the same one under The
 * Collection on the Journeys page and on the Destinations page (the user's and
 * Marc's notes of 29 December 2026), so a visitor who has met one knows the
 * next at a glance.
 *
 * Each card (UpcomingCard) is the journey card (CollectionCard) at first
 * light: the same corners, type and place for its status, but a pale sky-blue
 * body with navy words where a live one is navy with white, and its photograph
 * under a pale-blue mist that clears as the card is pointed at or reached with
 * the keyboard. The place is the heading, with the journey's name under it
 * once it has one, its line, and "Notify me", the site's small pop-up; no
 * dates, prices or nights, as none are set.
 *
 * The last tile closes the grid: another destination, by private travel. It is
 * a card like the others, with a photograph since the user's note of 28
 * December 2026, but no "Upcoming" on it, and its button is solid: that
 * journey can be asked for today. It takes whatever the last row has left, so
 * the grid stays whole as places leave it for The Collection.
 */
export function UpcomingCards({
  places,
  anchors = false,
}: {
  places: HorizonJourney[];
  /** Whether each card carries its place's address on the page (/destinations#peru). */
  anchors?: boolean;
}) {
  const wide = WIDE_FRAME[4 - (places.length % 4)];
  const askFrame = wide ? FRAME.map((step) => (step[0] === wide[0] ? wide : step)) : FRAME;

  return (
    // `data-no-settle`: the cards rise one after another
    // (upcoming-journeys.css), so the site's slide-in for a section's blocks
    // leaves the row alone.
    <ul className="jup-cards" data-no-settle>
      {places.map((place) => (
        <li key={place.slug} id={anchors ? place.slug : undefined} className="jup-card">
          <UpcomingCard
            place={place.place}
            name={place.title}
            line={place.line}
            photo={place.photo}
            sizes={coverSizes(place.photo.src, FRAME)}
          >
            <NotifyLink
              className="jup-btn"
              href={CIRCLE_HREF}
              label={`${NOTIFY_WORDS.destination} about ${place.place}`}
              notify={{ destination: place.place, topic: place.title ?? place.place }}
            >
              {NOTIFY_WORDS.destination}
              <Arrow />
            </NotifyLink>
          </UpcomingCard>
        </li>
      ))}
      <li className="jup-card jup-ask">
        <div className="jup-pic">
          <Image
            src={ASK_PHOTO.src}
            alt={ASK_PHOTO.alt}
            fill
            sizes={coverSizes(ASK_PHOTO.src, askFrame)}
          />
        </div>
        <h3>Have another destination in&nbsp;mind?</h3>
        <p className="jup-line">
          Tell us where you would like to go, and we will design a Private Journey around you.
        </p>
        <p className="jup-go" data-fab-clear>
          <Link className="jup-btn solid" href={PRIVATE_TRAVEL_HREF}>
            Design Your Journey
            <Arrow />
          </Link>
        </p>
      </li>
    </ul>
  );
}
