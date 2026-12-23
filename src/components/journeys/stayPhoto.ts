/**
 * How wide a stay's photograph is drawn (the stay's head, container `jrt` in
 * itinerary.css), for the browser to choose its file by:
 * - from 1024px, the column down the right, drawn to the head's height and
 *   cropped to it: `wide`, about 260px for a stay and 440px for an optional
 *   extension, whose column runs down its whole entry;
 * - beside the small map (600-767px) and on a phone held sideways, across
 *   the narrow column;
 * - on a phone held upright, across the column, whole at 3:2;
 * - elsewhere (a tablet from 768px), the small square at the top right.
 */
export const stayPhotoSizes = (wide: number) =>
  `(min-width: 1024px) ${wide}px, (min-width: 600px) and (max-width: 767.98px) 36vw, (max-width: 599.98px) and (orientation: landscape) 36vw, (max-width: 599.98px) 84vw, 7rem`;
