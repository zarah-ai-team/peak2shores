import Image from 'next/image';
import type { FrameStep } from '@/components/experiences/kit/sizes';

/** A photograph on the page: its file, what it shows, and where a frame crops it. */
export type StoryPicture = {
  src: string;
  alt: string;
  /** CSS object-position; the middle, or what story.css gives the frame, where it is left out. */
  pos?: string;
};

/** A photograph for a frame that crops it: `shape` is the file's width over its height. */
export type FramedPicture = StoryPicture & { shape: number };

/**
 * The `sizes` of a photograph that covers its frame: one wider in shape than
 * its frame is drawn as tall as the frame, so wider than it, and the file
 * asked for has to be as wide as it is drawn. `frame` gives the frame's width
 * and shape at each screen width.
 */
export function framedSizes({ shape }: FramedPicture, frame: readonly FrameStep[]): string {
  return frame
    .map(([media, width, ratio]) => {
      const drawn = `calc(${width} * ${Math.max(1, shape / ratio).toFixed(2)})`;
      return media ? `${media} ${drawn}` : drawn;
    })
    .join(', ');
}

/** A photograph in its frame, whose shape comes from where it stands (story.css). */
export function StoryPhoto({
  photo,
  frame,
}: {
  photo: FramedPicture;
  frame: readonly FrameStep[];
}) {
  const { src, alt, pos } = photo;
  return (
    <span className="st-pic">
      <Image
        src={src}
        alt={alt}
        fill
        sizes={framedSizes(photo, frame)}
        className="fill photo-grade"
        style={pos ? { objectPosition: pos } : undefined}
      />
    </span>
  );
}
