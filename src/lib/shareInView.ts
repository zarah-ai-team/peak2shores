/**
 * How much of a part has to be in view for it to arrive: `share` of it, or as
 * much as fills a quarter of the screen where that is less. A long part on a
 * low screen never shows its share all at once: on a phone held sideways a
 * whole section waited for good, and its place stayed empty.
 */
export const shareInView = (part: HTMLElement, share: number) =>
  Math.min(share, window.innerHeight / 4 / part.offsetHeight);
