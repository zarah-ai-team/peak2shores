import type { FlyerDay } from '@/lib/journeys';

/** A day's text as its paragraphs: Marc's blank lines part them. */
export const paragraphsOf = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

/**
 * A run of days in Marc's words (itinerary.css, `.jr-days`): each day's number
 * in small capitals, its title in the serif, its subtitle in italics, its
 * paragraphs, then a small line with where the night is spent and the meals
 * included, where Marc gives them. The same in a stay of the itinerary
 * (RouteLive) and in a journey's own extension (JyAddOn). No state, so it
 * renders on the server or in the browser alike.
 */
export function JourneyDays({ days, className }: { days: FlyerDay[]; className?: string }) {
  return (
    <ol className={className ? `jr-days ${className}` : 'jr-days'}>
      {days.map((d) => (
        <li key={`${d.n}-${d.title}`}>
          <span className="dn">Day {d.n}</span>
          <span className="dh">{d.title}</span>
          {d.subtitle && <span className="ds">{d.subtitle}</span>}
          {paragraphsOf(d.text).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {(d.overnight || d.meals) && (
            <p className="dm">
              {d.overnight && (
                <span>
                  <b>Overnight:</b> {d.overnight}
                </span>
              )}
              {d.overnight && d.meals && (
                <span className="sep" aria-hidden>
                  ·
                </span>
              )}
              {d.meals && (
                <span>
                  <b>Meals included:</b> {d.meals}
                </span>
              )}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
