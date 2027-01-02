import Link from 'next/link';
import { AvailabilityTag } from '@/components/ui/AvailabilityTag';
import { StatusTag } from '@/components/ui/StatusTag';
import {
  availability,
  departureAvailability,
  isUpcoming,
  limitedAvailability,
  OTHER_JOURNEYS_HREF,
  STATUSES,
} from '@/lib/availability';
import type { Journey } from '@/lib/content';
import {
  BOOKING_PAYMENT,
  DATES_ON_INQUIRY,
  INFORMATION_HEADINGS,
  INFORMATION_INTRO,
  isGrouped,
  pricingDetails,
  RATES_INTRO,
  ratesOf,
  scheduledDepartures,
  type JourneyRates,
  type RateDeparture,
  type RateItem,
} from '@/lib/data/journeyRates';
import { LEGAL } from '@/lib/data/legal';
import { priceOrRequest, priceRequestNote, usd } from '@/lib/journeyPrice';
import { journeyAvailabilityOf } from '@/lib/journeys';
import { PRIVATE_TRAVEL_HREF } from '@/lib/links';
import { OpenJourneyForm } from './forms/JourneyForms';
import { JourneyRatesTable, type RateRow } from './JourneyRatesTable';
import { RateIcon, type RateIconName } from './RateIcon';
import './card-tones.css';
import './journey-editorial.css';
import './journey-rates.css';
import './jy-rates.css';

/* Dates & prices and the additional information on a journey’s page, and the
   departures as its booking forms offer them (see JourneyEditorial.tsx for the
   page as a whole). */

/* -- Departures ----------------------------------------------------------------- */

/* A date with its month in full, as Marc writes his dates ("October 16,
   2027", not "Oct 16, 2027": his review of 9 December 2026), and its weekday
   ("Saturday"); the month and day alone ("June 19") and the day alone ("23")
   for a range. In the table the month and day are held together, so a date
   too long for its cell ("September 22, 2027" on the narrowest phone) breaks
   only before its year (jy-rates.css). A 'YYYY-MM-DD' date is read as a
   calendar day in UTC, so it is the same day wherever the page is built. */
const monthDay = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});
const longDate = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});
const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'UTC' });
const calendarDay = (iso: string) => new Date(`${iso}T00:00:00Z`);
const dayOf = (iso: string) => ({
  date: longDate.format(calendarDay(iso)).replace(' ', '\u00a0'),
  day: weekday.format(calendarDay(iso)),
});

/** A note's range of dates ("May 22 – 29, 2027") keeps to one line. */
const datesWhole = (note: string) =>
  note.replace(/\p{L}+ \d{1,2} – (?:\p{L}+ )?\d{1,2}(?:, \d{4})?/gu, (range) =>
    range.replaceAll(' ', '\u00a0'),
  );

/** A departure's dates as the journey's hero writes them: "October 16 – 23,
    2027", "May 27 – June 7, 2027", or "December 28, 2027 – January 8, 2028"
    across the turn of a year. */
function datesOf(d: { start: string; end: string }) {
  const [a, b] = [calendarDay(d.start), calendarDay(d.end)];
  const [ya, yb] = [a.getUTCFullYear(), b.getUTCFullYear()];
  if (ya !== yb) return `${longDate.format(a)} – ${longDate.format(b)}`;
  const end = a.getUTCMonth() === b.getUTCMonth() ? String(b.getUTCDate()) : monthDay.format(b);
  return `${monthDay.format(a)} – ${end}, ${yb}`;
}

/**
 * The departures as the booking forms offer them: the dates, and the dates'
 * ISO interval. The same departures as the table's rows, still to come and in
 * date order (scheduledDepartures); none while a journey has no published
 * date.
 */
export function departureOptions(j: Journey): { value: string; label: string }[] {
  return scheduledDepartures(j.slug, j.departures).map((d) => ({
    value: `${d.start}/${d.end}`,
    label: datesOf(d),
  }));
}

/* -- Dates & prices ------------------------------------------------------------- */

/**
 * A journey's Dates & Prices: its own (journeyData/<slug>/rates.ts), or, for
 * a journey that has none, the departures of its record with nothing else of
 * its own, so that it shows the same sections with the shared texts.
 */
function ratesFor(journey: Journey): JourneyRates {
  return (
    ratesOf(journey.slug) ?? {
      currency: 'USD',
      departures: (journey.departures ?? []).map((d): RateDeparture => ({
        start: d.start,
        end: d.end,
        price: d.price,
        confirmed: d.confirmed,
      })),
      included: [],
      excluded: [],
    }
  );
}

/** A journey's departures still to come, in date order: the table's rows. */
const upcoming = (rates: JourneyRates) =>
  rates.departures.filter((d) => isUpcoming(d)).sort((a, b) => a.start.localeCompare(b.start));

/**
 * The departures the table lists, for the journey page's structured data:
 * each with its dates, in words too ("October 16 – 23, 2027"), its price per
 * person where Marc has set one, and its status (with Limited Availability).
 */
