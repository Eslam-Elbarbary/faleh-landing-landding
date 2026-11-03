/**
 * Inline <head> script, runs before first paint.
 *  - The intro plays on every full load/refresh of the home page only; other
 *    pages are marked ready at once, so client navigation back home never replays it.
 *  - Hard safety net: reveal the page after 5s so the overlay can never get stuck.
 */
export const preloaderBootScript = `(function(){var d=document.documentElement;if(location.pathname!=='/'){d.setAttribute('data-ready','')}setTimeout(function(){d.setAttribute('data-ready','')},5000)})();`;
