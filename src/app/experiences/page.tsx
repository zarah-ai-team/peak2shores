import Image from 'next/image';
import Link from 'next/link';
import '@/components/home/home.css';
import '@/components/experiences/art.css';
import '@/components/experiences/hero.css';
import { PillarStage, type StagePillar } from '@/components/experiences/PillarStage';
import { WayReveal } from '@/components/experiences/WayReveal';
import { WaysRail } from '@/components/experiences/WaysRail';
import { coverSizes, heroSizes, type FrameStep } from '@/components/experiences/kit/sizes';
import { STAGE_LIVE, STAGE_TALL } from '@/components/experiences/stage';
import { PILLARS, PillarSymbol, isPillar, type PillarId } from '@/components/ui/PillarSymbol';
import {
  getPageContent,
  getSignatureExperiences,
  pageMetadata,
  type SignatureExperience,
} from '@/lib/content';
import { experiencesIntro, type Experience } from '@/lib/data/copy';
import { ways } from '@/lib/data/home';
import { wayPages } from '@/lib/data/ways';
import { photoOwners } from '@/lib/photoOwners';

export const metadata = pageMetadata({
  title: 'Experiences',
  description:
    'Taste, Connect, Discover and Adventure: the four pillars woven through every Peaks2Shores journey. More than places. Moments that stay with you.',
  path: '/experiences',
});

/* Shows experiences of the journeys, so it is rebuilt hourly with them. */
export const revalidate = 3600;

/* The opening: Atrani on the Amalfi Coast from the air, in full color (the
   user's note of 26 December 2026, in place of a film of Positano at dusk). The
   dark rock at its lower left is the ground the words stand on. */
const opening = {
  src: '/images/drive/italy-amalfi-coast-village-aerial.jpg',
  alt: 'Atrani on the Amalfi Coast from the air, white houses and an ocher church between green cliffs and the blue sea',
  pos: '58% 50%',
};

/* Beside the introduction: a welcome, and an evening on safari. */
const welcome = [
  {
    src: '/images/drive/morocco-desert-host-welcome.jpg',
    alt: 'A host in an orange turban pouring sparkling wine beside a fire in the desert at dusk',
    pos: '50% 10%',
  },
  {
    src: '/images/drive/kenya-tsavo-lodge-deck-elephants.jpg',
    alt: 'Guests on a wooden lodge deck in Tsavo watching elephants at a waterhole at sunset',
    pos: '20% 50%',
  },
];

/* Behind the way on: the page opens on a shore and closes among the peaks. */
const peaks = {
  src: '/images/drive/switzerland-lauterbrunnen-valley-staubbach-falls.jpg',
  alt: 'Lauterbrunnen in its cliff-walled valley in summer, the Staubbach Falls dropping from the rock face above the village and snowy peaks at the head of the valley',
  pos: '24% 50%',
};

/**
 * Experiences: the art of experiencing the world (Ishika's change list of 28
 * Nov 2026, item 3; Marc's point 45). In the homepage's language (home.css
 * supplies the .hc tokens, labels and buttons; art.css the rest). Rich in
 * photographs and in real experiences, and still businesslike (the user's
 * notes of 22 December 2026, first "make it minimal looking and also make it
 * professional with corporate feel", then, of the white page that followed,
 * "now looks boring, please make it professional and better"):
 *
 *   01 the opening — a full-bleed photograph in full color, Marc's headline
 *      and subline at its foot on the left, as on a journey's page ·
 *   02 the introduction, with two upright photographs and the four pillars as
 *      an index ·
 *   03 the four pillars, of equal weight, on one navy stage that stays in
 *      place on a laptop while the scroll carries the reader through them,
 *      each with a photograph that fills it and three signature experiences
 *      from the journeys; elsewhere one after another (PillarStage) ·
 *   04 the ways to travel, each leading to its own page, in one row that
 *      slides sideways as the homepage's does (the user's choice of 11
 *      December 2026) ·
 *   05 the way on, over the Lauterbrunnen Valley: the journeys, or a
 *      conversation; and the photographs' credits.
 *
 * The photographs are the larger and the more colorful ones since the user's
 * note of 26 December 2026 ("amazing and colorful", "enhance the look").
 * Each pillar keeps its anchor (#taste, #connect, #discover, #adventure).
 */
