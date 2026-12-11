import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { WayReveal } from '@/components/experiences/WayReveal';
import type { WayPhoto, WayTone } from '@/lib/data/ways/types';
import { coverSizes, type FrameStep } from './sizes';

/** A section's place in the cascade as it arrives (kit.css reads `--i`). */
export const turn = (i: number) => ({ '--i': i }) as CSSProperties;

/** The id of a section's heading, from its place on the page. */
export const headingId = (n: number) => `wk-${n}-title`;

/** The button for a ground: ink on paper and on the pale blue, white on navy. */
export const buttonOn = (tone: WayTone = 'paper') =>
  tone === 'navy' ? 'btn btn-light' : 'btn btn-ink';

/**
 * A section of the kit: one `WayReveal` (the section arrives once, as it
 * comes on screen) on its ground, its content held to the page's measure.
 * `data-no-settle` keeps the site-wide slide-in off the content, which has
 * its own entrance.
 */
export function WaySectionFrame({
  kind,
  tone = 'paper',
  id,
  labelledBy,
  className = '',
  children,
}: {
  kind: string;
  tone?: WayTone;
  id?: string;
  labelledBy: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <WayReveal
      className={`wk-sec wk-${kind} wk-t-${tone} ${className}`.trim()}
      id={id}
      labelledBy={labelledBy}
    >
      {/* `data-tone`: on navy the focus ring is the light one (globals.css). */}
      <div className="wk-in" data-no-settle data-tone={tone === 'navy' ? 'dark' : undefined}>
        {children}
      </div>
    </WayReveal>
  );
}

/** Paragraphs of running text. */
export function WayCopy({ body, from = 0 }: { body: readonly string[]; from?: number }) {
  return body.map((paragraph, i) => (
    <p key={i} className="wk-p wk-r" style={turn(from + i)}>
      {paragraph}
    </p>
  ));
}

/**
 * A section's head: its label and headline, and where it has them its
 * paragraphs, beside the headline on a wide screen. `center` sets the head in
 * the middle, the paragraphs under the headline.
 */
export function WayHead({
  id,
  label,
  title,
  body,
  center = false,
}: {
  id: string;
  label: string;
  title: string;
  body?: readonly string[];
  center?: boolean;
}) {
  const has = Boolean(body?.length);
  return (
    <div className={`wk-head ${center ? 'wk-head-c' : ''} ${has ? 'wk-head-2' : ''}`}>
      <div className="wk-head-t">
        <p className="lab wk-r" style={turn(0)}>
          {label}
        </p>
        <h2 id={id} className="wk-r" style={turn(1)}>
          {title}
        </h2>
      </div>
      {has && (
        <div className="wk-head-b">
          <WayCopy body={body ?? []} from={2} />
        </div>
      )}
    </div>
  );
}

/**
 * A photograph in its frame. The frame's shape comes from where it stands
 * (kit.css); the photograph fills it, cropped by its `pos`. `frame` gives the
 * frame's width and shape at each screen width (sizes.ts), so the file asked
 * for is as wide as the photograph is drawn, wider than the frame where the
 * photograph is wider in shape than it.
 */
export function WayPicture({
  photo,
  frame,
  className = '',
}: {
  photo: WayPhoto;
  frame: readonly FrameStep[];
  className?: string;
}) {
  return (
    <span className={`wk-pic ${className}`.trim()}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={coverSizes(photo.src, frame)}
        className="fill photo-grade"
        style={photo.pos ? { objectPosition: photo.pos } : undefined}
      />
    </span>
  );
}
