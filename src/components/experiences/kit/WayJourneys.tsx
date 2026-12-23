import Link from 'next/link';
import { getJourneys } from '@/lib/content';
import { horizon } from '@/lib/data/copy';
import { SIGNATURE_JOURNEYS } from '@/lib/data/ways/shared';
import type { WayJourneysSection, WayLink, WayPhoto } from '@/lib/data/ways/types';
import { toCollectionCard } from '@/lib/journeyCards';
import { WayHead, WayPicture, WaySectionFrame, headingId, turn } from './parts';
import type { FrameStep } from './sizes';

/**
 * The photograph's frame on screen (kit.css), by the number of cards: one
 * across seven twelfths of the page, 3:2; two side by side, 16:9; three,
 * 4:3 (two to a row from 719px down); on a phone one under another, 4:3.
 */
const FRAMES: Record<1 | 2 | 3, FrameStep[]> = {
  1: [
    ['(min-width: 1100px)', '730px', 3 / 2],
    ['(min-width: 641px)', '53vw', 3 / 2],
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

/** One card of the section, whichever list it came from. */
type JourneyCard = {
  key: string;
  /** The small caps line: "Booking Now · 12 days · July 2027", "Coming Soon · Kenya & Tanzania". */
  kicker: string;
  title: string;
  line?: string;
  photo?: WayPhoto;
  go: WayLink;
  /**
   * A journey in the making: what its "Register Your Interest" asks the
   * request pop-up about (the client's list of 21 December 2026, B1).
   */
  interest?: { topic: string; destination?: string };
};

/** Words a visitor never sees on a card: a rate or a date still to be announced. */
const unset = (text: string) => /to be announced/i.test(text);

/**
 * "Our Signature Journeys" on the dark ground: the journeys of the catalog
 * that travel this way, each from the catalog's own data (title, tagline,
 * photograph, length, departure, booking status: never typed again here) and
 * leading to its page with "Explore the Journey"; then those in the making,
 * tagged "Coming Soon", each with "Register Your Interest". A journey in the
 * making that has since joined the catalog is shown from the catalog. Under
 * the cards, a closing line and the one button to all the journeys.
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
    // Limited Availability", "Sold Out"), then the length and the departure
    // once it is set.
    const facts = [card.status.split(' · ')[0], ...card.facts].filter((f) => f && !unset(f));
    return {
      key: journey.slug,
      kicker: facts.join(' · '),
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
    const place = entry.place ?? known?.place;
    add({
      key: `soon-${entry.slug}`,
      kicker: [entry.tag ?? SIGNATURE_JOURNEYS.soonTag, place].filter(Boolean).join(' · '),
      title,
      line: entry.line ?? known?.line,
      photo: entry.photo ?? known?.photo,
      go: entry.button ?? SIGNATURE_JOURNEYS.soonButton,
      interest: { topic: title, destination: place },
    });
  }

  const button = section.button ?? SIGNATURE_JOURNEYS.button;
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
              {/* `data-request-*`: a journey in the making opens the
                  request pop-up as "Register your interest" in it
                  (components/request/RequestHost). */}
              <article
                className="wk-jcard"
                aria-labelledby={`${id}-${card.key}`}
                data-request-interest={card.interest ? '' : undefined}
                data-request-topic={card.interest?.topic}
                data-request-destination={card.interest?.destination}
              >
                {card.photo && (
                  <WayPicture
                    photo={card.photo}
                    frame={FRAMES[Math.min(cards.length, 3) as 1 | 2 | 3]}
                  />
                )}
                <div className="wk-jtxt">
                  <p className="k">{card.kicker}</p>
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
