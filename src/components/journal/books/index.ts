import type { JournalBook } from '../types';
import { adriatic } from './adriatic';
import { colombia } from './colombia';
import { india } from './india';
import { italy } from './italy';
import { japan } from './japan';
import { puertoRico } from './puerto-rico';
import { southernAfrica } from './southern-africa';
import { switzerland } from './switzerland';

/* China and Las Vegas are off the shelf for now (the client's note of
   30 December 2026); their files stay beside the others. */
export const journalBooks: JournalBook[] = [
  india,
  italy,
  adriatic,
  switzerland,
  southernAfrica,
  japan,
  colombia,
  puertoRico,
];
export { journalLetters } from './letters';
