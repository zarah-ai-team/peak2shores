import Image from 'next/image';
import Link from 'next/link';
import '@/components/home/home.css';
import '@/components/experiences/art.css';
import { Cinema } from '@/components/experiences/Cinema';
import { WayReveal } from '@/components/experiences/WayReveal';
import { PILLARS, PillarSymbol, isPillar } from '@/components/ui/PillarSymbol';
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
 *   01 the opening — a full-bleed film under Marc's headline and subline ·
 *   02 his introduction, and the four pillars' symbols as an index ·
 *   03 the four pillars, of equal weight, one chapter each on the navy: its
 *      symbol, its name, Marc's line, and its imagery — a photograph from the
 *      journeys, a short film and one more photograph — the side alternating ·
 *   04 the ways to travel, each leading to its own page ·
 *   05 the way on: the journeys, or a conversation.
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
      {/* 01 — The opening. */}
      <section data-hero aria-labelledby="xa-title" className="xa-hero">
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
          <p className="lab eb">
            <i />
            Experiences
            <i />
          </p>
          <h1 id="xa-title">{experiencesIntro.headline}</h1>
          <p className="sub">{experiencesIntro.subline}</p>
        </div>
        <a className="down" href="#xa-intro" aria-label="Read on">
          <span />
        </a>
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

      {/* 03 — The four pillars, of equal weight. */}
      <div className="xa-pillars">
        {pillars.map((x, i) => {
          const pillar = isPillar(x.slug) ? x.slug : 'taste';
          return (
            <WayReveal
              key={x.slug}
              id={x.slug}
              className={`xa-ch ${i % 2 ? 'flip' : ''}`}
              labelledBy={`${x.slug}-title`}
            >
              {/* `data-no-settle`: the chapter has its own entrance (art.css),
                  so the site's scroll slide-in leaves its two halves alone. */}
              <div className="xa-txt" data-no-settle>
                <p className="xa-n" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                  <span>/ {String(pillars.length).padStart(2, '0')}</span>
                </p>
                <PillarSymbol pillar={pillar} size="100%" weight={0.9} className="xa-sym" />
                <h2 id={`${x.slug}-title`}>{x.title}</h2>
                <p className="xa-line">{x.body}</p>
              </div>
              <div className="xa-media" data-no-settle>
                <Photo photo={x.lead} className="xa-lead" sizes={LEAD_SIZES} />
                <figure className="xa-film">
                  <div className="pic">
                    <Cinema
                      still={x.film.still}
                      alt={x.film.alt}
                      video={x.film.src}
                      sizes={PHOTO_SIZES}
                    />
                  </div>
                </figure>
                <Photo photo={x.photo} className="xa-photo" sizes={PHOTO_SIZES} />
              </div>
            </WayReveal>
          );
        })}
      </div>

      {/* 04 — The ways to travel, each with its own page. */}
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
        <ul className="xa-wlist">
          {travel.map((w) => (
            <li key={w.slug}>
              <Link href={`/experiences/${w.slug}`} className="xa-way">
                <span className="pic">
                  {w.img && (
                    <Image
                      src={w.img}
                      // The link's own words name it; the photograph is its mood.
                      alt=""
                      fill
                      sizes="(min-width: 1100px) 26rem, (min-width: 641px) 46vw, 7.5rem"
                      className="fill photo-grade"
                      style={w.pos ? { objectPosition: w.pos } : undefined}
                    />
                  )}
                </span>
                <span className="t">{w.title}</span>
                <span className="f">{w.body}</span>
                <span className="go" aria-hidden>
                  Discover <span>→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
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

/* The lead is about a quarter of a laptop's width (capped with the page's
   measure), half a tablet's and the whole of a phone's; the film and the
   second photograph about two-thirds of the lead on a laptop or a tablet,
   half a phone's width. */
const LEAD_SIZES =
  '(min-width: 1888px) 30rem, (min-width: 1100px) 26vw, (min-width: 641px) 56vw, 92vw';
const PHOTO_SIZES =
  '(min-width: 1888px) 20rem, (min-width: 1100px) 17vw, (min-width: 641px) 36vw, 46vw';

function Photo({
  photo,
  className,
  sizes,
}: {
  photo: ExperiencePhoto;
  className: string;
  sizes: string;
}) {
  return (
    <figure className={className}>
      <div className="pic">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          className="fill photo-grade"
          style={photo.pos ? { objectPosition: photo.pos } : undefined}
        />
      </div>
      {photo.place && <figcaption>{photo.place}</figcaption>}
    </figure>
  );
}
