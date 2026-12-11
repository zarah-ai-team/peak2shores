import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import '@/components/home/home.css';
import '@/components/experiences/art.css';
import '@/components/experiences/hero.css';
import { Cinema } from '@/components/experiences/Cinema';
import { FilmPrint } from '@/components/experiences/FilmPrint';
import { WayReveal } from '@/components/experiences/WayReveal';
import { WaysRail } from '@/components/experiences/WaysRail';
import { coverSizes, type FrameStep, type FrameWidth } from '@/components/experiences/kit/sizes';
import { PILLARS, PillarSymbol, isPillar, type PillarId } from '@/components/ui/PillarSymbol';
import { getPageContent, pageMetadata } from '@/lib/content';
import { experiencesIntro, type ExperiencePhoto } from '@/lib/data/copy';
import { ways } from '@/lib/data/home';
import { wayPages } from '@/lib/data/ways';

export const metadata = pageMetadata({
  title: 'Experiences',
  description:
    'Taste, Connect, Discover and Adventure: the four pillars woven through every Peaks2Shores journey. More than places. Moments that stay with you.',
  path: '/experiences',
});

/* The opening film: Positano at dusk, slow and quiet under the headline. A
   phone takes its 720px cut. */
const opening = {
  still: '/images/home/reel-positano.jpg',
  video: '/video/home/reel-positano.mp4',
  phone: '/video/home/reel-positano-m.mp4',
  alt: 'Positano on the Amalfi Coast at dusk, its houses stepped up the cliffs above the sea',
  pos: '58% 50%',
};

/**
 * Experiences: the art of experiencing the world (Ishika's change list of 28
 * Nov 2026, item 3; Marc's point 45). In the homepage's language (home.css
 * supplies the .hc tokens, labels and buttons; art.css the rest):
 *
 *   01 the opening — a full-bleed film under Marc's headline and subline,
 *      made like the ways' openings (hero.css; the user's note of 11 Dec) ·
 *   02 his introduction, and the four pillars' symbols as an index ·
 *   03 the four pillars, of equal weight, each a spread on a pale-blue table
 *      (the user's choice of 11 December 2026, "prints on the table", after
 *      the Figma frame he gave, made more playful): its symbol on a disc of
 *      the pillar's own blue, its name and Marc's line in the middle, and
 *      around them its three pictures as tilted photographic prints — a
 *      photograph from the journeys, a short film and one more photograph —
 *      never one over another, the spread alternating ·
 *   04 the ways to travel, a card each leading to its own page, in one row
 *      that slides sideways as the homepage's does (the user's choice of 11
 *      December 2026) ·
 *   05 the way on, on a card of its own: the journeys, or a conversation.
 *
 * Each pillar keeps its anchor (#taste, #connect, #discover, #adventure).
 * Every photograph is on the page from the first paint; the films join once
 * the page has loaded (components/experiences/Cinema).
 */
