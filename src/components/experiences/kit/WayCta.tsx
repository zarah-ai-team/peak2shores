import Image from 'next/image';
import Link from 'next/link';
import { WayReveal } from '@/components/experiences/WayReveal';
import { CLOSING } from '@/lib/data/ways/shared';
import type { WayCtaSection } from '@/lib/data/ways/types';
import { site } from '@/lib/site';
import { turn } from './parts';
import { coverSizes, type FrameStep } from './sizes';

/** The photograph's frame on screen (kit.css): the band's upper part, from edge to edge. */
const BAND: FrameStep[] = [
  ['(min-width: 901px)', '100vw', 2],
  ['(min-width: 641px)', '100vw', 1.5],
  [null, '100vw', 1.2],
];

/**
 * The closing band, the same on every kit page: on navy, centred, the label,
 * the headline, two short paragraphs, the page's own button, then "Connect
 * with Our Team" (a link to the team's form) standing over the telephone
 * number and the email address, which come from site.ts. Where the page has a
 * photograph for it (`photo`), that stands first, from edge to edge and clear
 * of the words, which follow under it.
 *
 * `data-fab-away`: the floating "Connect with our team" steps aside while
 * the band is on screen, as it does for the footer below it.
 */
export function WayCta({ section }: { section: WayCtaSection }) {
  const { photo } = section;
  return (
    <WayReveal className={photo ? 'wk-cta wk-cta-ph' : 'wk-cta'} labelledBy="wk-cta-title">
      {photo && (
        <div className="wk-cta-view" data-no-settle>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={coverSizes(photo.src, BAND)}
            className="fill photo-grade"
            style={photo.pos ? { objectPosition: photo.pos } : undefined}
          />
        </div>
      )}
      <div className="wk-cta-in" data-fab-away data-no-settle data-tone="dark" data-ends-dark>
        <p className="lab wk-r" style={turn(0)}>
          {section.label ?? CLOSING.label}
        </p>
        <h2 id="wk-cta-title" className="wk-r" style={turn(1)}>
          {section.title ?? CLOSING.title}
        </h2>
        <div className="wk-cta-copy">
          {section.body.map((paragraph, i) => (
            <p key={i} className="wk-p wk-r" style={turn(i + 2)}>
              {paragraph}
            </p>
          ))}
        </div>
        <p className="wk-cta-go wk-r" style={turn(4)}>
          <Link className="btn btn-line" href={section.button.href}>
            {section.button.label}
          </Link>
        </p>
        <div className="wk-cta-reach wk-r" style={turn(5)}>
          <p className="wk-cta-team">
            <Link href={CLOSING.connect.href}>{CLOSING.connect.label}</Link>
          </p>
          <p className="wk-cta-lines">
            {site.phone && site.phoneHref && (
              <>
                <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
                <span aria-hidden className="wk-bar" />
              </>
            )}
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </div>
    </WayReveal>
  );
}
