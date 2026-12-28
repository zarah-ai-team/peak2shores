import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { coverSizes, type FrameStep } from '@/components/experiences/kit/sizes';
import { Tied } from '@/components/ui/Tied';
import type { Journey, JourneyFlyer } from '@/lib/content';
import { flipbook } from '@/lib/data/flipbook';
import { getMedia, type MediaKey } from '@/lib/media';
import { site } from '@/lib/site';
import { countryListOf } from './CountryLine';
import { IntroMore } from './IntroMore';
import './journey-editorial.css';
import './jy-top.css';

/* "The journey", the overview of a journey’s page (see JourneyEditorial.tsx for the page as a whole). */

/** Bespoke Private Travel's own page: where "Learn More" leads (the client's review of 9 December 2026). */
const PRIVATE_PAGE = '/experiences/private';

/** A headline longer than this is set a size smaller, so it keeps to three lines. */
const LONG_TITLE = 44;

/**
 * Beside Marc's note on a laptop, an introduction of up to this many
 * paragraphs after its opening one shows whole, without "Read the full
 * introduction": folded, it would end well above the note's card beside it.
 * A longer one keeps its fold there and shows one more paragraph before it;
 * every one folds on a phone as before.
 */
const WHOLE_BESIDE_NOTE = 3;

/** The overview's pictures, one to six in one tidy group. */
const picsOf = (keys: readonly MediaKey[]) =>
  keys
    .map((k) => getMedia(k))
    .filter((m) => m.src)
    .slice(0, 6);

/**
 * A picture's frame on a phone (up to 617px, jy-top.css), where the group is
 * a collage of its own: the first across the page at 4:3 and, of four or six,
 * the fourth at 3:2; the others two side by side, square (of five, the four
 * after the first), or upright where there are two or three in all.
 */
const phoneFrame = (n: number, i: number): FrameStep => {
  const across = n !== 2 && (i === 0 || ((n === 4 || n === 6) && i === 3));
  if (across) return ['(max-width: 617px)', '94vw', i === 0 ? 4 / 3 : 3 / 2];
  return ['(max-width: 617px)', '46vw', n < 4 ? 4 / 5 : 1];
};

/**
 * A picture's frame in the wide collage (from 801px, jy-top.css), a third as
 * tall as it is wide: one alone spans it. Of two to six the first is as wide
 * as the text's left column, and the others stand under its right one: the
 * second of two on its own, two upright of three, two above one wide of four,
 * two over two of five, three above a wide and a small one of six.
 */
const collageFrame = (n: number, i: number): FrameStep => {
  if (n === 1) return [null, '94vw', 3];
  if (i === 0) return [null, '55vw', 1.75];
  if (n === 2) return [null, '38vw', 1.22];
  if (n === 3) return [null, '19vw', 0.6];
  if (n === 6) return i === 4 ? [null, '26vw', 1.65] : [null, '13vw', 0.8];
  return n === 4 && i === 3 ? [null, '38vw', 2.5] : [null, '19vw', 1.22];
};

/**
 * A picture's `sizes`, by how many make the group and where it stands in it
 * (jy-top.css). The group runs the page's width, all but the gutters. On a
 * phone it is a collage of its own (phoneFrame). From 618px to 800px it is an
 * even grid: one alone spans it, two stand two across, three or six three
 * across, and four four across; five are the wide collage already. From 801px
 * it is the wide collage (collageFrame).
 */
const sizesOf = (src: string, n: number, i: number) => {
  const phone = coverSizes(src, [phoneFrame(n, i)]);
  const grid =
    n === 1
      ? '(max-width: 800px) 94vw'
      : n === 3 || n === 6
        ? '(max-width: 800px) 31vw'
        : n === 4 || (n === 5 && i > 0)
          ? '(max-width: 800px) 23vw'
          : '(max-width: 800px) 46vw';
  return `${phone}, ${grid}, ${coverSizes(src, [collageFrame(n, i)])}`;
};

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

/* -- 2. The journey: its introduction, figures, Marc's note and pictures -------
   Arranged as the client's wireframe "Marc's new structure" (December 2026,
   section 2). On a laptop two columns: on the left the label, the headline,
   the introduction and the line on combining the journey; on the right the
   three figures, Marc's note as a card with his portrait beside his words,
   and the private-travel line. Under both, across the page, the journey's
   pictures as one collage. On a phone the same pieces in that order, one
   under the other. The Journey Highlights are a section of their own after
   this one (JyHighlights.tsx). The section keeps its address, #overview. */