export function departureRuns(j: Journey) {
  return upcoming(ratesFor(j)).map((d) => ({
    start: d.start,
    end: d.end,
    dates: datesOf(d),
    price: d.price,
    ...departureAvailability(d),
  }));
}

/* The table's rows: each departure still to come, in date order, with its
   price in words ("USD 14,950", or "On request" until Marc supplies it)
   and its status from its confirmed guests (with Limited Availability).
   Under "On request" a line says what follows a request; a departure that is
   sold out has nothing left to request, so it has no such line. */
function rateRows(rates: JourneyRates): RateRow[] {
  return upcoming(rates).map((d) => {
    const state = departureAvailability(d);
    return {
      id: `${d.start}/${d.end}`,
      dates: datesOf(d),
      starts: { ...dayOf(d.start), place: rates.begins },
      ends: { ...dayOf(d.end), place: rates.ends },
      year: d.start.slice(0, 4),
      price: priceOrRequest(d.price),
      priceNote: state.status === 'sold-out' ? undefined : priceRequestNote(d.price),
      withExtension: d.withExtension ? usd(d.withExtension) : undefined,
      ...state,
      notes: (d.notes ?? []).map(datesWhole),
    };
  });
}

/**
 * What the three statuses mean, under the table, in Marc's words (his review
 * of 9 December 2026), with a way on to the full explanation on the Journeys
 * page; and, once a date in the table shows it, Limited Availability (the
 * client's list of 21 December 2026), so the legend explains only what the
 * page shows beyond the three. A journey with no published date keeps the
 * way on alone, under its inquiry line (`statuses={false}`), as every
 * journey page has it.
 */
function StatusKey({
  statuses = true,
  limited = false,
}: {
  statuses?: boolean;
  limited?: boolean;
}) {
  return (
    <div className="dp-key">
      {statuses && (
        <ul aria-label="What the availability means">
          {STATUSES.map((s) => (
            <li key={s}>
              <AvailabilityTag status={s} />
              <span>{availability[s].meaning}</span>
            </li>
          ))}
          {limited && (
            /* Under Guaranteed while the three stand side by side (from
               701px, journey-rates.css), as it belongs to Guaranteed. */
            <li className="min-[701px]:col-start-2">
              <AvailabilityTag status="guaranteed" limited />
              <span>{limitedAvailability.wording}</span>
            </li>
          )}
        </ul>
      )}
      <Link className="tlink" href="/journeys#availability">
        Understanding journey availability
      </Link>
    </div>
  );
}

/**
 * A group of "What’s Included" with more lines than this is a long one: it
 * may run on from one column into the next, where a shorter group always
 * stays whole.
 */
const LONG_GROUP = 6;

