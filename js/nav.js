/* nav.js - shared on every page: fade-out page changes + YouTube placeholder detection */
(function () {
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var busy = false;

  function go(url, opts) {
    if (busy) return;
    busy = true;
    if ((opts && opts.immediate) || reduce) { location.href = url; return; }
    document.body.classList.add("is-leaving");
    setTimeout(function () { location.href = url; }, 380);
  }

  // Any element with data-go="url" (or an <a data-go href="url">) navigates with a fade.
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-go]");
    if (!el) return;
    var url = el.getAttribute("data-go") || el.getAttribute("href");
    if (!url) return;
    e.preventDefault();
    go(url);
  });

  // Back/forward cache: un-fade the page if the visitor comes back to it.
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) { document.body.classList.remove("is-leaving"); busy = false; }
  });

  // While an <iframe> still has the placeholder link, show the film-noise screen instead of a YouTube error.
  document.querySelectorAll(".film").forEach(function (film) {
    var f = film.querySelector("iframe");
    if (f && /YOUR_VIDEO_ID|VIDEO_ID_HERE/.test(f.getAttribute("src") || "")) film.classList.add("is-placeholder");
  });

  window.Tranvia = { go: go, reduce: reduce };
})();
