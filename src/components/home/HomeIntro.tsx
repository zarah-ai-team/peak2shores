import { IntroEnd } from './IntroEnd';
import './home-intro.css';

/* One wave of the logo, from trough to trough, 179 units across. */
const WAVE =
  'a58.2 58.2 0 0 0 40.57-16.47l25.02-24.33a34.3 34.3 0 0 1 47.82 0l25.02 24.33a58.2 58.2 0 0 0 40.57 16.47';

/**
 * The opening: the client's logo, drawn. Its two peaks are traced from foot to
 * summit, its water runs in beneath them and comes to rest; then the mark
 * moves to its place in the logo and leaves the line with the 2 behind it,
 * PEAKS rises from that line and SHORES settles under it. The finished logo
 * goes up to its place in the header while the film comes out of the dark.
 *
 * - The logo is the client's own. The name is the header's file; the mark is
 *   the same four strokes as in that file, set as lines (centre line, width and
 *   curves measured from the artwork, 1 unit in 2454 from it on average), so
 *   it can be drawn and stays sharp at every size.
 * - Nothing waits for it, and it waits for nothing: it is plain HTML and CSS,
 *   moved with transforms alone, so it starts with the first paint and stays
 *   smooth while the page's scripts load. `lib/intro.ts` says who sees it and
 *   when, and lets a visitor end it.
 */
export function HomeIntro() {
  return (
    <div className="p2s-intro" aria-hidden="true">
      <div className="pi-way">
        <div className="pi-logo">
          <div className="pi-mark">
            <div className="pi-peak">
              <svg viewBox="60.5 150 408 426">
                <path d="M88.6 546.7 353.8 191.9A37.6 37.6 0 0 1 413.4 191.1L440 224.8" />
              </svg>
            </div>
            <div className="pi-peak pi-far">
              <svg viewBox="302 262 475 314">
                <path d="M330.6 546.6 510.7 307.1A37.6 37.6 0 0 1 570.9 307.3L749.1 546.4" />
              </svg>
            </div>
            {/* Six waves run through a window four wide, so the water still
              moves once it has filled it and stops on the logo's own four. */}
            <div className="pi-wave">
              <svg viewBox="60.7 619.5 1074 106.5">
                <path d={`M60.7 697.75${WAVE.repeat(6)}`} />
              </svg>
            </div>
            <div className="pi-wave pi-low">
              <svg viewBox="60.7 619.5 1074 106.5">
                <path d={`M60.7 697.75${WAVE.repeat(6)}`} />
              </svg>
            </div>
          </div>
          <div className="pi-name">
            <div>
              <span className="pi-peaks">
                <i />
              </span>
              <span className="pi-2">
                <i />
              </span>
              <span className="pi-shores">
                <i />
              </span>
            </div>
          </div>
        </div>
      </div>
      <IntroEnd />
    </div>
  );
}
