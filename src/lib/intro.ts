/**
 * The script that runs before the first paint, ahead of the bundle (the layout
 * puts it at the top of <body>).
 *
 * - `data-js` tells the stylesheet that JavaScript is present, so effects that
 *   would leave a page unreadable without it (the reveal states, the
 *   dark-ground fade) only exist when they can complete.
 * - `data-book-ahead` holds the Journal's shelf unseen for a visitor who follows
 *   a link to one of its books, or loads an open one again, so that the shelf
 *   does not show for a moment and then jump (journal.css, JournalShelf).
 * - `data-preload` plays the opening (components/home/HomeIntro.tsx): on the
 *   home page only, once in thirty days, and never for a visitor who asks for
 *   less motion, who follows a link to a place on the page, whose browser
 *   cannot remember having shown it, or whose tab is not in front; nor on a
 *   reload or a tab opened again, which can stand half way down the page.
 *
 * The opening is told by its stylesheet alone (home-intro.css), so nothing on
 * the page holds it up. This only takes its last step, when `pi-gone` says all
 * is in place, and lets the visitor's first tap, scroll or key end it while the
 * logo is still being drawn; once the logo is on its way to the header the page
 * answers by itself. It listens ahead of React (`capture`), which keeps to
 * itself some of the first taps and keys while it starts. A press that ended
 * the opening is waited out, however long, past the end `pi-gone` tells, so its
 * click never reaches a button beneath. The clock is for a browser that never
 * says so.
 */
export const introScript = `
(function () {
  var html = document.documentElement, key = 'p2s:intro-at';
  html.setAttribute('data-js', '');
  if (location.pathname === '/journal' && /[?&]book=/.test(location.search)) html.setAttribute('data-book-ahead', '');
  if (location.pathname !== '/' || location.hash || document.hidden) return;
  try {
    var way = performance.getEntriesByType('navigation')[0];
    if (way && /reload|back/.test(way.type)) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (Date.now() - Number(localStorage.getItem(key)) < 2592e6) return;
    localStorage.setItem(key, String(Date.now()));
    localStorage.removeItem('p2s:preloader-at');
  } catch (e) { return; }
  html.setAttribute('data-preload', '');
  var inputs = ['pointerdown', 'wheel', 'keydown'], clock = setTimeout(done, 8000);
  inputs.forEach(function (name) { addEventListener(name, skip, { capture: true, passive: true }); });
  addEventListener('animationend', last);
  function deaf() { inputs.forEach(function (name) { removeEventListener(name, skip, true); }); }
  function end(ms) { clearTimeout(clock); clock = setTimeout(done, ms); }
  function skip(e) {
    var logo = document.querySelector('.pi-way'), at = Date.now();
    deaf();
    if (logo && logo.getBoundingClientRect().top) return;
    removeEventListener('animationend', last);
    html.setAttribute('data-preload', 'skip');
    if (e.type !== 'pointerdown') return end(450);
    end(8000);
    ['pointerup', 'pointercancel'].forEach(function (name) {
      addEventListener(name, function () { end(Math.max(150, at + 450 - Date.now())); }, { capture: true, once: true });
    });
  }
  function last(e) { if (e.animationName === 'pi-gone') done(); }
  function done() {
    deaf();
    removeEventListener('animationend', last);
    clearTimeout(clock);
    html.removeAttribute('data-preload');
  }
})();
`.replace(/\n\s*/g, ' ');
