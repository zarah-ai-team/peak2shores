import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';
import { WayReveal } from '@/components/experiences/WayReveal';
import { Facts } from '@/components/ui/Facts';
import { Tied } from '@/components/ui/Tied';
import { availabilityText } from '@/lib/availability';
import { getJourneys } from '@/lib/content';
import { horizon, type HorizonJourney } from '@/lib/data/copy';
import { flipbook } from '@/lib/data/flipbook';
import type { WayLegacyPage, WayPhoto } from '@/lib/data/ways/types';
import { journeyAvailabilityOf, journeyPriceOf } from '@/lib/journeys';
import { getMedia } from '@/lib/media';
import { site, whatsappHref } from '@/lib/site';
import { WayMore } from './WayMore';

/** Words a visitor never sees on a card: a rate or a date still to be announced. */
const unset = (text?: string) => !text || /to be announced/i.test(text);

/**
 * A first-template page under its opening, as it was written on 23 Nov 2026:
 * the paragraph that opens it, then what Peaks2Shores offers in three parts,
 * each beside two or three photographs (the side alternating), the journeys
 * themselves on the small group page, the journeys in the making on a page
 * that has them, the other ways, and a call to begin.
 *
 * One thing differs from that template: the other ways are the kit's own
 * section (WayMore: the new label and headline, the homepage's cards), the
 * same on every way's page.
 */
