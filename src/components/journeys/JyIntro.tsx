import Image from 'next/image';
import Link from 'next/link';
import type { Journey, JourneyFlyer } from '@/lib/content';
import { flipbook } from '@/lib/data/flipbook';
import { getMedia, type MediaKey } from '@/lib/media';
import { site } from '@/lib/site';
import { countryListOf } from './CountryLine';
import { IntroMore } from './IntroMore';
import './journey-editorial.css';
import './jy-top.css';

/* The overview of a journey’s page (see JourneyEditorial.tsx for the page as a whole). */

/** Bespoke Private Travel's own page: where "Learn More" leads (the client's review of 9 December 2026). */
const PRIVATE_PAGE = '/experiences/private';

/** A headline longer than this is set a size smaller, so it keeps to three lines. */
const LONG_TITLE = 44;

/** The overview's pictures: one alone, two, three or four in one tidy group, or six in two rows of three. */
const picsOf = (keys: readonly MediaKey[]) => {
  const all = keys.map((k) => getMedia(k)).filter((m) => m.src);
  return all.slice(0, all.length >= 6 ? 6 : 4);
};

/**
 * The pictures' `sizes`, by how many share the figures' column (all but the
 * gutters up to 800px, about 36vw above; jy-top.css): one alone spans it,
 * two stand two across, three or six three across, and four two by two
 * (four across where the one column is 36rem or more, from about 618px up
 * to 800px).
 */
const sizesOf = (n: number) =>
  n === 1
    ? '(max-width: 800px) 94vw, 37vw'
    : n === 3 || n === 6
      ? '(max-width: 800px) 31vw, 13vw'
      : n === 4
        ? '(max-width: 617px) 46vw, (max-width: 800px) 23vw, 19vw'
        : '(max-width: 800px) 46vw, 19vw';

/**
 * A note's paragraphs: one string for each (`quote: ['…', '…']`), or, in a
 * single string, a blank line between them.
 */
const parasOf = (text: string | string[]) =>
  [text]
    .flat()
    .flatMap((t) => t.split(/\n\s*\n/))
    .map((p) => p.trim())
    .filter(Boolean);

/* -- 2. Overview: the journey in a line, Marc's note and its highlights ------- */

