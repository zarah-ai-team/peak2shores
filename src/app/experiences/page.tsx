import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import '@/components/home/home.css';
import '@/components/experiences/art.css';
import '@/components/experiences/looks.css';
import '@/components/experiences/hero.css';
import { Cinema } from '@/components/experiences/Cinema';
import { FilmPrint } from '@/components/experiences/FilmPrint';
import { WayReveal } from '@/components/experiences/WayReveal';
import { WaysRail } from '@/components/experiences/WaysRail';
import { coverSizes, type FrameStep } from '@/components/experiences/kit/sizes';
import { PILLARS, PillarSymbol, isPillar, type PillarId } from '@/components/ui/PillarSymbol';
import { getPageContent, pageMetadata } from '@/lib/content';
import { experiencesIntro, type Experience } from '@/lib/data/copy';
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
 * supplies the .hc tokens, labels and buttons; art.css and looks.css the rest):
 *
 *   01 the opening — a full-bleed film under Marc's headline and subline,
 *      made like the ways' openings (hero.css; the user's note of 11 Dec) ·
 *   02 his introduction, and the four pillars' symbols as an index ·
 *   03 the four pillars, of equal weight, each on a pale-blue panel: its
 *      symbol on a disc of the pillar's own blue, its name and Marc's line,
 *      and its three pictures, straight, as one lead photograph with the
 *      film and a third photograph as a pair beside it, the sides
 *      alternating (look C, "Lead photograph": the user's choice of 18
 *      December 2026 among three, after Marc's note that the tilted prints
 *      of 11 December were not for him; looks.css) ·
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

      {/* 03 — The four pillars, of equal weight: a panel each. `data-look`
          names the layout looks.css draws (look C, the user's choice of 18
          December 2026); its rules hang on it. */}
      <div className="xa-pillars" data-look="c">
        {pillars.map((x, i) => (
          <PillarPanel key={x.slug} x={x} flip={i % 2 === 1} />
        ))}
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

/* -- The pillars' pictures (looks.css) --------------------------------------
   Each pillar shows three pictures, straight: a wide lead photograph over
   three fifths of the panel, and beside it, under the words, the film and
   the third photograph as a pair of upright plates that ends on the lead's
   lower edge; the sides alternate down the page. On a tablet the three lie
   in one row under the words; on a phone the lead goes across, with the
   pair below. The film is an upright 4:5 cut, 544px wide (its still the same
   crop), so it keeps a 4:5 plate of a size it can fill: the largest picture
   is always a photograph. (The user's choice of 18 December 2026, look C of
   three; the tilted prints of 11 December are gone.) */

/** One of a pillar's two photographs (the third picture is its film). */
type Shot = 'lead' | 'photo';

/** Which of a pillar's two photographs is its wide lead. */
const LEAD: Record<PillarId, Shot> = {
  // The terrace over Lucerne.
  taste: 'photo',
  // The feast.
  connect: 'lead',
  // Karnak.
  discover: 'lead',
  // The yacht off Hvar.
  adventure: 'photo',
};

/**
 * Where a plate crops a photograph of another shape: the point it keeps
 * (CSS object-position; the photograph's own otherwise). looks.css reads it
 * from the plate (`--pos`).
 */
const CROPS: Partial<Record<PillarId, Partial<Record<Shot, string>>>> = {
  // The terrace as the lead (5:4), clear of the house at its right edge.
  taste: { photo: '45% 50%' },
  connect: { lead: '50% 60%' },
  // Karnak around the traveler; Monreale on its arcade and tower.
  discover: { lead: '57% 50%', photo: '76% 50%' },
};

/* A plate's frame at each screen width, for its `sizes` (coverSizes). The
   panel's inner width is 75rem at most: 1200px from about 1890px, 1080px
   from 1280px to 1440px (the root size is 90% there, globals.css), about
   84-85% of the screen from 900px, 83-86% on a tablet, and the screen less
   64px on a phone. The lead is 3.4 parts of 5.4, the pair one part each; the
   lead grows a little taller than 5:4 where the words beside it run long.
   On a tablet the three share one height in a row; on a phone the lead goes
   across (3:2) and the other two are a pair. */