export default async function ExperiencesPage() {
  const { experiences } = await getPageContent('experiences');
  const pillars = experiences.filter((x) => isPillar(x.slug));
  // Each way's photograph from the homepage's list; its words and its page
  // from the ways' own pages (/experiences/<slug>).
  const travel = wayPages.map((page) => {
    const way = ways.find((w) => w.title === page.title);
    return {
      slug: page.slug,
      title: page.title,
      body: page.short,
      img: way?.img ?? page.hero.src,
      pos: way?.pos ?? page.hero.pos,
    };
  });

  return (
    <div className="hc xa">
      {/* 01 — The opening, made like the ways' (hero.css). */}
      <section data-hero aria-labelledby="xa-title" className="xp-hero wy-hero">
        <div className="media">
          <Cinema
            still={opening.still}
            alt={opening.alt}
            video={opening.video}
            phone={opening.phone}
            pos={opening.pos}
            // On an upright phone or tablet the 16:9 frame covers a tall box,
            // so its file is chosen wider, as for the homepage's opening.
            sizes="(max-width: 900px) and (orientation: portrait) 160vw, 100vw"
            priority
          />
        </div>
        <div className="shade" />
        <div className="copy">
          <p className="lab eb">Experiences</p>
          <h1 id="xa-title">{experiencesIntro.headline}</h1>
          <p className="intro">{experiencesIntro.subline}</p>
        </div>
      </section>

      {/* 02 — Marc's introduction, and the four as an index. */}
      <section id="xa-intro" className="xa-intro" aria-label="Introduction">
        <span className="rule" aria-hidden />
        <p className="lede">{experiencesIntro.body}</p>
        <nav aria-label="The four pillars" className="xa-index">
          <ol>
            {PILLARS.map((p) => (
              <li key={p.id}>
                <a href={`#${p.id}`}>
                  <PillarSymbol pillar={p.id} size="100%" weight={1} />
                  <span>{p.name}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      {/* 03 — The four pillars, of equal weight: a spread each. */}
      <div className="xa-pillars">
        {pillars.map((x) => {
          const pillar: PillarId = isPillar(x.slug) ? x.slug : 'taste';
          const spread = SPREADS[pillar];
          const slot = (lay: Lay) => ({
            className: `xa-slot is-${lay.area}`,
            style: layStyle(lay),
          });
          return (
            <WayReveal
              key={x.slug}
              id={x.slug}
              className={`xa-ch is-${spread.comp} p-${pillar}`}
              labelledBy={`${x.slug}-title`}
            >
              {/* `data-no-settle`: the spread has its own entrance (art.css),
                  so the site's scroll slide-in leaves its parts alone. The
                  words come first, for a screen reader; the grid places
                  them in the middle. */}
              <div className="xa-txt" data-no-settle>
                <span className="xa-sym" aria-hidden>
                  <PillarSymbol pillar={pillar} size="100%" weight={1.25} />
                </span>
                <h2 id={`${x.slug}-title`}>{x.title}</h2>
                <p className="xa-line">{x.body}</p>
              </div>
              <div {...slot(spread.lead)} data-no-settle>
                <Print photo={x.lead} lay={spread.lead} />
              </div>
              <div {...slot(spread.film)} data-no-settle>
                <FilmPrint
                  still={x.film.still}
                  alt={x.film.alt}
                  video={x.film.src}
                  sizes={coverSizes(x.film.still, printFrame(spread.film))}
                />
              </div>
              <div {...slot(spread.photo)} data-no-settle>
                <Print photo={x.photo} lay={spread.photo} />
              </div>
            </WayReveal>
          );
        })}
      </div>

      {/* 04 — The ways to travel, each with its own page, in one sliding row. */}
      <WayReveal className="xa-ways" labelledBy="ways-title">
        <div className="xa-head">
          <div>
            <p className="lab">Ways to travel</p>
            <h2 id="ways-title">From a small group to a yacht of your own.</h2>
          </div>
          <p className="sub">
            Every one brings the four together, with the same people on the ground and the same care
            behind each day.
          </p>
        </div>
        <WaysRail items={travel} />
      </WayReveal>

      {/* 05 — The way on. */}
      <WayReveal className="xa-close" labelledBy="xa-close-title">
        <ul className="marks" aria-hidden>
          {PILLARS.map((p) => (
            <li key={p.id}>
              <PillarSymbol pillar={p.id} size="100%" />
            </li>
          ))}
        </ul>
        <h2 id="xa-close-title">Every journey begins with a conversation.</h2>
        <p>
          Explore our journeys, or tell us how you love to travel, and we will shape the rest around
          you.
        </p>
        {/* `data-fab-clear`: the floating "Connect with our team" steps
            aside rather than sit over these at the foot of the screen. */}
        <div className="ctas" data-fab-clear>
          <Link className="btn btn-ink" href="/journeys">
            Explore Journeys
          </Link>
          <Link className="tlink" href="/plan">
            Plan Your Journey →
          </Link>
        </div>
      </WayReveal>
    </div>
  );
}

/* -- The spreads ----------------------------------------------------------
   Where each pillar's three pictures lie on its table (art.css, "03 The four
   pillars"). The table has three columns, a print's width on either side of
   a wider middle; the middle holds the pillar's landscape print and its
   words, above or below it (`a`: the print above, `b`: the words above),
   and the two side prints lie one high and one low, so that each spread has
   a diagonal and the diagonals alternate down the page: / \ / \. The film
   lies right, left, left, right. On a tablet the three prints
   lie in a row under the words, and on a phone the landscape print goes
   across the table with the other two as a pair below it: there each print
   is tilted by its place (art.css), and these widths and heights rest. */

/** A column of the table: the left print, the middle, the right print. */
type Area = 's1' | 'c' | 's2';

/** One print on its table. */
type Lay = {
  area: Area;
  /** The print's width, a share of its column (from 900px). */
  w: number;
  /** How far down its column it lies, a share of the column's width (from 900px). */
  y?: number;
  /** The shape of its picture (width over height). */
  ratio: number;
  /** Its tilt on a laptop, in degrees; a step less from 900px to 1099px. */
  tilt: number;
  /** How far it drifts as the table is scrolled past, in rem (wide screens). */
  drift: number;
};

type Spread = { comp: 'a' | 'b'; lead: Lay; film: Lay; photo: Lay };

const SPREADS: Record<PillarId, Spread> = {
  // The landscape above the words; the cellar low on the left, the film high
  // on the right; the two side prints fan out.
  taste: {
    comp: 'a',
    lead: { area: 's1', w: 0.96, y: 0.42, ratio: 3 / 4, tilt: -4, drift: 1.25 },
    photo: { area: 'c', w: 0.9, ratio: 3 / 2, tilt: 2, drift: 0.625 },
    film: { area: 's2', w: 0.84, y: 0.2, ratio: 4 / 5, tilt: 3.5, drift: 1.75 },
  },
  // The words above the feast; the film high on the left, the cheesemaker
  // low on the right; the side prints lean in.
  connect: {
    comp: 'b',
    film: { area: 's1', w: 0.84, y: 0.04, ratio: 4 / 5, tilt: 3, drift: 1.75 },
    lead: { area: 'c', w: 0.96, ratio: 6 / 5, tilt: -1.5, drift: 0.625 },
    photo: { area: 's2', w: 0.92, y: 0.62, ratio: 3 / 4, tilt: -3.5, drift: 1.25 },
  },
  // Karnak above the words; the film low on the left, Monreale high on the
  // right; fanning out.
  discover: {
    comp: 'a',
    film: { area: 's1', w: 0.84, y: 0.42, ratio: 4 / 5, tilt: -3.5, drift: 1.75 },
    lead: { area: 'c', w: 0.96, ratio: 3 / 2, tilt: 1.5, drift: 0.625 },
    photo: { area: 's2', w: 1, y: 0.08, ratio: 3 / 2, tilt: 4, drift: 1.25 },
  },
  // The words above Hvar; Victoria Falls high on the left, the film low on
  // the right; leaning in.
  adventure: {
    comp: 'b',
    lead: { area: 's1', w: 0.96, y: 0.04, ratio: 3 / 4, tilt: 3.5, drift: 1.25 },
    photo: { area: 'c', w: 0.9, ratio: 3 / 2, tilt: -1.5, drift: 0.625 },
    film: { area: 's2', w: 0.84, y: 0.62, ratio: 4 / 5, tilt: -3, drift: 1.75 },
  },
};

/** The order the prints are laid down in: left to right. */
const ORDER: Record<Area, number> = { s1: 0, c: 1, s2: 2 };

/** A print's place as art.css reads it, on the slot that holds it. */
function layStyle(lay: Lay): CSSProperties {
  return {
    '--w': `${lay.w * 100}%`,
    '--y': `${(lay.y ?? 0) * 100}%`,
    '--ar': `${lay.ratio}`,
    '--r': `${lay.tilt}deg`,
    '--p': `${lay.drift}rem`,
    '--i': ORDER[lay.area],
  } as CSSProperties;
}

/* A print's picture, measured: the width of its column at each screen width
   (art.css), times the print's share of it, in the print's shape. The table
   stops growing with the page's measure, 82rem; on a laptop the root size
   grows from 90% at 1440px to 100% at about 1890px (globals.css), so from
   1440px the columns grow only a little, to the px given, their largest. A
   side column is about 23% of the screen from 641px up; the middle about
   31%. On a phone the pair's pictures are 36-39% of the screen and the one
   across the table 73-77%, the larger shares on a larger phone. A tablet's
   row and a phone's pair hold every print at 94% of its column. */
function printFrame(lay: Lay): FrameStep[] {
  const side = lay.area !== 'c';
  const px = (n: number) => `${Math.ceil(n)}px` as FrameWidth;
  const vw = (n: number) => `${Math.ceil(n * 10) / 10}vw` as FrameWidth;
  return [
    ['(min-width: 1440px)', px((side ? 330 : 445) * lay.w), lay.ratio],
    ['(min-width: 900px)', vw((side ? 23.5 : 31.8) * lay.w), lay.ratio],
    ['(min-width: 641px)', vw((side ? 23.8 : 31) * 0.94), lay.ratio],
    ['(min-width: 480px)', vw(side ? 39 : 77.1), lay.ratio],
    [null, vw(side ? 37.4 : 73.6), lay.ratio],
  ];
}

/** A photograph as a print: the picture, and its place in the white foot. */
function Print({ photo, lay }: { photo: ExperiencePhoto; lay: Lay }) {
  return (
    <figure className="xa-print">
      <div className="xa-shot">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={coverSizes(photo.src, printFrame(lay))}
          className="fill"
          style={photo.pos ? { objectPosition: photo.pos } : undefined}
        />
      </div>
      {/* A print without a place keeps its foot, empty, so that every print
          has the same proportions. */}
      <figcaption className="xa-foot" aria-hidden={photo.place ? undefined : true}>
        {photo.place && (
          <>
            <span className="dot" aria-hidden />
            {photo.place}
          </>
        )}
      </figcaption>
    </figure>
  );
}
