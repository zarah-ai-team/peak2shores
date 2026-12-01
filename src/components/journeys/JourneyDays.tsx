import type { FlyerDay } from '@/lib/journeys';
import { DayFold } from './DayFold';
import { TravelIcon } from './TravelIcons';

/** A day's text as its paragraphs: Marc's blank lines part them. */
export const paragraphsOf = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

/**
 * A day as it is shown: Marc's day, and `opens`, the name of the hotel (as
 * the journey lists it under "Where you'll stay") whose pop-up the night's
 * line opens, where that hotel has one.
 */
export type DayView = FlyerDay & { opens?: string };

/**
 * A hotel's name in the button that opens its pop-up, with the arrow kept on
 * the line of the name's last word (`.nw`), so a long name never leaves the
 * arrow alone on a line of its own.
 */
export function HotelName({ name }: { name: string }) {
  const cut = name.lastIndexOf(' ') + 1;
  return (
    <>
      {name.slice(0, cut)}
      <span className="nw">
        {name.slice(cut)}
        <span className="sr-only">, more about the hotel</span>
        <span className="ar" aria-hidden>
          →
        </span>
      </span>
    </>
  );
}

/** What a day shows before "Read more": its paragraphs up to this many characters, at least one. */
const LEAD = 150;
/** A rest shorter than this shows whole: a button to open two lines would cost more than the lines. */
const REST = 120;

/** A day's paragraphs: those shown at first, and the rest under "Read more". */
export function splitDay(paras: string[]): [string[], string[]] {
  let k = 0;
  let length = 0;
  while (k < paras.length && (k === 0 || length < LEAD)) length += paras[k++].length;
  const rest = paras.slice(k);
  return rest.join('').length < REST ? [paras, []] : [paras.slice(0, k), rest];
}

/**
 * A run of days in Marc's words, after the A&K day block the owner sent (his
 * brief of 30 November 2026, `.jr-days` in itinerary.css): "Day N | title"
 * in the serif, the subtitle in its italic, the first lines of the day and
 * the rest under "Read more" (DayFold), then what the day includes, each on
 * its symbol: a bed and where the night is spent (opening the hotel's pop-up
 * under "Where you'll stay", where it has one: Stays listens for
 * `data-hotel`), a fork and knife and the meals. The same in a stay of the
 * itinerary (RouteLive, its days `h4` under the stay's `h3`) and in a
 * journey's own extension (JyAddOn, `level` 3 under its `h2`). Renders on the
 * server or in the browser alike; only the fold is the browser's.
 */
export function JourneyDays({
  days,
  className,
  level = 4,
}: {
  days: DayView[];
  className?: string;
  level?: 3 | 4;
}) {
  const Heading = level === 3 ? 'h3' : 'h4';
  return (
    <ol className={className ? `jr-days ${className}` : 'jr-days'}>
      {days.map((d) => {
        const [lead, rest] = splitDay(paragraphsOf(d.text));
        return (
          <li key={`${d.n}-${d.title}`}>
            <Heading className="dh">
              <span className="dn">Day {d.n}</span> <span className="bar" aria-hidden />{' '}
              <span className="dt">{d.title}</span>
            </Heading>
            {d.subtitle && <p className="ds">{d.subtitle}</p>}
            {lead.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {rest.length > 0 && <DayFold paras={rest} day={d.n} />}
            {(d.overnight || d.meals) && (
              <ul className="jr-inc">
                {d.overnight && (
                  <li>
                    <TravelIcon name="bed" />
                    <span className="sr-only">Overnight: </span>
                    {d.opens ? (
                      <button
                        type="button"
                        className="jr-hotel"
                        data-hotel={d.opens}
                        aria-haspopup="dialog"
                      >
                        <HotelName name={d.overnight} />
                      </button>
                    ) : (
                      <span>{d.overnight}</span>
                    )}
                  </li>
                )}
                {d.meals && (
                  <li>
                    <TravelIcon name="meals" />
                    <span className="sr-only">Meals included: </span>
                    <span>{d.meals}</span>
                  </li>
                )}
              </ul>
            )}
          </li>
        );
      })}
    </ol>
  );
}
