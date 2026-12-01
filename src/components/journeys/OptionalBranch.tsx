import { Fragment } from 'react';
import Image from 'next/image';
import { stayPhotoSizes } from './stayPhoto';

/**
 * An optional extension on the itinerary's timeline, after the journey's own
 * last day (RouteLive's "End of the journey"): a dashed branch, a dashed
 * ring and an "Optional" tab, so its days never read as more of the
 * journey's (the owner's brief of 30 November 2026: La Dolce Vita's Rome
 * days 10-13 had followed its own day 10 as if they were the journey's).
 * It is laid out as a stay is: what it adds, its title, its days (or its
 * places) in brief, a link down to its section, and its photograph. The link
 * is stretched over the whole of it. Drawn on the server.
 *
 * An optional journey travelled before this one (`pre`: Swiss Elegance,
 * before Italy Uncovered) opens the timeline instead, above the first stay,
 * and its dashed line runs down into that stay's node.
 */
export function OptionalBranch({
  href,
  pre = false,
  when,
  title,
  note,
  days,
  places,
  photo,
}: {
  /** Its section on the page: "#rome-extension", "#extension". */
  href: string;
  /** Travelled before the journey, so drawn above its first stay. */
  pre?: boolean;
  /**
   * "Days 10–13 · Rome · 3 nights", or what it adds. It wraps only after a
   * "·", so "Adds 8 nights ·" / "21 days in all", never "21 days" / "in all".
   */
  when: string;
  title: string;
  /** A line under the title: "Adds 3 nights · 13 days in all". */
  note?: string;
  /** Its days in brief: each one's number and title. */
  days?: { n: number; title: string }[];
  /** Or the places it travels, in order. */
  places?: string[];
  photo?: { src: string; alt: string };
}) {
  return (
    <div className={pre ? 'jr-opt pre' : 'jr-opt'}>
      <span className="jr-node" aria-hidden />
      <div className="jr-top">
        <div className="jr-grid">
          <div className="jr-hd">
            <p className="jr-name">
              <span className="jr-tag">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  aria-hidden
                  focusable="false"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Optional
              </span>
            </p>
            <p className="when">
              {when.split(' · ').map((part, i) => (
                <Fragment key={part}>
                  {i > 0 && ' · '}
                  <span>{part}</span>
                </Fragment>
              ))}
            </p>
          </div>
          <h3 className="tl">{title}</h3>
          {note && <p className="jr-note">{note}</p>}
          {days && days.length > 0 && (
            <ol className="jr-brief">
              {days.map((d) => (
                <li key={d.n}>
                  <span className="dn">Day {d.n}</span>
                  <span>{d.title}</span>
                </li>
              ))}
            </ol>
          )}
          {!days?.length && places && places.length > 0 && (
            <ul className="jr-places">
              {places.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
          <a className="jr-go" href={href}>
            See the extension<span className="sr-only">: {title}</span>
            <span className="ar" aria-hidden>
              ↓
            </span>
          </a>
          {photo && (
            <span className="ph">
              <Image src={photo.src} alt={photo.alt} fill sizes={stayPhotoSizes(440)} />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
