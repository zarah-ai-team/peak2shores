/**
 * Marks an opening's words that a small phone's first screen would put under
 * the floating "Connect with our team": the button steps aside while they are
 * at the foot of the screen (`data-fab-clear`, ConnectButton). On a phone
 * only, or on the narrowest alone (`narrowest`), where a mark counts while it
 * is displayed; its parent is `relative`.
 */
export function FabMark({ narrowest = false }: { narrowest?: boolean }) {
  return (
    <span
      aria-hidden
      data-fab-clear
      className={`pointer-events-none absolute inset-0 ${narrowest ? 'min-[21.875rem]:hidden' : 'sm:hidden'}`}
    />
  );
}