const paired: FrameStep[] = [
  ['(min-width: 480px)', '44vw', 4 / 5],
  [null, '42vw', 4 / 5],
];
const FRAMES = {
  lead: [
    ['(min-width: 1440px)', '710px', 1.15],
    ['(min-width: 1280px)', '639px', 1.15],
    ['(min-width: 1100px)', '50vw', 1.15],
    ['(min-width: 641px)', '37.5vw', 5 / 4],
    ['(min-width: 480px)', '90vw', 3 / 2],
    [null, '87vw', 3 / 2],
  ],
  pair: [
    ['(min-width: 1440px)', '209px', 4 / 5],
    ['(min-width: 1280px)', '188px', 4 / 5],
    ['(min-width: 1100px)', '15vw', 4 / 5],
    ['(min-width: 641px)', '24vw', 4 / 5],
    ...paired,
  ],
} satisfies Record<string, FrameStep[]>;

/** One of a pillar's three pictures: which, its place, its frame. */
type Plate = { shot: Shot | 'film'; place: string; frame: FrameStep[] };

/** A pillar's three pictures in the order the page shows (and reads) them. */
function platesOf(pillar: PillarId): Plate[] {
  const lead = LEAD[pillar];
  return [
    { shot: lead, place: 'is-main', frame: FRAMES.lead },
    { shot: 'film', place: 'is-film', frame: FRAMES.pair },
    { shot: lead === 'lead' ? 'photo' : 'lead', place: 'is-pair', frame: FRAMES.pair },
  ];
}

/** A pillar: its words first, then its three plates. */
function PillarPanel({ x, flip }: { x: Experience; flip: boolean }) {
  const pillar: PillarId = isPillar(x.slug) ? x.slug : 'taste';
  const crops = CROPS[pillar] ?? {};
  return (
    <WayReveal
      id={x.slug}
      className={`xa-ch p-${pillar}${flip ? ' is-flip' : ''}`}
      labelledBy={`${x.slug}-title`}
    >
      {/* `data-no-settle`: the pillar has its own entrance (looks.css), so
          the site's scroll slide-in leaves its parts alone. The words come
          first, for a screen reader. */}
      <div className="xa-txt" data-no-settle>
        <span className="xa-sym" aria-hidden>
          <PillarSymbol pillar={pillar} size="100%" weight={1.25} />
        </span>
        <h2 id={`${x.slug}-title`}>{x.title}</h2>
        <p className="xa-line">{x.body}</p>
      </div>
      <div className="xl-pics" data-no-settle>
        {platesOf(pillar).map((plate, i) => {
          // `--i`: its turn in the entrance.
          const style = { '--i': i } as CSSProperties;
          if (plate.shot === 'film') {
            return (
              <FilmPrint
                key="film"
                still={x.film.still}
                alt={x.film.alt}
                video={x.film.src}
                sizes={coverSizes(x.film.still, plate.frame)}
                className={plate.place}
                style={style}
              />
            );
          }
          const photo = x[plate.shot];
          // Where its frame crops it, for looks.css (`.xl-frame > img`).
          const held = { ...style, '--pos': crops[plate.shot] ?? photo.pos } as CSSProperties;
          return (
            <figure key={plate.shot} className={`xl-fig ${plate.place}`} style={held}>
              <div className="xl-frame">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={coverSizes(photo.src, plate.frame)}
                  className="fill"
                />
              </div>
              {photo.place && (
                <figcaption className="xl-cap">
                  <span className="dot" aria-hidden />
                  {photo.place}
                </figcaption>
              )}
            </figure>
          );
        })}
      </div>
    </WayReveal>
  );
}
