import Image from 'next/image';
import Link from 'next/link';
import { WayReveal } from '@/components/experiences/WayReveal';
import { ways } from '@/lib/data/home';
import { MORE_WAYS } from '@/lib/data/ways/shared';
import { WayRail } from './WayRail';
import { coverSizes, frameOf } from './sizes';

/**
 * A card's photograph on screen (way.css, kit.css): 4:5, five to a row at
 * most 16rem wide, three to a row on a tablet, and on a phone a rail of
 * cards min(64vw, 17rem) wide.
 */
const FRAME = frameOf(4 / 5, [
  ['(min-width: 1100px)', '256px'],
  ['(min-width: 641px)', '33vw'],
  ['(min-width: 425px)', '272px'],
  [null, '64vw'],
]);

/**
 * The other ways to travel, the same on every way's page: the label "The Art
 * of Travel", the headline, and a card for each of the homepage's ways but
 * the page's own. Every card is the homepage's card (src/lib/data/home.ts):
 * its photograph and crop, its title, its line and its link, read from there
 * and typed nowhere else, so a change to a homepage card shows here too.
 * On a phone the cards are a rail (`WayRail`, kit.css), as the kit's rows of
 * three are there; wider, a grid that does not scroll.
 */
export function WayMore({
  current,
  label = MORE_WAYS.label,
  title = MORE_WAYS.title,
}: {
  /** The title of the page's own way, as the homepage card has it. */
  current: string;
  label?: string;
  title?: string;
}) {
  const others = ways.filter((way) => way.title !== current);
  return (
    <WayReveal className="wy-more" labelledBy="wy-more-title">
      <div className="xp-head" data-no-settle>
        <div>
          <p className="lab">{label}</p>
          <h2 id="wy-more-title">{title}</h2>
        </div>
      </div>
      <WayRail className="wy-mlist" label={title}>
        {others.map((way) => (
          <li key={way.title}>
            <Link href={way.href} className="wy-mcard">
              <span className="pic">
                <Image
                  src={way.img}
                  alt=""
                  fill
                  sizes={coverSizes(way.img, FRAME)}
                  className="fill photo-grade"
                  style={way.pos ? { objectPosition: way.pos } : undefined}
                />
              </span>
              <span className="t">{way.title}</span>
              <span className="f">{way.line}</span>
            </Link>
          </li>
        ))}
      </WayRail>
    </WayReveal>
  );
}
