import './journey-editorial.css';
import './jy-highlights.css';

/**
 * Journey Highlights: a section of its own, straight after "The journey" and
 * before the Signature Experiences (the client's wireframe "Marc's new
 * structure", December 2026, section 3). The journey's highlights in Marc's
 * words (`flyer.highlights`, six on every journey), each with its fine star
 * as before: three across on a laptop, two on a tablet, one on a phone. The
 * in-page menu's first tab leads here (`#highlights`). A journey without
 * highlights has no section.
 */
export function JyHighlights({ highlights }: { highlights: readonly string[] }) {
  if (highlights.length === 0) return null;
  return (
    <section className="jy jhl" id="highlights" aria-labelledby="jy-hl-h">
      <h2 id="jy-hl-h">Journey Highlights</h2>
      <ul>
        {highlights.map((h) => (
          <li key={h}>
            <Star />
            <span>{h}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A highlight's mark: a fine star, drawn in line like the site's other icons. */
function Star() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path d="M12 3.5l2.5 5.4 5.9.7-4.4 4 1.2 5.9L12 16.6l-5.2 2.9 1.2-5.9-4.4-4 5.9-.7z" />
    </svg>
  );
}
