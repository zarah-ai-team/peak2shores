'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { isPlainClick, setRequestHost, type NotifyOpen, type RequestOpen } from './bus';

/** Once more after a moment, for a download that failed. */
const twice = <M,>(load: () => Promise<M>) =>
  load().catch(() => new Promise((resolve) => setTimeout(resolve, 600)).then(load));

/**
 * Stands in for a pop-up whose code did not arrive: a dropped connection, or
 * a tab opened before the latest deploy asking for a file that is gone. Every
 * button that opens a pop-up is a link first, so that link is followed,
 * rather than the whole page replaced by the error screen.
 */
function FollowLink({
  open,
  onClose,
  returnFocus,
}: {
  open: boolean;
  onClose: () => void;
  returnFocus: RefObject<HTMLElement | null>;
}) {
  useEffect(() => {
    if (!open) return;
    const link = returnFocus.current?.closest('a');
    onClose();
    window.location.assign(link?.href || '/plan#contact');
  }, [open, onClose, returnFocus]);
  return null;
}

/* The pop-ups' own code loads the first time one opens, and in the
   background once the page is idle, so no page carries it up front. */
const RequestDialog = dynamic(
  () =>
    twice(() => import('./RequestDialog'))
      .then((m) => m.RequestDialog)
      .catch(() => FollowLink),
  { ssr: false },
);
const NotifyDialog = dynamic(
  () =>
    twice(() => import('./NotifyDialog'))
      .then((m) => m.NotifyDialog)
      .catch(() => FollowLink),
  { ssr: false },
);

/**
 * Every link to the private travel form (PRIVATE_TRAVEL_HREF,
 * /plan?travel=private#contact): "Plan a private journey", "Bespoke Private
 * Travel", the Experiences pages' "Design Your Safari", "Discover Monaco Grand
 * Prix Voyages" and the rest, the footer's "Bespoke private travel".
 */
function isPrivateTravelLink(link: HTMLAnchorElement) {
  try {
    const url = new URL(link.href, window.location.href);
    return (
      url.origin === window.location.origin &&
      url.pathname === '/plan' &&
      url.searchParams.get('travel') === 'private'
    );
  } catch {
    return false;
  }
}

/**
 * What a private travel link is about, from the page around it: the way to
 * travel (`data-request-way`, on an Experiences page), a featured voyage
 * (`data-request-topic`, `data-request-date`), a journey in the making
 * (`data-request-interest`, with its topic and `data-request-destination`)
 * and, where it differs, the pop-up's title (`data-request-title`). Each is
 * read from the nearest element that carries it.
 */
function privateRequestFrom(link: HTMLElement): RequestOpen {
  const read = (name: string) =>
    link.closest(`[data-request-${name}]`)?.getAttribute(`data-request-${name}`) || undefined;
  return {
    title: read('title'),
    way: read('way'),
    topic: read('topic'),
    date: read('date'),
    destination: read('destination'),
    interest: link.closest('[data-request-interest]') !== null,
  };
}

/**
 * The site's one request pop-up and its one "Notify me" pop-up (the client's
 * list of 21 December 2026, B1 and B5), mounted once in the root layout.
 *
 * Buttons open them through ./bus: a journey page's buttons with the journey
 * and the date clicked (OpenJourneyForm), "Notify me" with the departure or
 * the destination (NotifyLink). And every link to the private travel form
 * opens the request pop-up in its place, wherever it stands, with what the
 * page around it says it is about (`privateRequestFrom`). On /plan itself,
 * where the full form is on the page, those links are left alone.
 *
 * Each of these is a real link first: before the script runs, or without it,
 * it leads to /plan with the same choice in its address. Each pop-up is kept
 * once opened, so what was typed is still there when it opens again, on this
 * page or the next.
 */
export function RequestHost() {
  const [request, setRequest] = useState<(RequestOpen & { n: number }) | null>(null);
  const [requestShown, setRequestShown] = useState(false);
  const [notify, setNotify] = useState<(NotifyOpen & { n: number }) | null>(null);
  const [notifyShown, setNotifyShown] = useState(false);
  /** The control that opened a pop-up; focus goes back to it when it closes. */
  const opener = useRef<HTMLElement | null>(null);

  // A new page closes both pop-ups: Back (the toolbar, Alt+Left, a mouse's
  // back button, a swipe on iOS) is a move through history, not a close, and
  // must not leave a pop-up about the last page over this one. What was
  // typed is kept: the pop-ups stay mounted, only hidden.
  const pathname = usePathname();
  useEffect(() => {
    setRequestShown(false);
    setNotifyShown(false);
  }, [pathname]);

  useEffect(() => {
    const remember = () => {
      const active = document.activeElement;
      opener.current = active instanceof HTMLElement && active !== document.body ? active : null;
    };
    const unregister = setRequestHost({
      request(open) {
        remember();
        setNotifyShown(false);
        setRequest((last) => ({ ...open, n: (last?.n ?? 0) + 1 }));
        setRequestShown(true);
      },
      notify(open) {
        remember();
        setRequestShown(false);
        setNotify((last) => ({ ...open, n: (last?.n ?? 0) + 1 }));
        setNotifyShown(true);
      },
    });

    // Seen in the capture phase; taken when the click reaches the link itself,
    // which is still before a Next <Link> handles it (React listens at the
    // root, and a <Link> leaves a click whose default is prevented alone),
    // and after a scroller has swallowed the click that ends a drag
    // (ui/useDrag), which then opens nothing.
    const onClick = (event: MouseEvent) => {
      if (!isPlainClick(event) || window.location.pathname === '/plan') return;
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(link instanceof HTMLAnchorElement) || !isPrivateTravelLink(link)) return;
      if ((link.target && link.target !== '_self') || link.hasAttribute('download')) return;
      const take = (reached: Event) => {
        if (reached.defaultPrevented) return;
        reached.preventDefault();
        // Safari does not focus a link it clicks; focus has to be there to
        // come back there when the pop-up closes.
        link.focus({ preventScroll: true });
        remember();
        setNotifyShown(false);
        const open = privateRequestFrom(link);
        setRequest((last) => ({ ...open, n: (last?.n ?? 0) + 1 }));
        setRequestShown(true);
      };
      link.addEventListener('click', take, { once: true });
      window.setTimeout(() => link.removeEventListener('click', take), 0);
    };
    document.addEventListener('click', onClick, true);

    // A download that fails here is tried again when a button is pressed.
    const warm = () => {
      import('./RequestDialog').catch(() => {});
      import('./NotifyDialog').catch(() => {});
    };
    // Safari has no requestIdleCallback: a timer stands in.
    const canIdle = typeof window.requestIdleCallback === 'function';
    const idle = canIdle
      ? window.requestIdleCallback(warm, { timeout: 6000 })
      : window.setTimeout(warm, 4000);

    return () => {
      unregister();
      document.removeEventListener('click', onClick, true);
      if (canIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  return (
    <>
      {request && (
        <RequestDialog
          request={request}
          open={requestShown}
          onClose={() => setRequestShown(false)}
          returnFocus={opener}
        />
      )}
      {notify && (
        <NotifyDialog
          notify={notify}
          open={notifyShown}
          onClose={() => setNotifyShown(false)}
          returnFocus={opener}
        />
      )}
    </>
  );
}
