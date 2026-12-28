import type { FlyerDay } from '@/lib/journeys';
import { DayFold } from './DayFold';
import { RateIcon } from './RateIcon';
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
 * arrow alone on a line of its own; nor does it break at a hyphen
 * ("Ritz-Carlton"), by a word joiner after it.
 */
export function HotelName({ name }: { name: string }) {
  const cut = name.lastIndexOf(' ') + 1;
  return (
    <>
      {name.slice(0, cut).replace(/-/g, '-\u2060')}
      <span className="nw">
        {name.slice(cut)}
        <span className="sr-only">, discover your stay</span>
        <span className="ar" aria-hidden>
          →
        </span>
      </span>
    </>
  );
}

/** A day's highlight's mark: the fine line star of the overview's Journey Highlights (JyIntro). */
function Star() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false">
      <path d="M12 3.5l2.5 5.4 5.9.7-4.4 4 1.2 5.9L12 16.6l-5.2 2.9 1.2-5.9-4.4-4 5.9-.7z" />
    </svg>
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
 * in the serif, the subtitle in its italic, the day's highlight where Marc
 * names one (`highlight`: a quiet panel with the star of the overview's
 * Journey Highlights, before the text, so "Read more" never hides it), the
 * first lines of the day and the rest under "Read more" (DayFold), then
 * what the day includes, in one
 * format on every journey (the client's review of 9 December 2026):
 * "Overnight" on a bed, with where the night is spent (opening the hotel's
 * pop-up under "Where you'll stay", where it has one: Stays listens for
 * `data-hotel`), "Meals" on a fork and knife, with the meals, and, where Marc
 * closes a day with it, "Included" on the tick of What's Included, with what
 * else the day includes ("Departure transfer to Venice Marco Polo Airport";
 * his review of 9 December 2026, Italy Uncovered's Day 9). What is optional
 * that day (`optional`) stands apart under them, marked "Optional", so it
 * never reads as included. The same in a stay of the itinerary
 * (RouteLive: its days `h4` under the stay's `h3`, or `h5` under a chapter's
 * stay) and in a journey's own extension (JyAddOn, `level` 3 under its `h2`).
 * With `anchors` each day has an address of its own (`#day-4`): the itinerary's
 * days only, as an extension may count from the same numbers.
 * Renders on the server or in the browser alike; only the fold is the
 * browser's.
 */
export function JourneyDays({
  days,
  className,
  level = 4,
  anchors = false,
}: {
  days: DayView[];
  className?: string;
  level?: 3 | 4 | 5;
  anchors?: boolean;
}) {
  const Heading = level === 3 ? 'h3' : level === 5 ? 'h5' : 'h4';
  return (
    <ol
      className={className ? `jr-days ${className}` : 'jr-days'}
      data-tens={days.some((d) => d.n > 9) ? '' : undefined}
    >
      {days.map((d) => {
        const [lead, rest] = splitDay(paragraphsOf(d.text));
        return (
          <li key={`${d.n}-${d.title}`} id={anchors ? `day-${d.n}` : undefined}>
            <Heading className="dh">
              <span className="dn">Day {d.n}</span> <span className="bar" aria-hidden />{' '}
              <span className="dt">{d.title}</span>
            </Heading>
            {d.subtitle && <p className="ds">{d.subtitle}</p>}
            {/* Its words, one part of the day where two stand side by side
                (addon.css); no box of its own elsewhere. */}
            <div className="jr-dw">
              {d.highlight && (
                <p className="jr-hi">
                  <Star />
                  <span>
                    <span className="k">
                      Journey highlight<span className="sr-only">: </span>
                    </span>
                    {d.highlight}
                  </span>
                </p>
              )}
              {lead.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {rest.length > 0 && <DayFold paras={rest} day={d.n} />}
            </div>
            {(d.overnight || d.meals || d.included) && (
              <ul className="jr-inc">
                {d.overnight && (
                  <li>
                    <TravelIcon name="bed" />
                    <span className="k">
                      Overnight<span className="sr-only">: </span>
                    </span>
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
                    <span className="k">
                      Meals<span className="sr-only"> included: </span>
                    </span>
                    <span>{d.meals}</span>
                  </li>
                )}
                {d.included && (
                  <li>
                    <RateIcon name="check" />
                    <span className="k">
                      Included<span className="sr-only">: </span>
                    </span>
                    <span>{d.included}</span>
                  </li>
                )}
              </ul>
            )}
            {d.optional && (
              <p className="jr-optl">
                <span className="k">
                  Optional<span className="sr-only">: </span>
                </span>
                <span>{d.optional}</span>
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}
