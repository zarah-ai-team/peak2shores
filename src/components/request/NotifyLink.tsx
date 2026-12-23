'use client';

import type { ReactNode } from 'react';
import { isPlainClick, openNotify, type NotifyOpen } from './bus';

/**
 * A "Notify me" button (the client's list of 21 December 2026, B5): it opens
 * the site's "Notify me" pop-up with what it is about. It is a real link
 * first, to `href`, for a page whose script has not run.
 */
export function NotifyLink({
  notify,
  href,
  className,
  label,
  children,
}: {
  notify: NotifyOpen;
  /** Where it leads without the pop-up. */
  href: string;
  className?: string;
  /** Its name for a screen reader, where the words alone do not say what about. */
  label?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      aria-haspopup="dialog"
      onClick={(event) => {
        if (!isPlainClick(event)) return;
        // Safari does not focus a link it clicks; focus has to be here to
        // come back here when the pop-up closes.
        event.currentTarget.focus({ preventScroll: true });
        if (openNotify(notify)) event.preventDefault();
      }}
    >
      {children}
    </a>
  );
}
