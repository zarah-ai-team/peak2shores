import { FILE_RATIO } from './ratios';

/**
 * The `sizes` of a photograph that covers its frame (object-fit: cover).
 *
 * A photograph wider in shape than its frame is drawn as tall as the frame
 * and wider than it: a 3:2 photograph in an upright 4:5 frame is drawn almost
 * twice the frame's width. A `sizes` that gives only the frame's width has
 * the browser fetch a file that narrow, which is then shown enlarged and
 * soft. So each frame is described by its width and its shape at each
 * screen width, and the width asked for is the frame's width times the
 * photograph's shape over the frame's, where the photograph is the wider of
 * the two. A frame its photograph fits asks for the frame's width, as before.
 */

/** A frame's width: a length in px or in vw, as a `sizes` value has it. */
export type FrameWidth = `${number}px` | `${number}vw`;

/**
 * A frame at one range of screen widths: the media condition that starts
 * the range (`null` for the last, which takes every other screen), the
 * frame's width there and its shape there (width over height).
 */
export type FrameStep = readonly [media: string | null, width: FrameWidth, ratio: number];

/** A photograph file's width over its height; 3:2 for a file not in the list. */
export function fileRatio(src: string): number {
  return FILE_RATIO[src] ?? 3 / 2;
}

/** The same widths, every one in a frame of one shape. */
export function frameOf(
  ratio: number,
  widths: readonly (readonly [media: string | null, width: FrameWidth])[],
): FrameStep[] {
  return widths.map(([media, width]) => [media, width, ratio] as const);
}

/**
 * `width` times `k`, rounded up, to the pixel or to a tenth of a vw:
 * `320px` × 1.875 is `600px`, `50vw` × 1.087 is `54.4vw`. A photograph
 * within 3% of its frame's shape keeps the frame's width (a 1.503 file in a
 * 3:2 frame is drawn 0.2% wider, not worth the next file up).
 */
function times(width: FrameWidth, k: number): string {
  if (k <= 1.03) return width;
  const unit = width.slice(-2);
  const step = unit === 'vw' ? 10 : 1;
  return `${Math.ceil(parseFloat(width) * k * step) / step}${unit}`;
}

/** The `sizes` of the photograph `src` covering a frame described by `steps`. */
export function coverSizes(src: string, steps: readonly FrameStep[]): string {
  const shape = fileRatio(src);
  return steps
    .map(([media, width, ratio]) => {
      const drawn = times(width, shape / ratio);
      return media ? `${media} ${drawn}` : drawn;
    })
    .join(', ');
}

/**
 * The `sizes` of an opening's photograph (`.xp-hero`, hero.css): the
 * opening is the screen's width and the screen's height held between 620px
 * (528px on an upright phone) and 1000px (on a phone held sideways, the
 * screen's height). Where the
 * screen is narrower in shape than the photograph (an upright phone or
 * tablet) the photograph is drawn as tall as the opening, so as wide as that
 * height times its shape, two or three times the screen's width on a phone.
 *
 * A phone with three dots to a pixel would so ask for the largest file there
 * is (1.2 to 1.8 MB), and show its opening dark until it had come. Two dots
 * to a pixel are as sharp to the eye there, under the shade: about a third of
 * the weight.
 */
export function heroSizes(src: string): string {
  const shape = fileRatio(src);
  // The photograph's shape as a media query's ratio, and its width at a height.
  const ratio = `${Math.round(shape * 1000)}/1000`;
  const at = (height: number) => `${Math.ceil(height * shape)}px`;
  const tall = `${Math.ceil(shape * 100)}vh`;
  return [
    `(max-width: 640px) and (orientation: portrait) and (min-resolution: 2.5dppx) ${Math.ceil(shape * 67)}vh`,
    `(orientation: landscape) and (max-height: 500px) and (max-aspect-ratio: ${ratio}) ${tall}`,
    '(orientation: landscape) and (max-height: 500px) 100vw',
    `(max-height: 620px) and (max-width: ${at(620)}) ${at(620)}`,
    `(min-height: 1000px) and (max-width: ${at(1000)}) ${at(1000)}`,
    `(max-aspect-ratio: ${ratio}) ${tall}`,
    '100vw',
  ].join(', ');
}
