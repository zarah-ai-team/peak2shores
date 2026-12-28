import Image from 'next/image';
import { createContext, useContext, type CSSProperties } from 'react';
import type { JImg } from './types';

/** When a page's photographs are asked for: as the reader comes near them, at
    once, or ahead of the reader (a phone's next page, BookView), after all
    that is on the screen. */
export const PhotosWanted = createContext<'near' | 'now' | 'ahead'>('near');

/**
 * A journal photograph filling its frame (the frame is positioned and sized by
 * journal.css). Where the file is the site's own larger copy of a photograph
 * the concept cropped, `pos` and `zoom` show the concept's crop; a backdrop
 * marked `blur` is softened here rather than shipped as a blurred file.
 */
export function JImage({
  img,
  sizes,
  className = '',
  priority = false,
}: {
  img: JImg;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const wanted = useContext(PhotosWanted);
  const style: CSSProperties = {};
  if (img.pos) style.objectPosition = img.pos;
  if (img.zoom) {
    style.transform = `scale(${img.zoom})`;
    style.transformOrigin = img.origin ?? '50% 50%';
  }
  // A zoomed crop is drawn `zoom` times larger than its frame, so the file is
  // asked for at that size: each length in `sizes` is scaled (the media
  // conditions are not), or the crop would be a small file stretched.
  const z = img.zoom && img.zoom > 1 ? img.zoom : 1;
  const want =
    z === 1
      ? sizes
      : sizes
          .split(',')
          .map((part) =>
            part.replace(
              /(\d+(?:\.\d+)?)(px|vw)\s*$/,
              (_, n: string, unit: string) => `${Math.ceil(Number(n) * z)}${unit}`,
            ),
          )
          .join(',');
  return (
    <Image
      src={img.src}
      alt={img.alt}
      fill
      sizes={want}
      priority={priority}
      loading={wanted === 'near' ? undefined : 'eager'}
      fetchPriority={wanted === 'ahead' ? 'low' : undefined}
      draggable={false}
      className={`jb-img${img.blur ? ' jb-img-blur' : ''} ${className}`}
      style={style}
    />
  );
}