export function JyIntro({ journey, flyer }: { journey: Journey; flyer: JourneyFlyer }) {
  const stays = flyer.parts.flatMap((p) => p.stays);
  /* The heading: the journey's own headline (`introTitle`) where it has one.
     Else the Journey Book's line, or the lead where the hero already shows the
     journey's own line (flyer.tagline), so the two never repeat each other. */
  const tagline = flyer.tagline ? journey.lead : (flipbook[journey.slug]?.tagline ?? journey.lead);
  const title = flyer.introTitle ?? tagline;
  /* Marc's introduction, where he has written one, opens the overview in
     place of the blurb: its first paragraph as the standfirst, the rest as
     body text. */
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

  return (
    <section className="jy intro" id="overview" aria-labelledby="jy-intro-h">
      {/* A long introduction keeps the figures beside it as it is read. */}
      <div className={more.length > 1 ? 'ov-body long' : 'ov-body'}>
        {/* The left column: the label, the headline, the introduction and
            the line on combining the journey. */}
        <div className="ov-main">
          <div className="ov-head">
            {/* The lead beside the label, unless the heading is the lead itself. */}
            <p className="lab">
              {title === journey.lead ? 'The journey' : `The journey · ${journey.lead}`}
            </p>
            <h2 id="jy-intro-h" className={title.length > LONG_TITLE ? 'long' : undefined}>
              {title}
            </h2>
          </div>
          {more.length > 0 || flyer.introNote ? (
            <div className="ov-intro">
              <p className="it">{lede}</p>
              {/* The rest under a "Read more" where it runs long (IntroMore);
                  beside Marc's note on a laptop it shows whole, or, a long
                  one, a paragraph more before the fold, so the two columns
                  end closer together. */}
              {more.length > 0 && (
                <IntroMore
                  paras={more}
                  wide={
                    note.length === 0
                      ? undefined
                      : more.length <= WHOLE_BESIDE_NOTE
                        ? 'whole'
                        : 'more'
                  }
                />
              )}
              {/* Marc's line under the introduction: set apart, never folded. */}
              {flyer.introNote && <IntroNote note={flyer.introNote} />}
            </div>
          ) : (
            <p className="it">{lede}</p>
          )}
        </div>
        {/* The right column: the figures, Marc's note, the private-travel line. */}
        <div className={note.length > 0 ? 'side has-note' : 'side'}>
          <dl className="nums">
            {nums.map(([n, k]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>
          {/* A note from Marc, on every journey that has one: a card, his
              portrait on the left and beside it the label, his words and his
              name (in a narrow card the portrait stands beside his name,
              under the words; jy-top.css). */}
          {note.length > 0 && (
            <figure className={note.join(' ').length > 320 ? 'note long' : 'note'}>
              <span className="pic">
                <Image src="/brand/marc.webp" alt="" width={1150} height={1400} sizes="104px" />
              </span>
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
                <span className="who">
                  <b>{site.founder.name}</b>
                  {site.founder.role}, {site.name}
                </span>
              </figcaption>
            </figure>
          )}
          {/* Under the figures and the note. The floating "Connect with our
              team" steps aside rather than cover its link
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

      {/* The journey's places in a few photographs, across the page under
          both columns: one collage with even gaps and straight outer edges
          (jy-top.css). */}
      {pics.length > 0 && (
        <ul className="ov-pics" data-n={pics.length}>
          {pics.map((m, i) => (
            <li key={m.src}>
              <Image
                src={m.src!}
                alt={m.alt ?? ''}
                fill
                sizes={sizesOf(m.src!, pics.length, i)}
                // Where its crop centres (jy-top.css), and where it does in a
                // small square frame on a phone.
                style={{ '--pos': m.pos, '--pos-narrow': m.posNarrow } as CSSProperties}
              />
            </li>
          ))}
        </ul>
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
    <Link href={link.href}>
      <Tied>{link.words}</Tied>
    </Link>
  ) : (
    <a href={link.href}>
      <Tied>{link.words}</Tied>
    </a>
  );
  return (
    <p className="ov-note">
      {note.text.slice(0, at)}
      {words}
      {note.text.slice(at + link.words.length)}
    </p>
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
