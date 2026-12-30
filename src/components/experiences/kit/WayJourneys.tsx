import Link from 'next/link';
import { UpcomingCard } from '@/components/journeys/UpcomingCard';
import { Arrow } from '@/components/ui/Button';
import { Facts } from '@/components/ui/Facts';
import { getJourneys } from '@/lib/content';
import { horizon } from '@/lib/data/copy';
import { SIGNATURE_JOURNEYS } from '@/lib/data/ways/shared';
import type { WayJourneysSection, WayLink, WayPhoto } from '@/lib/data/ways/types';
import { toCollectionCard } from '@/lib/journeyCards';
import { WayHead, WayPicture, WaySectionFrame, headingId, turn } from './parts';
import { coverSizes, type FrameStep } from './sizes';

/**
 * The photograph's frame on screen (kit.css), by the number of cards: one
 * across seven twelfths of the page, 3:2, on a tablet as tall as its words,
 * about square; two side by side, 16:9; three, 4:3 (two to a row from 719px
 * down); on a phone one under another, 4:3.
 */
const FRAMES: Record<1 | 2 | 3, FrameStep[]> = {
  1: [
    ['(min-width: 1100px)', '730px', 3 / 2],
    ['(min-width: 641px)', '53vw', 1],
    [null, '100vw', 4 / 3],
  ],
  2: [
    ['(min-width: 1100px)', '640px', 16 / 9],
    ['(min-width: 641px)', '50vw', 16 / 9],
    [null, '100vw', 4 / 3],
  ],
  3: [
    ['(min-width: 1100px)', '430px', 4 / 3],
    ['(min-width: 720px)', '33vw', 4 / 3],
    ['(min-width: 641px)', '50vw', 4 / 3],
    [null, '100vw', 4 / 3],
  ],
};

/** What the section's cards share, whichever list they came from. */
type CardBase = {
  key: string;
  title: string;
  line?: string;
  photo?: WayPhoto;
  go: WayLink;
};
/**
 * A journey of the catalog, with the facts of its small caps line: "Booking
 * Now · 12 days · July 2027", and its price after them where it has one.
 */
type LiveCard = CardBase & { soon?: false; facts: string[] };
/** A journey in the making, with the place it goes to. */
type SoonCard = CardBase & { soon: true; place?: string };
type JourneyCard = LiveCard | SoonCard;

/** Words a visitor never sees on a card: a rate or a date still to be announced. */
const unset = (text: string) => /to be announced/i.test(text);

/**
 * "Our Signature Journeys" on the dark ground: the journeys of the catalog
 * that travel this way, each from the catalog's own data (title, tagline,
 * photograph, length, departure, booking status: never typed again here) and
 * leading to its page with "Explore the Journey"; then those in the making, on
 * the pale card they have on the Journeys and Destinations pages (UpcomingCard;
 * the user's note of 29 December 2026: one look for every journey still to
 * come), each with "Register Your Interest". A journey in the making that has
 * since joined the catalog is shown from the catalog. Under the cards, a
 * closing line and the one button to all the journeys.
 *
 * One card runs across the page; two or three stand side by side.
 */
export async function WayJourneys({ section, n }: { section: WayJourneysSection; n: number }) {
  const id = headingId(n);
  const catalog = await getJourneys();
  const published = (slug: string): JourneyCard | null => {
    const journey = catalog.find((j) => j.slug === slug);
    if (!journey) return null;
    const card = toCollectionCard(journey);
    // The status in its own words ("Booking Now", "Guaranteed", "Guaranteed |
    // Limited Availability", "Sold Out"), then the length, and the departure
    // and the price once they are set.
    const facts = [card.status.split(' · ')[0], ...card.facts, card.price ?? ''].filter(
      (f) => f && !unset(f),
    );
    return {
      key: journey.slug,
      facts,
      title: card.title,
      line: card.tagline,
      photo: card.imgs[0],
      go: { label: SIGNATURE_JOURNEYS.explore, href: `/journeys/${journey.slug}` },
    };
  };

  const cards: JourneyCard[] = [];
  const add = (card: JourneyCard | null) => {
    if (card && !cards.some((c) => c.key === card.key)) cards.push(card);
  };
  for (const slug of section.journeys ?? []) add(published(slug));
  for (const entry of section.soon ?? []) {
    const known = horizon.find((h) => h.slug === entry.slug);
    const page = entry.journey ?? known?.journey;
    const live = page ? published(page) : null;
    if (live) {
      add(live);
      continue;
    }
    const title = entry.title ?? known?.title;
    if (!title) continue;
    add({
      soon: true,
      key: `soon-${entry.slug}`,
      place: entry.place ?? known?.place,
      title,
      line: entry.line ?? known?.line,
      photo: entry.photo ?? known?.photo,
      go: entry.button ?? SIGNATURE_JOURNEYS.soonButton,
    });
  }

  const button = section.button ?? SIGNATURE_JOURNEYS.button;
  const frame = FRAMES[Math.min(Math.max(cards.length, 1), 3) as 1 | 2 | 3];
  return (
    <WaySectionFrame kind="journeys" tone="navy" id={section.id} labelledBy={id}>
      <WayHead
        id={id}
        label={section.label ?? SIGNATURE_JOURNEYS.label}
        title={section.title}
        body={section.body}
      />
      {cards.length > 0 && (
        <ul className={`wk-jlist wk-j${Math.min(cards.length, 3)}`}>
          {cards.map((card, i) => (
            <li key={card.key} className="wk-r" style={turn(i + 2)}>
              {card.soon ? (
                // `data-request-*`: its button opens the request pop-up as
                // "Register your interest" in it (components/request/
                // RequestHost; the client's list of 21 December 2026, B1).
                // `data-tone`: a pale card on the section's dark ground.
                <article
                  className="jup-card jup-one"
                  aria-labelledby={`${id}-${card.key}`}
                  data-tone="light"
                  data-request-interest=""
                  data-request-topic={card.title}
                  data-request-destination={card.place}
                >
                  <UpcomingCard
                    id={`${id}-${card.key}`}
                    place={card.place ?? card.title}
                    name={card.place ? card.title : undefined}
                    line={card.line}
                    photo={card.photo}
                    sizes={card.photo ? coverSizes(card.photo.src, frame) : '100vw'}
                  >
                    <Link className="jup-btn" href={card.go.href}>
                      {card.go.label}
                      <Arrow />
                    </Link>
                  </UpcomingCard>
                </article>
              ) : (
                <article className="wk-jcard" aria-labelledby={`${id}-${card.key}`}>
                  {card.photo && <WayPicture photo={card.photo} frame={frame} />}
                  <div className="wk-jtxt">
                    <p className="k">
                      <Facts facts={card.facts} />
                    </p>
                    <h3 id={`${id}-${card.key}`}>{card.title}</h3>
                    {card.line && <p className="f">{card.line}</p>}
                    {/* The whole card leads where its link does (kit.css).
                        `data-fab-clear`: "Connect with our team" steps aside
                        for the link, as for the Collection card's button. */}
                    <p className="wk-jgo" data-fab-clear>
                      <Link className="tlink light" href={card.go.href}>
                        {card.go.label}
                      </Link>
                    </p>
                  </div>
                </article>
              )}
            </li>
          ))}
        </ul>
      )}
      <div className="wk-foot">
        {section.closing && <p className="wk-closing wk-r">{section.closing}</p>}
        <p className="wk-go wk-r" data-fab-clear>
          <Link className="btn btn-light" href={button.href}>
            {button.label}
          </Link>
        </p>
      </div>
    </WaySectionFrame>
  );
}
