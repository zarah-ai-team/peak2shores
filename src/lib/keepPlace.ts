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

export function keepPlace(by: number) {
  if (Math.abs(by) < 1) return;
  until = performance.now() + 250;
  window.scrollBy({ top: by, behavior: 'instant' });
}

export const keepingPlace = () => performance.now() < until;