/** A card's lines, each with its icon, and its short heading where it has one (Booking & Payment). */
function Lines({ items }: { items: readonly RateItem[] }) {
  return (
    <ul>
      {items.map((it) => (
        <li key={it.text}>
          <RateIcon name={it.icon} className="dpi-i" />
          {it.title ? (
            <div>
              <h4 className="dpi-t">{it.title}</h4>
              <p>{it.text}</p>
            </div>
          ) : (
            <span>{it.text}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

/*
 * Dates & Prices and Additional information (after A&K's; Ishika's notes of
 * 9 November 2026, item 21; Marc's review of 9 December 2026). Two sections.
 *
 * The first holds the departures as a ruled table, one structure however
 * many there are, under a sentence on the group (the journey's own, else the
 * shared one) and over the legend of the three statuses. A journey whose
 * date Marc has not published shows, in place of the table, its year and one
 * line inviting an inquiry, with the page's inquiry button; a journey that
 * has run says so and leads on.
 *
 * The second sets out, in four cards on the light blue, what is included
 * (in groups under sub-headings where the data has them), what is not, the
 * pricing and journey details (the price basis and single occupancy among
 * them, without a column or a figure for the latter: Marc's ruling of 7
 * December 2026), and booking and payment, in three entries under short
 * headings. The last two are the shared texts (journeyRateTypes.ts), the
 * same on every journey, around the journey's own lines; the last card leads
 * to the booking terms. A topic of the journey's own (`topic`: Italy
 * Uncovered's Ferrari eligibility) is a card more.
 */
export function JyDates({ journey }: { journey: Journey }) {
  const rates = ratesFor(journey);
  const x = journey.flyer?.extension;
  // A journey that has run offers no departure, whatever rows remain.
  const past = journey.status === 'past';
  const rows = past ? [] : rateRows(rates);
  /* The extension's short name: "Swiss Elegance", "Italy Uncovered". Its
     price is in a departure's details once any departure has one. */
  const xName = x?.title.split(/[,:]/)[0];
  const withX = xName && rows.some((r) => r.withExtension) ? xName : undefined;
  /* Without a date: the year, where the record gives one ("2027"), and the
     status's call to action on the page's inquiry form. */
  const year = /^\d{4}$/.test(journey.departure) ? journey.departure : undefined;
  const words = availability[journeyAvailabilityOf(journey).status];

  const cards: {
    id: string;
    look: 'dpi-out' | 'dpi-note' | 'dpi-in dpi-topic';
    title: string;
    icon: RateIconName;
    items: readonly RateItem[];
  }[] = [
    {
      id: 'excluded',
      look: 'dpi-out',
      title: INFORMATION_HEADINGS.excluded,
      icon: 'cross',
      items: rates.excluded,
    },
    {
      id: 'details',
      look: 'dpi-note',
      title: INFORMATION_HEADINGS.details,
      icon: 'tag',
      items: pricingDetails(rates),
    },
    // After the details it belongs to; on a laptop across the foot of the cards (jy-rates.css).
    ...(rates.topic ? [{ id: 'topic', look: 'dpi-in dpi-topic' as const, ...rates.topic }] : []),
    {
      id: 'booking',
      look: 'dpi-note',
      title: INFORMATION_HEADINGS.booking,
      icon: 'card',
      items: BOOKING_PAYMENT,
    },
  ];

  return (
    <>
      <section className="jy dp" id="dates" aria-labelledby="jy-dp-h">
        <header className="dp-h">
          <div>
            <p className="lab">Dates &amp; prices</p>
            <h2 id="jy-dp-h">Dates and prices</h2>
          </div>
          <p className="dp-lede">{rates.intro ?? RATES_INTRO}</p>
        </header>
        {rows.length > 0 ? (
          <>
            <JourneyRatesTable rows={rows} extensionLabel={withX && `With ${withX}`} />
            <StatusKey limited={rows.some((r) => r.limited)} />
          </>
        ) : past ? (
          <div className="dp-done">
            <StatusTag status="past" />
            <p className="dp-foot">This journey has departed.</p>
            <p className="dp-foot">
              <Link className="tlink" href={OTHER_JOURNEYS_HREF}>
                {availability['sold-out'].cta} →
              </Link>{' '}
              <Link className="tlink" href={PRIVATE_TRAVEL_HREF}>
                {availability['sold-out'].altCta} →
              </Link>
            </p>
          </div>
        ) : (
          <>
            <div className="dp-ask">
              {year && (
                <p className="dp-ask-y">
                  <span className="lab">Departure</span>
                  <b>{year}</b>
                </p>
              )}
              <p className="dp-ask-t">{rates.onInquiry ?? DATES_ON_INQUIRY}</p>
              <OpenJourneyForm kind="enquiry" className="btn btn-ink" fabClear>
                {words.cta}
              </OpenJourneyForm>
            </div>
            <StatusKey statuses={false} />
          </>
        )}
        <p className="dp-foot">
          International flights are not included.
          {withX && ` The price with ${withX} is in each departure’s details.`}
        </p>
      </section>

      <section className="jy dpi" id="information" aria-labelledby="jy-dpi-h">
        <header className="dp-h">
          <div>
            <p className="lab">Before you book</p>
            <h2 id="jy-dpi-h">Additional information</h2>
          </div>
          <p className="dp-lede">{INFORMATION_INTRO}</p>
        </header>
        <div className="dpi-g">
          {rates.included.length > 0 && (
            <article className="dpi-c dpi-in" aria-labelledby="jy-dpi-included">
              <h3 id="jy-dpi-included">
                <span className="dpi-hi">
                  <RateIcon name="check" />
                </span>
                {INFORMATION_HEADINGS.included}
              </h3>
              {isGrouped(rates.included) ? (
                <div className="dpi-gr">
                  {rates.included.map((g) => (
                    /* A long group may run on into the next column (jy-rates.css).
                       A div, not a section: what stands in a section arrives as it is
                       scrolled to (globals.css), and the browser places a list broken
                       over columns as if they stood one below the other, so the later
                       columns would wait, blank, while the first is read. */
                    <div
                      key={g.title}
                      className={g.items.length > LONG_GROUP ? 'dpi-long' : undefined}
                    >
                      <h4>{g.title}</h4>
                      <Lines items={g.items} />
                    </div>
                  ))}
                </div>
              ) : (
                <Lines items={rates.included} />
              )}
            </article>
          )}
          {cards
            .filter((c) => c.items.length > 0)
            .map((c) => (
              <article key={c.id} className={`dpi-c ${c.look}`} aria-labelledby={`jy-dpi-${c.id}`}>
                <h3 id={`jy-dpi-${c.id}`}>
                  <span className="dpi-hi">
                    <RateIcon name={c.icon} />
                  </span>
                  {c.title}
                </h3>
                <Lines items={c.items} />
                {c.id === 'booking' && (
                  // `data-fab-clear`: "Connect with our team" steps aside for it.
                  <Link className="tlink" href={LEGAL.bookingTerms.href} data-fab-clear>
                    {/* A no-break space: the arrow never stands alone on a line. */}
                    Read the Booking Terms{'\u00a0'}→
                  </Link>
                )}
              </article>
            ))}
        </div>
      </section>
    </>
  );
}