export function JyIntro({ journey, flyer }: { journey: Journey; flyer: JourneyFlyer }) {
  const stays = flyer.parts.flatMap((p) => p.stays);
  /* The heading: the journey's own headline (`introTitle`) where it has one.
     Else the Journey Book's line, or the lead where the hero already shows the
     journey's own line (flyer.tagline), so the two never repeat each other. */
  const tagline = flyer.tagline ? journey.lead : (flipbook[journey.slug]?.tagline ?? journey.lead);
  const title = flyer.introTitle ?? tagline;
  const highlights = flyer.highlights ?? [];
  /* Marc's introduction, where he has written one, opens the overview in
     place of the blurb: its first paragraph as the standfirst, the rest as
     body text, before the highlights. */
  const [lede, ...more] = flyer.intro?.length ? flyer.intro : [journey.blurb];
  /* Marc's note, on every journey that has one, in one or two paragraphs. */
  const note = flyer.marcNote ? parasOf(flyer.marcNote.quote) : [];
  const pics = picsOf(flyer.introPhotos ?? []);
  /* Days, stays and countries: no nights (the client's review of 9 December
     2026), each label in the singular for one, as the hero's facts. */
  const countries = countryListOf(journey.country).length;
  const slept = stays.filter((s) => s.nights).length;
  const nums: [number, string][] = [
    [journey.days, journey.days === 1 ? 'Day' : 'Days'],
    [slept, slept === 1 ? 'Stay' : 'Stays'],
    [countries, countries === 1 ? 'Country' : 'Countries'],
  ];
  const both = highlights.length > 0 && note.length > 0;

  return (
    <section className="jy intro" id="overview" aria-labelledby="jy-intro-h">
      <div className="ov-head">
        {/* The lead beside the label, unless the heading is the lead itself. */}
        <p className="lab">
          {title === journey.lead ? 'The journey' : `The journey · ${journey.lead}`}
        </p>
        <h2 id="jy-intro-h" className={title.length > LONG_TITLE ? 'long' : undefined}>
          {title}
        </h2>
      </div>
      {/* A long introduction keeps the figures beside it as it is read. */}
      <div className={more.length > 1 ? 'ov-body long' : 'ov-body'}>
        {more.length > 0 || flyer.introNote ? (
          <div className="ov-intro">
            <p className="it">{lede}</p>
            {/* The rest under a "Read more" where it runs long (IntroMore). */}
            {more.length > 0 && <IntroMore paras={more} />}
            {/* Marc's line under the introduction: set apart, never folded. */}
            {flyer.introNote && <IntroNote note={flyer.introNote} />}
          </div>
        ) : (
          <p className="it">{lede}</p>
        )}
        <div className={pics.length > 0 ? 'side has-pics' : 'side'}>
          <dl className="nums">
            {nums.map(([n, k]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>
          {/* The journey's places in a few photographs: the same size, on one
              grid, none over another. */}
          {pics.length > 0 && (
            <ul className="ov-pics" data-n={pics.length}>
              {pics.map((m) => (
                <li key={m.src}>
                  <Image
                    src={m.src!}
                    alt={m.alt ?? ''}
                    fill
                    sizes={sizesOf(pics.length)}
                    style={m.pos ? { objectPosition: m.pos } : undefined}
                  />
                </li>
              ))}
            </ul>
          )}
          {/* Under the journey's figures and pictures. The floating "Connect
              with our team" steps aside rather than cover its link
              (`data-fab-clear`). */}
          <div className="priv" data-fab-clear>
            <p>Want to take this journey privately?</p>
            <Link className="priv-go" href={PRIVATE_PAGE}>
              Learn More<span className="sr-only"> about taking this journey privately</span>
              <Arrow />
            </Link>
          </div>
        </div>
      </div>

      {/* Marc's note first, then the Journey Highlights, on every screen (the
          client's review of December 2026: the note is 2.3, the highlights
          2.4); side by side on a laptop, the note on the left. */}
      {(highlights.length > 0 || note.length > 0) && (
        <div className={both ? 'ov-more' : 'ov-more solo'}>
          {note.length > 0 && (
            <figure className={note.join(' ').length > 320 ? 'note long' : 'note'}>
              <p className="lab">A note from Marc</p>
              <span className="qm" aria-hidden>
                “
              </span>
              <blockquote>
                {note.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </blockquote>
              <figcaption>
                <span className="pic">
                  <Image
                    src="/brand/marc.webp"
                    alt=""
                    width={1150}
                    height={1400}
                    sizes="(max-width: 600px) 84px, 96px"
                  />
                </span>
                <span className="who">
                  <b>{site.founder.name}</b>
                  {site.founder.role}, {site.name}
                </span>
              </figcaption>
            </figure>
          )}
          {highlights.length > 0 && (
            <section className="hl" aria-labelledby="jy-hl-h">
              <h3 id="jy-hl-h">Journey Highlights</h3>
              <ul>
                {highlights.map((h) => (
                  <li key={h}>
                    <Star />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </section>
  );
}

/**
 * Marc's line under the introduction (`flyer.introNote`): how this journey
 * combines with another, or extends (his review of 9 December 2026,
 * paragraphs 1156 and 1993). Set apart from the introduction and outside its
 * fold, a step quieter (jy-top.css). The words `link.words`, where they
 * stand in the line, link to `link.href`: an in-page section ("#extension")
 * is a plain anchor, so the menu bar lands it just under itself (JourneyTabs),
 * gliding there unless the reader asks for less motion (globals.css);
 * another page is a Next.js link.
 */
function IntroNote({ note }: { note: NonNullable<JourneyFlyer['introNote']> }) {
  const link = note.link;
  const at = link ? note.text.indexOf(link.words) : -1;
  if (!link || at < 0) {
    if (link && process.env.NODE_ENV !== 'production')
      console.error(
        `[peaks2shores] introNote: the words "${link.words}" are not in its text; shown without a link.`,
      );
    return <p className="ov-note">{note.text}</p>;
  }
  const words = link.href.startsWith('/') ? (
    <Link href={link.href}>{link.words}</Link>
  ) : (
    <a href={link.href}>{link.words}</a>
  );
  return (
    <p className="ov-note">
      {note.text.slice(0, at)}
      {words}
      {note.text.slice(at + link.words.length)}
    </p>
  );
}

/** A highlight's mark: a fine star, drawn in line like the site's other icons. */
function Star() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path d="M12 3.5l2.5 5.4 5.9.7-4.4 4 1.2 5.9L12 16.6l-5.2 2.9 1.2-5.9-4.4-4 5.9-.7z" />
    </svg>
  );
}

/** The arrow on "Learn More". */
function Arrow() {
  return (
    <svg className="ar" viewBox="0 0 24 24" aria-hidden>
      <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />
    </svg>
  );
}
