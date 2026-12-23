/**
 * When the four pillars share one pinned stage on the Experiences page
 * (PillarStage; art.css, section 03): a laptop's window or larger, a mouse or
 * a trackpad, motion welcome and the script running. Everywhere else (a
 * phone, a tablet, a low window, less motion, no script, a browser that does
 * not know `scripting`) the four follow one another down the page, each whole.
 *
 * art.css asks the same question, word for word, so the page is laid out right
 * from its first paint and nothing moves when the script arrives: change both.
 * In em, so a reader's larger letters count as a smaller window. In a file of
 * its own because the page, a server component, asks it too (its photographs'
 * `sizes`).
 */
export const STAGE_LIVE =
  '(min-width: 68.75em) and (min-height: 37.5em) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (scripting: enabled)';
