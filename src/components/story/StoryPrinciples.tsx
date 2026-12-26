import type { FrameStep } from '@/components/experiences/kit/sizes';
import { turn } from '@/components/experiences/kit/parts';
import { StoryPhoto, type FramedPicture } from './StoryPhoto';

export type StoryPrinciple = {
  title: string;
  lead: string;
  body: string;
  photo: FramedPicture;
};

/**
 * The photograph's frame on screen (story.css): upright beside the words; on
 * a tablet held upright or a phone held sideways above them, half the page
 * wide; on a phone held upright a small square beside the title.
 */
const FRAME: FrameStep[] = [
  ['(min-width: 1100px)', '225px', 4 / 5],
  ['(min-width: 900px)', '18vw', 4 / 5],
  ['(min-width: 641px)', '46vw', 3 / 2],
  ['(min-width: 480px)', '144px', 4 / 5],
  [null, '32vw', 1],
];

/**
 * The four principles, two by two and all in sight at once: each its
 * photograph beside its title, its line and its text. On a phone they stand
 * one under another.
 */
export function StoryPrinciples({ items }: { items: StoryPrinciple[] }) {
  return (
    <ul className="st-pr-list">
      {items.map((item, i) => (
        <li key={item.title} className="st-pr st-r" style={turn(i + 2)}>
          <StoryPhoto photo={item.photo} frame={FRAME} />
          <div className="st-pr-copy">
            <h3>{item.title}</h3>
            <p className="st-pr-lead">{item.lead}</p>
            <p className="st-p">{item.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
