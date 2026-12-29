import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import '@/components/home/home.css';
import '@/components/story/story.css';
import { WayReveal as Reveal } from '@/components/experiences/WayReveal';
import { turn } from '@/components/experiences/kit/parts';
import type { FrameStep } from '@/components/experiences/kit/sizes';
import { StoryPhoto, framedSizes, type FramedPicture } from '@/components/story/StoryPhoto';
import { StoryPrinciples } from '@/components/story/StoryPrinciples';
import { DarkCta } from '@/components/ui/DarkCta';
import { FabMark } from '@/components/ui/FabMark';
import { Frame } from '@/components/ui/Frame';
import { SlideRow } from '@/components/ui/SlideRow';
import { getPageContent, getSiteSettings, jsonLd, pageMetadata } from '@/lib/content';
import { enterAt, heroTiming } from '@/lib/motion';

export const metadata = pageMetadata({
  title: 'Our story',
  description:
    'From the peaks of Switzerland to the shores of Miami. The story behind Peaks2Shores: thoughtfully curated luxury journeys, brought to life through exceptional hospitality and trusted local expertise.',
  path: '/our-story',
  image: 'story-hero',
});

/**
 * Our story, set as the company's own profile, in the scale and the measure
 * of the experience pages (the user's note of 26 December 2026): the opening,
 * a photograph beside a navy panel; the founder, his portrait beside his
 * story; why the company exists, over Lake Lucerne; what the name means, with
 * four photographs in a row; the four principles together on navy; the
 * founder's line over a film strip of guests on the road; and the closing
 * invitation. Every word is the approved copy (copy.ts); the photographs are
 * Marc's own, his guests' and places on the journeys. A section arrives once,
 * its parts fading in as they rise a little (story.css, set off by WayReveal).
 */
