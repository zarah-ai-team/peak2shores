import { Fragment } from 'react';
import './country-line.css';

/** A journey's countries one by one, from its `country` ('South Africa & Zimbabwe'). */
export const countryListOf = (country: string) => country.split(/\s*&\s*/).filter(Boolean);

/**
 * A journey's countries as Marc sets them out (his review of 9 December
 * 2026, paragraphs 550 and 752): "South Africa ● Zimbabwe ● Botswana ●
 * Zambia", "Switzerland ● Italy". The bullet is the journey cards' own
 * (collection-card.css): drawn, the same size against the type, the same
 * space before and after it, and kept on the line of the country before it,
 * so a wrapped line never starts with one. It is kept from a screen reader,
 * which hears a comma after each country instead. `country` stays as the
 * data types it, the countries joined by " & ".
 *
 * `caps`: the line is set in capitals (a label), so the bullet stands at the
 * middle of the capitals rather than of the small letters (country-line.css).
 */
export function CountryLine({ country, caps = false }: { country: string; caps?: boolean }) {
  const all = countryListOf(country);
  return (
    <span className={caps ? 'ctys caps' : 'ctys'}>
      {all.map((name, i) => {
        const more = i < all.length - 1;
        return (
          <Fragment key={name}>
            <span className="ctys-c">
              <span className={more ? 'ctys-n more' : 'ctys-n'}>{name}</span>
              {more && (
                <>
                  {' '}
                  <i className="ctys-sep" aria-hidden>
                    ●
                  </i>
                </>
              )}
            </span>
            {more && ' '}
          </Fragment>
        );
      })}
    </span>
  );
}
