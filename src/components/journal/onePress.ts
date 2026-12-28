import type { MouseEvent } from 'react';

/** A button whose press puts another one in its place: the second press of a
    double click would fall on that one, and is left out. */
export const onePress = (act: () => void) => (e: MouseEvent) => {
  if (e.detail < 2) act();
};
