import Image from 'next/image';
import Link from 'next/link';
import { FabMark } from '@/components/ui/FabMark';
import type { WayPage } from '@/lib/data/ways/types';
import { heroSizes } from './sizes';

/**
 * The opening of a way's page: the photograph across the screen, dark enough
 * for the header to stand over it (`data-hero`), with the small label, the
 * name, its line and, where the page has one, a button. A first-template
 * page gives none of the hero's own words and reads as it always did:
 * "Ways to travel", the page's title and its line.
 *
 * The words stand in the middle of the photograph, or, with `place: 'top'`,
 * under the header over the sky, the button at the foot, so a subject in the
 * middle of the photograph (the lion, the ship) stays clear (kit.css).
 */
export function WayHero({ way }: { way: WayPage }) {
  const { hero } = way;
  const classes = [
    'xp-hero wy-hero',
    hero.button && 'wk-hero-btn',
    hero.heading && 'wk-hero-long',
    hero.place === 'top' && 'wk-hero-top',
    hero.shade && 'wk-hero-deep',
    hero.shade === 'pale' && 'wk-hero-pale',
  ];
  return (
    <section data-hero aria-labelledby="wy-title" className={classes.filter(Boolean).join(' ')}>
      <div className="media">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          // The whole screen: on an upright phone or tablet the photograph
          // is drawn by the opening's height, so as wide as that height
          // times its shape (sizes.ts), as the journeys' openings ask.
          sizes={heroSizes(hero.src)}
          className="fill photo-grade"
          style={hero.pos ? { objectPosition: hero.pos } : undefined}
        />
      </div>
      <div className="shade" />
      <div className="copy">
        <p className="lab eb" data-hero-words>
          <Link href="/experiences#ways-title">{hero.label ?? 'Ways to travel'}</Link>
        </p>
        <h1 id="wy-title">{hero.heading ?? way.title}</h1>
        <p className="intro relative">
          <FabMark />
          {/* A dash stays with the words before it, so no line starts with one. */}
          {(hero.subtitle ?? way.line).replace(/ ([–—]) /g, '\u00a0$1 ')}
        </p>
        {hero.button && (
          <p className="wk-hero-go relative">
            <FabMark narrowest />
            <Link className="btn btn-light" href={hero.button.href}>
              {hero.button.label}
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
