import { HomeMedia } from '@/components/home/HomeMedia';
import { NewsletterForm } from '@/components/ui/NewsletterForm';

/**
 * The Circle, over a film (point C9, the client's list of 21 December 2026:
 * "The Circle sign-up over a video"). The concept set it over a still of
 * Bürgenstock; the film here is the site's own Swiss rail loop, muted, playing
 * only while on screen, its still held under reduced motion (HomeMedia). The
 * film rises out of the Letters' blue under a navy shade.
 *
 * The form is the site's own sign-up (NewsletterForm, posting to
 * /api/subscribe like every other), with its Privacy Policy tick box and
 * "Unsubscribe at any time." line. `data-fab-away`: "Connect with our team"
 * steps aside while the form is on screen, as on the home page.
 */
export function JournalCircle() {
  return (
    <section className="jb-circle" aria-labelledby="jb-circle-title" data-fab-away data-ends-dark>
      <div className="jb-circle-bg" aria-hidden>
        <HomeMedia
          visual={{
            img: '/images/home/reel-swiss-rail.jpg',
            alt: '',
            video: '/video/home/reel-swiss-rail.mp4',
          }}
          sizes="100vw"
        />
      </div>
      <div className="jb-circle-in">
        <p className="lab jb-lab">The Circle</p>
        <h2 id="jb-circle-title" className="jb-h2">
          Hear when a new book opens.
        </h2>
        <div className="jb-circle-form">
          <NewsletterForm variant="invite" />
        </div>
      </div>
    </section>
  );
}