export async function WayLegacy({ way }: { way: WayLegacyPage }) {
  const journeys = way.slug === 'small-group' ? await getJourneys() : [];
  /* The journeys of the catalog booking now this way (the safaris: The
     Rhythm of Southern Africa), in the way's order, before those to come. */
  const booking = way.booking ?? [];
  const bookingNow = booking.length
    ? (await getJourneys())
        .filter((journey) => booking.includes(journey.slug))
        .sort((a, b) => booking.indexOf(a.slug) - booking.indexOf(b.slug))
    : [];
  const soon = (way.soon?.journeys ?? [])
    .map((slug) => horizon.find((journey) => journey.slug === slug))
    .filter((journey): journey is HorizonJourney => Boolean(journey));

  return (
    <>
      {/* 02 — What it is. */}
      <WayReveal className="wy-lead" label={`${way.title}: in short`}>
        <p className="lab">What we offer</p>
        <p className="wy-lead-t">{way.lead}</p>
      </WayReveal>

      {/* 03 — The three parts: the first with its words between its
          photographs, the others beside them, the side alternating. */}
      {way.parts.map((part, i) => {
        const copy = (
          <div className="wy-copy">
            <p className="lab">{part.label}</p>
            <h2 id={`wy-part-${i + 1}`}>{part.title}</h2>
            <p className="wy-body">{part.body}</p>
            <ul className="wy-points">
              {part.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        );
        if (i === 0) {
          const [first, ...rest] = part.photos;
          return (
            <WayReveal key={part.title} className="wy-part wy-mid" labelledBy="wy-part-1">
              <div className="wy-side wy-left">{first && <Photo photo={first} lead />}</div>
              {copy}
              <div className={`wy-side wy-right wy-k${rest.length}`}>
                {rest.map((photo) => (
                  <Photo key={photo.src} photo={photo} lead={false} />
                ))}
              </div>
            </WayReveal>
          );
        }
        return (
          <WayReveal
            key={part.title}
            className={`wy-part ${i % 2 ? 'wy-flip' : ''}`}
            labelledBy={`wy-part-${i + 1}`}
          >
            {copy}
            <div className={`wy-photos wy-n${part.photos.length}`}>
              {part.photos.map((photo, j) => (
                <Photo key={photo.src} photo={photo} lead={j === 0} />
              ))}
            </div>
          </WayReveal>
        );
      })}

      {/* 04 — The journeys themselves (small group only). */}
      {journeys.length > 0 && (
        <WayReveal className="wy-journeys" labelledBy="wy-journeys-title">
          <div className="xp-head">
            <div>
              <p className="lab">The journeys</p>
              <h2 id="wy-journeys-title">Travel with us this season.</h2>
            </div>
            <Link className="tlink" href="/journeys">
              All journeys →
            </Link>
          </div>
          <ul className="wy-jlist">
            {journeys.map((journey) => {
              const photo = getMedia(journey.cardMedia ?? journey.listMedia);
              // The departure, and the price once Marc has set one, written
              // as everywhere ("USD 12,400 per person"). Without a price
              // nothing is printed in its place (the client's review of 9
              // Dec 2026).
              const facts = [journey.departureWindow, journeyPriceOf(journey)].filter(
                (fact) => !unset(fact),
              );
              return (
                <li key={journey.slug}>
                  <Link href={`/journeys/${journey.slug}`} className="wy-jcard">
                    <span className="pic">
                      {photo.src && (
                        <Image
                          src={photo.src}
                          alt=""
                          fill
                          sizes="(min-width: 1100px) 26rem, (min-width: 641px) 50vw, 100vw"
                          className="fill photo-grade"
                        />
                      )}
                    </span>
                    <span className="k">
                      {journey.days} days · {journey.region}
                    </span>
                    <span className="t">
                      <Tied>{journey.title}</Tied>
                    </span>
                    {facts.length > 0 && (
                      <span className="f">
                        <Facts facts={facts} />
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </WayReveal>
      )}

      {/* 04b — The journeys of this way (the safaris): first those booking
          now, each leading to its page (The Rhythm of Southern Africa), then
          those in the making, as coming soon with the Journey Book's
          photographs (Kenya & Tanzania): no page yet, so no link, and The
          Circle hears first. */}
      {way.soon && soon.length + bookingNow.length > 0 && (
        <WayReveal className="wy-journeys wy-soon" labelledBy="wy-soon-title">
          <div className="xp-head">
            <div>
              <p className="lab">{way.soon.label}</p>
              <h2 id="wy-soon-title">{way.soon.title}</h2>
            </div>
            <Link className="tlink" href="/#circle">
              Hear first in The Circle →
            </Link>
          </div>
          <ul className="wy-jlist wy-jlist-soon">
            {/* Booking now: the journey's own card photograph, and a link
                straight to its page (Marc's email of 28 Nov 2026). Its line is
                its one tagline, read where the cards read it (Marc's ruling of
                7 December 2026), not the headline of its overview. */}
            {bookingNow.map((journey) => {
              const photo = getMedia(journey.cardMedia ?? journey.listMedia);
              const tagline = flipbook[journey.slug]?.tagline ?? journey.lead;
              const facts = [tagline, journey.departureWindow, journeyPriceOf(journey)].filter(
                (fact) => !unset(fact),
              );
              return (
                <li key={journey.slug}>
                  <Link href={`/journeys/${journey.slug}`} className="wy-jcard">
                    <span className="pic">
                      {photo.src && (
                        <Image
                          src={photo.src}
                          alt=""
                          fill
                          sizes="(min-width: 1100px) 40rem, (min-width: 641px) 50vw, 100vw"
                          className="fill photo-grade"
                        />
                      )}
                    </span>
                    {/* Its status in Marc's own words, the best of its
                        departures: "Booking Now", "Guaranteed", "Sold Out", or
                        "Guaranteed | Limited Availability" when only a few
                        places remain (the client's list of 21 December 2026). */}
                    <span className="k">
                      {availabilityText(journeyAvailabilityOf(journey))} · {journey.days} days
                    </span>
                    <span className="t">
                      <Tied>{journey.title}</Tied>
                    </span>
                    {facts.length > 0 && (
                      <span className="f">
                        <Facts facts={facts} />
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
            {soon.map((journey) => (
              <li key={journey.slug}>
                <article
                  className="wy-jcard wy-jcard-soon"
                  aria-labelledby={`soon-${journey.slug}`}
                >
                  <span className="pic">
                    <Image
                      src={journey.photo.src}
                      alt={journey.photo.alt}
                      fill
                      sizes="(min-width: 1100px) 40rem, (min-width: 641px) 50vw, 100vw"
                      className="fill photo-grade"
                      style={journey.photo.pos ? { objectPosition: journey.photo.pos } : undefined}
                    />
                  </span>
                  <span className="k">Coming soon · {journey.place}</span>
                  <h3 id={`soon-${journey.slug}`} className="t">
                    {journey.title ?? journey.place}
                  </h3>
                  <span className="f">{journey.line}</span>
                </article>
              </li>
            ))}
          </ul>
        </WayReveal>
      )}

      {/* 05 — The other ways, arriving quietly (way.css). */}
      <WayMore current={way.title} />

      {/* 06 — The one way on. */}
      <WayReveal className="xp-ask" labelledBy="ask-title">
        <div>
          <p className="lab">Speak to a travel designer</p>
          <h2 id="ask-title">Every journey begins with a conversation.</h2>
        </div>
        <div>
          <p>
            <Reach /> Tell us how you love to travel, and we will shape the rest around you.
          </p>
          {/* `data-fab-clear`: the floating "Connect with our team" steps
              aside rather than sit over these at the foot of the screen. */}
          <div className="wy-ctas" data-fab-clear>
            <Link className="btn btn-ink" href={way.cta.href}>
              {way.cta.label}
            </Link>
            <Link className="tlink" href="/plan#contact">
              Connect with our team →
            </Link>
          </div>
        </div>
      </WayReveal>
    </>
  );
}

/**
 * The ways to reach us that exist, as one sentence: "Call us on +1 (786)
 * 722-6632 or write to welcome@peaks2shores.com." WhatsApp and a time to book
 * join it once site.ts has a number and a scheduling link; until then the
 * page does not offer them (Ishika's notes of 24 Nov 2026).
 */
function Reach() {
  const wa = whatsappHref();
  const ways = [
    site.phone && site.phoneHref
      ? { lead: 'call us on', text: site.phone, href: `tel:${site.phoneHref}`, away: false }
      : null,
    wa ? { lead: 'message us on', text: 'WhatsApp', href: wa, away: true } : null,
    site.bookingUrl
      ? { lead: 'book', text: 'a time that suits you', href: site.bookingUrl, away: true }
      : null,
    { lead: 'write to', text: site.email, href: `mailto:${site.email}`, away: false },
  ].filter((way) => way !== null);
  const last = ways.length - 1;
  return ways.map((way, i) => (
    <Fragment key={way.href}>
      {i === 0 ? way.lead.charAt(0).toUpperCase() + way.lead.slice(1) : way.lead}{' '}
      <a href={way.href} {...(way.away ? { target: '_blank', rel: 'noopener' } : {})}>
        {way.text}
      </a>
      {i === last ? '.' : i === last - 1 ? ' or ' : ', '}
    </Fragment>
  ));
}

/**
 * One photograph of a part: the first the larger, the others smaller beside
 * or below it. One marked `whole` is shown entire, over a blurred fill of
 * itself, rather than cropped to the frame.
 */
function Photo({ photo, lead }: { photo: WayPhoto; lead: boolean }) {
  const sizes = lead ? '(min-width: 1100px) 50rem, 100vw' : '(min-width: 1100px) 32rem, 100vw';
  return (
    <figure className={`wy-ph ${lead ? 'wy-ph-lead' : ''} ${photo.whole ? 'wy-whole' : ''}`}>
      {photo.whole && (
        <Image src={photo.src} alt="" aria-hidden fill sizes="24rem" className="fill wy-blur" />
      )}
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        className="fill photo-grade"
        style={photo.pos ? { objectPosition: photo.pos } : undefined}
      />
    </figure>
  );
}
