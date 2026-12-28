'use client';

import { Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useSearchParams } from 'next/navigation';
import { BookView } from './BookView';
import { Shelf } from './Shelf';
import { journalBooks } from './books';

/** Noted with a book's entry in the history when it was opened on the shelf:
    closing it is then a step back, also after a journey or a reload. */
const FROM_SHELF = 'journalShelf';

/** A book opened by its link holds the shelf unseen (lib/intro.ts), until the
    book is there or the address names none. */
const showShelf = () => document.documentElement.removeAttribute('data-book-ahead');

/** The shelf opens with Switzerland in front, as in the concept. */
const START = Math.max(
  0,
  journalBooks.findIndex((b) => b.slug === 'switzerland'),
);

/**
 * Straight to the top of the page. The site's smooth scrolling (Lenis,
 * SmoothScroll) would otherwise carry on with a glide that was running and
 * undo the jump, so it is stopped and started again around it, which also
 * sets it to the new position. Where something else holds it stopped (the
 * open menu, a dialog), it is left stopped.
 */
function toTop() {
  const held = document.documentElement.classList.contains('lenis-stopped');
  if (!held) window.dispatchEvent(new Event('p2s:scroll-lock'));
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (!held) window.dispatchEvent(new Event('p2s:scroll-unlock'));
}

/** Follows the address's `?book=`: an open book can be shared, and Back closes
    it. Alone in its Suspense boundary, so the rest of the page is still
    rendered on the server. */
function BookParam({ onChange }: { onChange: (slug: string | null) => void }) {
  const slug = useSearchParams().get('book');
  useEffect(() => {
    onChange(slug);
  }, [slug, onChange]);
  return null;
}

/**
 * The journal page's moving part (point C9, the client's list of 21 December
 * 2026): the title and the shelf of Marc's travel books, with the page's
 * other sections (`children`: The Circle) after them. A book
 * opens in place of all of it, as in the concept, and its address gains
 * `?book=<slug>` (no new route): the address can be shared, Back closes the
 * book, and the shelf comes back with that book in front.
 */
export function JournalShelf({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(START);
  const [open, setOpen] = useState<number | null>(null);
  const wasOpen = useRef(false);

  const onParam = useCallback((slug: string | null) => {
    const i = slug ? journalBooks.findIndex((b) => b.slug === slug) : -1;
    if (i >= 0) {
      setActive(i);
      setOpen(i);
    } else {
      setOpen(null);
      showShelf();
    }
  }, []);

  const openBook = useCallback((i: number) => {
    const url = new URL(window.location.href);
    url.searchParams.set('book', journalBooks[i].slug);
    window.history.pushState({ [FROM_SHELF]: true }, '', `${url.pathname}${url.search}`);
    setActive(i);
    setOpen(i);
  }, []);

  const closeBook = useCallback(() => {
    if (window.history.state?.[FROM_SHELF]) {
      window.history.back();
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.delete('book');
    window.history.replaceState(null, '', `${url.pathname}${url.search}`);
    setOpen(null);
  }, []);

  // A book opens at the top of the page; closing it brings back the shelf,
  // with the focus on the book that was open.
  useEffect(() => {
    if (open !== null) {
      wasOpen.current = true;
      showShelf();
      toTop();
      return;
    }
    if (!wasOpen.current) return;
    wasOpen.current = false;
    toTop();
    document
      .querySelector<HTMLButtonElement>(`.jb-fan [data-book="${active}"]`)
      ?.focus({ preventScroll: true });
    // Only when a book closes: `active` is read, not followed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <>
      <Suspense fallback={null}>
        <BookParam onChange={onParam} />
      </Suspense>
      <div className="jb-front" hidden={open !== null}>
        <div className="jb-hero" data-no-settle>
          <p className="lab jb-lab">The Journal</p>
          <h1 className="jb-h1">
            {['Marc’s', 'travel', 'books.'].map((w, i) => (
              <span key={w}>
                {i > 0 && ' '}
                <span className="jb-w" style={{ animationDelay: `${0.15 + i * 0.07}s` }}>
                  {w}
                </span>
              </span>
            ))}
          </h1>
        </div>
        <Shelf active={active} setActive={setActive} onOpen={openBook} />
        {children}
      </div>
      {open !== null && (
        <BookView key={journalBooks[open].slug} book={journalBooks[open]} onBack={closeBook} />
      )}
    </>
  );
}