export default async function ExperiencesPage() {
  const [{ experiences }, signature] = await Promise.all([
    getPageContent('experiences'),
    getSignatureExperiences(),
  ]);
  const pillars = experiences.flatMap((x) => stagePillar(x, signature));
  // Each way's photograph from the homepage's list; its words and its page
  // from the ways' own pages (/experiences/<slug>).
  const travel = wayPages.map((page) => {
    const way = ways.find((w) => w.title === page.title);
    const img = way?.img ?? page.hero.src;
    return {
      slug: page.slug,
      title: page.title,
      body: together(page.short),
      img,
      sizes: coverSizes(img, TILE),
      pos: way?.pos ?? page.hero.pos,
    };
  });
  // The owners of the photographs lent to the page, for its one line of
  // credits (free stock is never credited).
  const owners = photoOwners([
    ...pillars.flatMap((p) => [p.photo.src, ...p.experiences.map((x) => x.photo.src)]),
    ...welcome.map((w) => w.src),
    ...travel.map((w) => w.img),
    peaks.src,
  ]);

  return (
    <div className="hc xa" data-ends-dark>
      {/* 01 — The opening, made like a journey's (hero.css, art.css). */}
      <section data-hero aria-labelledby="xa-title" className="xp-hero wy-hero">
        <div className="media">
          <Image
            src={opening.src}
            alt={opening.alt}
            fill
            sizes={heroSizes(opening.src)}
            priority
            fetchPriority="high"
            className="fill"
            style={{ objectPosition: opening.pos }}
          />
        </div>
        <div className="shade" />
        <div className="copy">
          <p className="lab eb">Experiences</p>
          <h1 id="xa-title">{experiencesIntro.headline}</h1>
          <p className="intro">{experiencesIntro.subline}</p>
        </div>
      </section>

      {/* 02 — Marc's introduction. */}
      <WayReveal className="xa-intro" label="Introduction" still>
        <p className="lede" data-no-settle>
          {/* No line ends on a lone "It". */}
          {experiencesIntro.body.replace('It is', 'It\u00a0is')}
        </p>
        <div className="xa-pair" data-no-settle>
          {welcome.map(({ src, alt, pos }) => (
            <figure key={src}>
              <Image
                src={src}
                alt={alt}
                fill
                sizes={coverSizes(src, UPRIGHT)}
                className="fill photo-grade"
                style={{ objectPosition: pos }}
              />
            </figure>
          ))}
        </div>
        {/* The four it speaks of, as an index: each the way to its pillar. */}
        <nav aria-label="The four pillars" className="xa-index" data-no-settle>
          <ol>
            {PILLARS.map((p) => (
              <li key={p.id}>
                <a href={`#${p.id}`}>
                  <PillarSymbol pillar={p.id} size={28} weight={1.25} />
                  <span>{p.name}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </WayReveal>

      {/* 03 — The four pillars, of equal weight. */}
      <PillarStage pillars={pillars} />

      {/* 04 — The ways to travel, each with its own page, in one sliding row.
          `data-no-settle`, here and in the sections around it: each has its
          own entrance (art.css), so the site's scroll slide-in, which would
          run on top of it, leaves its parts alone. */}
      <WayReveal className="xa-ways" labelledBy="ways-title" still>
        <div className="xa-head" data-no-settle>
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
      <WayReveal className="xa-close" labelledBy="xa-close-title" still>
        <div className="view" data-no-settle>
          <Image
            src={peaks.src}
            alt={peaks.alt}
            fill
            sizes={coverSizes(peaks.src, WHOLE)}
            className="fill photo-grade"
            style={{ objectPosition: peaks.pos }}
          />
        </div>
        <div className="words" data-no-settle>
          <h2 id="xa-close-title">Every journey begins with a conversation.</h2>
          <p>
            Explore our journeys, or tell us how you love to travel, and we will shape the rest
            around you.
          </p>
          {/* `data-fab-clear`: the floating "Connect with our team" steps
              aside rather than sit over these at the foot of the screen. */}
          <div className="ctas" data-fab-clear>
            <Link className="btn btn-light" href="/journeys">
              Explore Journeys
            </Link>
            <Link className="tlink light" href="/plan">
              Plan Your Journey →
            </Link>
          </div>
        </div>
      </WayReveal>
      {owners.length > 0 && (
        <p className="xa-credit">
          Photographs: {owners.join(' · ')}. <Link href="/credits">Photography credits</Link>
        </p>
      )}
    </div>
  );
}

/* -- The pillars (PillarStage) --------------------------------------------- */

/** The ground each stands on where the four follow one another down the page. */
const GROUND: Record<PillarId, StagePillar['ground']> = {
  taste: 'navy',
  connect: 'paper',
  discover: 'pale',
  adventure: 'navy',
};

/**
 * How a small frame crops a photograph that its middle would not serve: the
 * chef and the boat builder at work, closer than the rooms around them, and
 * the nearest boat off Capri whole. On a laptop's stage the frame is about half
 * as high as it is wide: heads, the chef's hat, the cross on the dome and the
 * summit still stand whole in it. The guests' faces are blurred in the
 * photograph of the calligraphy class: the frame shows the brushes, the papers
 * and the hands.
 */
const CROP: Partial<Record<string, { pos: string; zoom?: number }>> = {
  '/images/drive/china-chengdu-sichuan-cuisine-museum-chef.jpg': { pos: '36% 35%', zoom: 1.8 },
  '/images/journeys/jy-sicily-cooking-class.jpg': { pos: '50% 20%' },
  '/images/drive/china-xian-calligraphy-class-guests-writing.jpg': { pos: '72% 95%', zoom: 2.8 },
  '/images/drive/italy-venice-gondola-craftsman.jpg': { pos: '12% 32%', zoom: 1.6 },
  '/images/drive/italy-palermo-maiolica-dome.jpg': { pos: '50% 8%' },
  '/images/drive/switzerland-jungfraujoch-sphinx-observatory.jpg': { pos: '45% 15%' },
  '/images/drive/italy-capri-boat-tour.jpg': { pos: '100% 62%' },
};

/** No line ends on a lone "A" or starts with a dash, and no short word is left alone on the last one. */
const together = (words: string) =>
  words
    .replace(/\bA /g, 'A\u00a0')
    .replace(/ ([–—]) /g, '\u00a0$1 ')
    .replace(/\S+ \S+$/, (pair) => (pair.length > 12 ? pair : pair.replace(' ', '\u00a0')));

/** The three signature experiences of a pillar (`Experience.signature`). */
function signatureOf(x: Experience, all: SignatureExperience[]) {
  const own = all.filter((s) => s.pillar === x.slug);
  const chosen = x.signature.flatMap(({ journey, title }) => {
    const here = own.filter((s) => s.journey.slug === journey);
    return here.find((s) => title && s.title.includes(title)) ?? here[0] ?? [];
  });
  return [...new Set([...chosen, ...own])].slice(0, 3);
}

/** A pillar as the stage shows it. */
function stagePillar(x: Experience, all: SignatureExperience[]): StagePillar[] {
  if (!isPillar(x.slug)) return [];
  return [
    {
      id: x.slug,
      name: x.title,
      line: x.body,
      ground: GROUND[x.slug],
      photo: { ...x.photo, sizes: coverSizes(x.photo.src, large(x.photo.zoom)) },
      experiences: signatureOf(x, all).map(({ title, href, journey, photo: { src, pos } }) => {
        const crop = CROP[src];
        return {
          title: together(title),
          journey: journey.name,
          href,
          photo: {
            src,
            sizes: coverSizes(src, small(crop?.zoom)),
            pos: crop?.pos ?? pos,
            zoom: crop?.zoom,
          },
        };
      }),
    },
  ];
}

/* -- The frames, for the photographs' `sizes` (coverSizes) -------------------
   Each frame's width and shape at each screen width, as art.css draws it. */

/* A pillar's large photograph: on the stage four fifths of the screen's width
   and all its height; two thirds of a laptop's screen where there is no stage;
   across a tablet and a phone. `zoom`: the closer crop of the wide frame is cut
   from a file as many times as wide. */
const large = (zoom = 1): FrameStep[] => {
  const stage = `${Math.ceil(80 * zoom)}vw` as const;
  return [
    [`${STAGE_LIVE} and (max-aspect-ratio: 5/4)`, stage, 0.9],
    [`${STAGE_LIVE} and (max-aspect-ratio: 3/2)`, stage, 1.1],
    [STAGE_LIVE, stage, 1.35],
    ['(min-width: 1100px)', `${Math.ceil(66 * zoom)}vw`, 16 / 9],
    ['(min-width: 480px)', '100vw', 4 / 3],
    [null, '100vw', 1],
  ];
};

/* An experience's: under its title on the stage, or beside it in a low window
   and on a phone; over it on a tablet. `zoom`: the closer crop is cut from a
   file as many times as wide. */
const small = (zoom = 1): FrameStep[] => [
  [`${STAGE_TALL} and (min-width: 1920px)`, `${Math.ceil(580 * zoom)}px`, 1.7],
  [STAGE_TALL, `${Math.ceil(30 * zoom)}vw`, 1.6],
  [STAGE_LIVE, `${Math.ceil(16 * zoom)}vw`, 4 / 3],
  ['(min-width: 641px)', `${Math.ceil(31 * zoom)}vw`, 3 / 2],
  [null, `${Math.ceil(144 * zoom)}px`, 4 / 3],
];

/* The introduction's two. */
const UPRIGHT: FrameStep[] = [
  ['(min-width: 1920px)', '580px', 4 / 5],
  ['(min-width: 1100px)', '31vw', 4 / 5],
  ['(min-width: 641px)', '47vw', 1],
  [null, '45vw', 4 / 5],
];

/* A way's tile; on a phone its photograph stands over the words. */
const TILE: FrameStep[] = [
  ['(min-width: 1811px)', '384px', 3 / 4.15],
  ['(min-width: 1222px)', '21.2vw', 3 / 4.15],
  ['(min-width: 600px)', '288px', 3 / 4.15],
  [null, '78vw', 4 / 5],
];

/* From edge to edge. */
const WHOLE: FrameStep[] = [
  ['(min-width: 901px)', '100vw', 16 / 9],
  ['(min-width: 641px)', '100vw', 1.35],
  [null, '100vw', 0.9],
];
