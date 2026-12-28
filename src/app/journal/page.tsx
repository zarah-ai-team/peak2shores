import '@/components/home/home.css';
import '@/components/journal/journal.css';
import { JournalCircle } from '@/components/journal/JournalCircle';
import { JournalShelf } from '@/components/journal/JournalShelf';
import { pageMetadata } from '@/lib/content';

/* Kept out of search until the Journal is complete (point C9, the client's
   list of 21 December 2026). */
export async function generateMetadata() {
  return pageMetadata({
    title: 'Journal',
    description:
      'Marc’s travel books: the places, tables and moments of our journeys, page by page.',
    path: '/journal',
    noindex: true,
  });
}

/**
 * The Journal: Marc's travel books on a shelf, each opening into its pages in
 * place (`?book=<slug>`), then The Circle. Marc's approved concept, set in the
 * site's type, blues and buttons (point C9, the client's list of 21 December
 * 2026). `.hc` lends the page the home page's pill buttons and round arrows.
 *
 * His Letters are hidden for now (the user's note of 28 December 2026):
 * <JournalLetters /> before <JournalCircle /> brings them back.
 */
export default function JournalPage() {
  return (
    <div className="hc jb">
      <JournalShelf>
        <JournalCircle />
      </JournalShelf>
    </div>
  );
}