export default async function OurStoryPage() {
  const [{ founder, pillars }, site] = await Promise.all([
    getPageContent('our-story'),
    getSiteSettings(),
  ]);

  /* Marc, as the person behind the company (the Organization is in the layout). */
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${site.url}/our-story#marc`,
    name: site.founder.name,
    jobTitle: site.founder.role,
    worksFor: { '@id': `${site.url}/#organization` },
    url: `${site.url}/our-story`,
    image: `${site.url}${MARC.src}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(person) }} />

      <div className="hc st-page">
        {/* 01 — The opening: the photograph, and the headline on a navy panel beside
            it. It moves in CSS alone, so it never waits for the page's scripts. */}
        <section className="st-hero" aria-labelledby="story-title">
          <Frame media="story-hero" priority sizes={HERO_SIZES} />
          <div className="st-hero-panel" data-tone="dark" data-no-settle>
            <div className="st-hero-copy">
              <p className="lab enter" style={enterAt(heroTiming.kicker)}>
                The story behind Peaks2Shores
              </p>
              <h1 id="story-title" className="enter" style={enterAt(heroTiming.firstLine)}>
                {founder.headline.map((line, i) => (
                  <Fragment key={line}>
                    {i > 0 && ' '}
                    <span className="st-line">{line}</span>
                  </Fragment>
                ))}
              </h1>
              <FabMark />
            </div>
          </div>
        </section>

        {/* 02 — The founder: his portrait, his story beside it. No row of facts
            (Switzerland, Miami, three decades) under it: Marc asked not to repeat
            them (the client's list of 21 December 2026). */}
        <Reveal still className="st-sec" labelledBy="founder-title">
          <div className="st-in st-cols st-founder" data-no-settle>
            <figure className="st-portrait st-r" style={turn(0)}>
              <StoryPhoto photo={MARC} frame={PORTRAIT} />
              <figcaption>Miami Beach</figcaption>
            </figure>
            <div className="st-founder-copy">
              <p className="lab st-r" style={turn(0)}>
                The founder
              </p>
              <h2 id="founder-title" className="st-r" style={turn(1)}>
                {site.founder.name}
              </h2>
              <p className="st-role st-r" style={turn(2)}>
                {site.founder.role}, {site.name}
              </p>
              <Told paragraphs={founder.body} from={3} />
            </div>
          </div>
        </Reveal>

        {/* 03 — Why it exists: the headline over Lake Lucerne, the reason under it,
            beside Marc on a river deck. */}
        <Reveal still className="st-why" labelledBy="why-exists-title">
          <div className="st-band" data-no-settle data-tone="dark">
            <Image
              src="/images/drive/switzerland-lake-lucerne-balcony-view.jpg"
              alt="Lake Lucerne from a hotel balcony, the old town and the mountains beyond"
              fill
              // Upright, the band is about as tall as a phone is wide, and the
              // 4:3 photograph is drawn a third wider than the screen.
              sizes="(max-width: 640px) 134vw, 100vw"
              className="fill photo-grade"
            />
            <div className="st-band-copy">
              <div className="st-in">
                <p className="lab st-r" style={turn(0)}>
                  Why it exists
                </p>
                <h2 id="why-exists-title" className="st-r" style={turn(1)}>
                  {sentences(founder.why.headline).map((sentence, i) => (
                    <Fragment key={sentence}>
                      {i > 0 && ' '}
                      <span>{sentence}</span>
                    </Fragment>
                  ))}
                </h2>
              </div>
            </div>
          </div>
          <div className="st-sec" data-no-settle>
            <div className="st-in st-cols st-reason">
              <div className="st-reason-copy">
                <Told paragraphs={founder.why.body} from={2} />
                {/* `data-fab-clear`: "Connect with our team" steps aside for it. */}
                <p className="st-go st-r" style={turn(4)} data-fab-clear>
                  <Link className="btn btn-ink" href="/journeys">
                    Explore our journeys
                  </Link>
                </p>
              </div>
              <figure className="st-deck st-r" style={turn(3)}>
                <StoryPhoto photo={DECK} frame={DECK_FRAME} />
              </figure>
            </div>
          </div>
        </Reveal>

        {/* 04 — The name: what it means, then its four ideas, four photographs of one
            size in one straight row, on a phone a row to swipe. */}
        <Reveal still className="st-sec st-on-mist" labelledBy="name-title">
          <div className="st-in" data-no-settle>
            <div className="st-cols st-name">
              <p className="lab st-r" style={turn(0)}>
                The name
              </p>
              <h2 id="name-title" className="st-r" style={turn(1)}>
                {founder.name.headline}
              </h2>
              <div className="st-name-copy">
                {founder.name.body.map((paragraph, i) => (
                  <p key={paragraph} className="st-p st-r" style={turn(i + 2)}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <SlideRow className="st-ideas-row" label="The name, in pictures" bar="st-ideas-bar">
              <ul className="st-ideas">
                {founder.name.ideas.map((idea, i) => (
                  <li key={idea} className="st-r" style={turn(2)}>
                    <figure>
                      <StoryPhoto photo={IDEAS[i]} frame={IDEA_FRAME} />
                      <figcaption>{idea}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </SlideRow>
          </div>
        </Reveal>

        {/* 05 — How we travel: the four principles, two by two on navy. */}
        <Reveal still className="st-sec st-on-navy" labelledBy="pillars-title">
          <div className="st-in" data-no-settle data-tone="dark">
            <p className="lab st-r" style={turn(0)}>
              How we travel
            </p>
            <h2 id="pillars-title" className="st-r" style={turn(1)}>
              Four principles behind every journey.
            </h2>
            <StoryPrinciples
              items={pillars.map(({ title, lead, body }, i) => ({
                title,
                lead,
                body,
                photo: PRINCIPLES[i],
              }))}
            />
          </div>
        </Reveal>

        {/* 06 — On the road: the founder's line over a film strip of guests. */}
        <Reveal className="st-road" label="On the road with Peaks2Shores">
          <p className="st-road-q" data-no-settle>
            {sentences(founder.quote).map((sentence) => (
              <span key={sentence}>{sentence}</span>
            ))}
          </p>
          <SlideRow className="st-strip" label="On the road, in pictures" data-no-settle>
            <ul className="st-strip-run">
              {[...ROAD, ...ROAD].map((photo, i) => (
                <li
                  key={`${photo.src}-${i}`}
                  className={`st-shot st-shot-${(i % ROAD.length) % 3}`}
                  aria-hidden={i >= ROAD.length || undefined}
                >
                  <Image
                    src={photo.src}
                    alt={i < ROAD.length ? photo.alt : ''}
                    fill
                    sizes={framedSizes(photo, ROAD_FRAMES[(i % ROAD.length) % 3])}
                    className="fill photo-grade"
                    style={photo.pos ? { objectPosition: photo.pos } : undefined}
                  />
                </li>
              ))}
            </ul>
          </SlideRow>
        </Reveal>
      </div>

      <DarkCta
        kicker="Plan your journey"
        headline="Your extraordinary journey begins here."
        body="Whether you’re joining one of our intimate luxury group journeys or dreaming of a privately tailored experience, we’d love to hear what inspires you. Share your travel aspirations with us, and our team will help bring them to life."
        href="/plan"
        cta="Plan your journey"
      />
    </>
  );
}

/** A line of copy, sentence by sentence. */
function sentences(text: string): string[] {
  return text.split(/(?<=\.) /);
}

/** A story in paragraphs: the first a step larger, as its lead. */
function Told({ paragraphs, from }: { paragraphs: readonly string[]; from: number }) {
  return paragraphs.map((paragraph, i) => (
    <p key={paragraph} className={`${i === 0 ? 'st-lead' : 'st-p'} st-r`} style={turn(from + i)}>
      {paragraph}
    </p>
  ));
}

/**
 * The opening's photograph covers its side of the split, three fifths of the
 * screen, or on an upright phone or tablet the whole width. Where that frame
 * is narrower in shape than the photograph (7:4), it is drawn by the frame's
 * height (story.css). A screen of three dots to a pixel takes the file of
 * two, as sharp to the eye and far lighter.
 */
const HERO_SIZES = [
  '(max-width: 899px) and (orientation: portrait) and (min-resolution: 2.5dppx) 59vh',
  '(max-width: 899px) and (orientation: portrait) 88vh',
  '(max-width: 640px) 100vw',
  '(max-aspect-ratio: 123/100) 91vw',
  '(min-aspect-ratio: 187/100) 60vw',
  '112vh',
].join(', ');

/** Marc on the beach in Miami, for the founder (the user's choice of 29 December 2026). One
 * photograph of him here, not two (the user's note of 11 December 2026). */
const MARC: FramedPicture = {
  src: '/images/drive/marc-miami-beach.jpg',
  shape: 1290 / 1086,
  alt: 'Marc Haeni, founder of Peaks2Shores, on Miami Beach in a navy Peaks2Shores T-shirt, a red and yellow lifeguard tower and the turquoise sea behind him',
  // The whole tower at his side, and his arms inside the frame.
  pos: '54% 50%',
};
/** Its frame on screen (story.css): five of the twelve columns, on a tablet half the page. */
const PORTRAIT: FrameStep[] = [
  ['(min-width: 1500px)', '530px', 4 / 5],
  ['(min-width: 1100px)', '475px', 4 / 5],
  ['(min-width: 900px)', '39vw', 4 / 5],
  ['(min-width: 641px)', '46vw', 4 / 5],
  [null, '92vw', 4 / 5],
];

/** Marc on the road, for why the company exists. */
const DECK: FramedPicture = {
  src: '/images/drive/marc-river-cruise-deck.jpg',
  shape: 2511 / 3767,
  alt: 'Marc Haeni on the deck of a river cruise ship, a wooded riverbank behind him',
  pos: '50% 16%',
};
/** Its frame on screen (story.css): half the page; on a tablet the whole photograph, upright. */
const DECK_FRAME: FrameStep[] = [
  ['(min-width: 1100px)', '640px', 4 / 3],
  ['(min-width: 900px)', '46vw', 4 / 3],
  ['(min-width: 641px)', '46vw', 2 / 3],
  [null, '92vw', 5 / 4],
];

/** The four ideas of the name (founder.name.ideas), each told by a photograph from the road. */
const IDEAS: FramedPicture[] = [
  {
    src: '/images/drive/marc-matterhorn-trail.jpg',
    shape: 1086 / 1448,
    alt: 'Marc Haeni on a mountain trail above Zermatt, the Matterhorn behind him',
  },
  {
    // Capri, a stop on La Dolce Vita (Marc's own photograph), in place of a stock
    // cove in Turkey, which is not on our journeys (22 December 2026).
    src: '/images/drive/italy-capri-marina-grande.jpg',
    shape: 2560 / 1707,
    alt: 'Colorful waterfront and boats at Marina Grande on Capri, below limestone cliffs',
    pos: '40% 50%',
  },
  {
    // A canal in Venice: Pexels 10768371 (credits.json, story-places-frame).
    src: '/images/story/places-frame.jpg',
    shape: 1800 / 2700,
    alt: 'Gondolas moored beside a stone bridge on a quiet canal in Venice, shuttered palazzi above',
    pos: '50% 62%',
  },
  {
    src: '/images/home/hw-personal-zambia.jpg',
    shape: 1400 / 1867,
    alt: 'Marc Haeni with two local experts on safari in Zambia',
    pos: '50% 30%',
  },
];
/** Their frame on screen (story.css): four to a row, on a phone one and the edge of the next. */
const IDEA_FRAME: FrameStep[] = [
  ['(min-width: 1260px)', '305px', 4 / 5],
  ['(min-width: 641px)', '22vw', 4 / 5],
  [null, '78vw', 4 / 5],
];

/** A photograph for each principle, in the pillars' order. */
const PRINCIPLES: FramedPicture[] = [
  {
    src: '/images/drive/marc-bern-overlook.jpg',
    shape: 1355 / 1378,
    alt: 'Marc Haeni at an overlook above the old town of Bern and the river Aare',
    pos: '10% 12%',
  },
  {
    // Curated: a place on our own journeys (Swiss Elegance, Stresa), not Lake
    // Misurina in the Dolomites (the client's list of 21 December 2026).
    src: '/images/drive/italy-lake-maggiore-isola-bella-alps.jpg',
    shape: 2560 / 1563,
    alt: 'Isola Bella and its terraced gardens on Lake Maggiore, the snow-capped Alps beyond',
    pos: '56% 50%',
  },
  {
    // Connected: a guest and a local artist together, not one person alone (the
    // user's note of 26 December 2026). Cut from the client's Journey Book.
    src: '/images/story/connected-jaipur-puppeteer.jpg',
    shape: 1019 / 1274,
    alt: 'Marc Haeni learning a puppet dance from a Rajasthani puppeteer on a rooftop in Jaipur, string puppets and a red paisley tent behind them',
  },
  {
    src: '/images/drive/switzerland-guests-grindelwald-bench.jpg',
    shape: 3840 / 2880,
    alt: 'Guests resting on a bench facing the peaks above Grindelwald',
    pos: '58% 50%',
  },
];

/**
 * Guests on the road, for the film strip. Its frames come in turn, upright,
 * landscape, square (story.css): each photograph stands where its own shape
 * does, the group in Lucerne in a landscape one, so that nobody is cut off.
 */
const ROAD: FramedPicture[] = [
  {
    src: '/images/drive/switzerland-guests-jungfraujoch.jpg',
    shape: 2880 / 3840,
    alt: 'Guests in the snow beside the Swiss flag on the Jungfraujoch',
    pos: '50% 60%',
  },
  {
    src: '/images/drive/switzerland-guests-lucerne-chapel-bridge.jpg',
    shape: 3840 / 2880,
    alt: 'A group of guests by the Chapel Bridge and Water Tower in Lucerne',
  },
  {
    src: '/images/drive/south-africa-guests-african-feast.jpg',
    shape: 3840 / 3137,
    alt: 'Guests in colorful shirts sharing a long dinner table at an African feast',
  },
  {
    src: '/images/drive/switzerland-guests-matterhorn-selfie.jpg',
    shape: 3840 / 2880,
    alt: 'Four guests smiling in front of the Matterhorn above Zermatt',
  },
  {
    src: '/images/drive/botswana-chobe-group-lunch.jpg',
    shape: 2535 / 3840,
    alt: 'Guests sharing a long lunch table under a thatched roof in Chobe, Botswana',
    pos: '50% 65%',
  },
  {
    src: '/images/drive/switzerland-guests-lavaux-vineyards.jpg',
    shape: 3840 / 2880,
    alt: 'Two guests with glasses of wine above the Lavaux vineyards and Lake Geneva',
  },
  {
    src: '/images/drive/south-africa-guests-bo-kaap.jpg',
    shape: 1600 / 1599,
    alt: 'A group of guests before a pink wall painted with BO-KAAP in rainbow letters, Cape Town',
    pos: '50% 70%',
  },
];
/** The strip's three frames on screen, in turn (story.css). */
const ROAD_FRAMES: FrameStep[][] = [
  [
    ['(min-width: 1723px)', '359px', 4 / 5],
    ['(min-width: 1046px)', '20.8vw', 4 / 5],
    [null, '218px', 4 / 5],
  ],
  [
    ['(min-width: 1689px)', '406px', 4 / 3],
    ['(min-width: 1067px)', '24vw', 4 / 3],
    [null, '256px', 4 / 3],
  ],
  [
    ['(min-width: 1746px)', '384px', 1],
    ['(min-width: 1091px)', '22vw', 1],
    [null, '240px', 1],
  ],
];
