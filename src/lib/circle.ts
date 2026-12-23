/**
 * What this browser remembers about The Circle, so the journey pages' Circle
 * pop-up is shown once and never to someone who has already joined (the
 * client's list of 21 December 2026, B7). Both are first-party browser
 * storage holding a date and nothing about the person; listed on /cookies.
 */

/** Set when the Circle pop-up has been shown: it is never shown again. */
export const CIRCLE_PROMPT_KEY = 'p2s:circle-prompt';
/** Set when a sign-up to The Circle went through, from any form. */
export const CIRCLE_JOINED_KEY = 'p2s:circle-joined';

function read(key: string): boolean {
  try {
    return window.localStorage.getItem(key) !== null;
  } catch {
    // Storage switched off: act as if it were set, so nothing is shown twice.
    return true;
  }
}

function write(key: string) {
  try {
    window.localStorage.setItem(key, new Date().toISOString());
  } catch {
    // Storage switched off: nothing to remember with.
  }
}

export const circlePromptSeen = () => read(CIRCLE_PROMPT_KEY);
export const rememberCirclePromptSeen = () => write(CIRCLE_PROMPT_KEY);
export const circleJoined = () => read(CIRCLE_JOINED_KEY);
export const rememberCircleJoined = () => write(CIRCLE_JOINED_KEY);

/**
 * The line under the journey flyer's email field: the guest joins The Circle
 * with the flyer (the client's list of 21 December 2026, B3). Shown by
 * FlyerForm; worth sending with the flyer's record of consent.
 */
export const flyerCircleLine =
  'You’ll also receive The Circle, our occasional letter. Unsubscribe at any time.';
