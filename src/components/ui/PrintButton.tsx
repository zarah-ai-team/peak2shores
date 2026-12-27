'use client';

/**
 * "Print or save as PDF": opens the browser's print dialog, where a PDF is one
 * of the choices. It does nothing without JavaScript, so its page shows it only
 * when there is some (legal-page.css).
 */
export function PrintButton() {
  return (
    <button type="button" className="lgl-print" onClick={() => window.print()}>
      <svg
        aria-hidden
        focusable="false"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      >
        <path d="M4.5 5.5v-4h7v4M4.5 11.5h-3v-6h13v6h-3" />
        <path d="M4.5 9.5h7v5h-7z" />
      </svg>
      <span>Print or save as PDF</span>
    </button>
  );
}
