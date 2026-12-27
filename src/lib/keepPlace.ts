/**
 * Keeping the reader's place when something above them folds away: "Show
 * less" under a day (DayFold) or under the introduction (IntroMore), or a stay
 * closing above the one just chosen (RouteLive). The page moves by what was
 * lost, so what they pressed stays where they pressed it.
 *
 * Such a move is not the reader scrolling, so for a moment the header keeps
 * its state (Header.tsx asks `keepingPlace`): it does not drop back in over
 * what was pressed, nor bring the map that rides under it on a phone down
 * with it.
 */
let until = 0;

/**
 * The page is about to be moved, not scrolled: the header keeps its state.
 * For a move made elsewhere (the pillars' stage on the Experiences page).
 */
export function holdHeader() {
  until = performance.now() + 250;
}

/**
 * The wheel's glide (SmoothScroll) runs on for a second or so. It ends here: it
 * would take the page on from where it was, and undo the move.
 */
const endGlide = () => window.dispatchEvent(new Event('p2s:scroll-halt'));

export function keepPlace(by: number) {
  if (Math.abs(by) < 1) return;
  holdHeader();
  endGlide();
  window.scrollBy({ top: by, behavior: 'instant' });
}

/** Brings something out of sight to the reader, at once: under the header and the page's menu. */
export function bringUp(el: Element) {
  holdHeader();
  endGlide();
  el.scrollIntoView({ block: 'start', behavior: 'instant' });
}

export const keepingPlace = () => performance.now() < until;
