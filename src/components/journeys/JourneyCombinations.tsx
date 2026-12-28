import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Tied } from '@/components/ui/Tied';
import type { JourneyFlyer } from '@/lib/journeys';
import './combinations.css';

/** The section's name in the in-page menu, and its label, where the journey gives none. */
export const COMBINATIONS_TAB = 'Combinations';

type Combinations = NonNullable<JourneyFlyer['combinations']>;

/**
 * A way's length, its number to be set large: "10 days / 9 nights" is 10,
 * "days" and "9 nights"; "10 + 8 days" is "10 + 8" and "days". A length in
 * other words is kept whole.
 */
function lengthOf(length: string): { n: string; unit?: string; sub?: string } {
  const [main, sub] = length.split(/\s*\/\s*/, 2);
  const m = main.match(/^(.*\d)\s+(\D+)$/);
  return m ? { n: m[1], unit: m[2], sub } : { n: main, sub };
}

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

/**
 * "Your journey, your way" (`flyer.combinations`): the ways the journey
 * combines with others, on the house navy as the extension banner is (the
 * site's other way of joining two journeys). Laid out as an editorial index
 * on one grid, so its parts line up down the band: each way a row on fine
 * hairlines, its length set large (10, 13, 10 + 8, 22 days: what the ways
 * differ by), its name, then its words and its link, or "This journey" for
 * the one the page is about. The combined departures follow as a short
 * sequence per season, an optional stretch on a dashed ring as on the
 * itinerary, and the closing line comes last in the serif's italic. Copy is
 * Marc's own; nothing here adds dates or prices. It replaces four boxed,
 * numbered cards (the owner's brief of 30 November 2026: they read as
 * generated, not designed).
 *
 * A stretch whose dates are not set yet (no figure in its `dates`) is listed
 * by its name alone: the page never says that dates are "to be announced"
 * (the client's review of December 2026).
 */
export function JyCombinations({
  combinations,
  current,
}: {
  combinations: Combinations;
  /** The page's own journey, by title: its way is marked "This journey". */
  current?: string;
}) {
  const { options, dates = [] } = combinations;
  const seasons = dates.filter((s) => s.rows.length > 0);
  /* The rows the seasons share side by side: the longest one's, and its name. */
  const rows = 1 + Math.max(0, ...seasons.map((s) => s.rows.length));

  return (
    <section className="jy jco" id="combinations" aria-labelledby="jco-h">
      <header className="jco-head">
        <div>
          <p className="lab">{combinations.tab ?? COMBINATIONS_TAB}</p>
          <h2 id="jco-h">{combinations.title}</h2>
        </div>
        {combinations.intro && <p className="jco-intro">{combinations.intro}</p>}
      </header>

      {options.length > 0 && (
        <ol className="jco-opts">
          {options.map((o) => {
            const len = lengthOf(o.length);
            const here = !o.href && current !== undefined && same(o.title, current);
            return (
              <li key={o.title} className={o.href ? 'go' : undefined}>
                <p className="jco-len">
                  <span className="n">{len.n}</span>
                  {len.unit && (
                    <>
                      {' '}
                      <span className="u">{len.unit}</span>
                    </>
                  )}
                  {len.sub && (
                    <>
                      <span className="sr-only">, </span>
                      <span className="s">{len.sub}</span>
                    </>
                  )}
                </p>
                <h3>
                  <Tied>{o.title}</Tied>
                </h3>
                <div className="tx">
                  <p>{o.text}</p>
                  {o.href && (
                    <Link className="jco-go" href={o.href}>
                      {o.cta ??
                        (o.href.startsWith('/journeys/') ? 'View the journey' : 'Learn more')}
                      <span className="sr-only">: {o.title}</span>
                      <span className="ar" aria-hidden>
                        {o.href.startsWith('#') ? '↓' : '→'}
                      </span>
                    </Link>
                  )}
                  {here && <p className="here">This journey</p>}
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {seasons.length > 0 && (
        <div className="jco-dates">
          <p className="jco-dl">Dates</p>
          <div className="jco-seasons" style={{ '--rows': rows } as CSSProperties}>
            {seasons.map((s) => (
              <div key={s.season} className="jco-season">
                <h3>{s.season}</h3>
                <ol>
                  {s.rows.map((r) => (
                    <li key={`${r.dates}-${r.label}`} data-kind={r.kind}>
                      {/\d/.test(r.dates) && (
                        <>
                          <span className="d">{r.dates}</span>{' '}
                        </>
                      )}
                      <span className="l">
                        <Tied>{r.label}</Tied>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      )}

      {combinations.closing && (
        <div className="jco-end">
          <p className="jco-close">{combinations.closing}</p>
        </div>
      )}
    </section>
  );
}
