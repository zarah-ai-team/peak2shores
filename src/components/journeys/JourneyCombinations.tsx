import Link from 'next/link';
import type { JourneyFlyer } from '@/lib/journeys';
import './combinations.css';

/** The section's name in the in-page menu, and its label, where the journey gives none. */
export const COMBINATIONS_TAB = 'Combinations';

/**
 * "Your journey, your way" (`flyer.combinations`): the ways the journey
 * combines with others, on the house navy as the extension banner is (the
 * site's other way of joining two journeys). Each way is a numbered card
 * with its length, its words and, where it names a journey of the site, a
 * link to it; the combined departures follow as a small table per season,
 * and the closing line stands apart on the sky-blue rule. Copy is Marc's
 * own; nothing here adds dates or prices.
 */
export function JyCombinations({
  combinations,
}: {
  combinations: NonNullable<JourneyFlyer['combinations']>;
}) {
  const { options, dates = [] } = combinations;
  const seasons = dates.filter((s) => s.rows.length > 0);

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
        <ol className="jco-opts" data-n={Math.min(options.length, 4)}>
          {options.map((o, i) => (
            <li key={o.title}>
              <div className="top">
                <span className="no" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="len">{o.length}</span>
              </div>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
              {o.href && (
                <Link className="tlink" href={o.href}>
                  {o.cta ?? (o.href.startsWith('/journeys/') ? 'View the journey' : 'Learn more')}
                  <span className="sr-only">: {o.title}</span> →
                </Link>
              )}
            </li>
          ))}
        </ol>
      )}

      {seasons.length > 0 && (
        <div className="jco-dates">
          <p className="jco-dl">Dates</p>
          <div className="jco-tables">
            {seasons.map((s) => (
              <table key={s.season} className="jco-tbl">
                <caption>{s.season}</caption>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Dates</th>
                    <th scope="col">Journeys</th>
                  </tr>
                </thead>
                <tbody>
                  {s.rows.map((r) => (
                    <tr key={`${r.dates}-${r.label}`}>
                      <th scope="row">{r.dates}</th>
                      <td>{r.label}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
          </div>
        </div>
      )}

      {combinations.closing && <p className="jco-close">{combinations.closing}</p>}
    </section>
  );
}
