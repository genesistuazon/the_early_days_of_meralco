/* intro.js - intro.html : opens the film like a curtain if we just came from the homepage swoosh */
(function () {
  var film = document.querySelector(".film");
  var fresh = false;
  try { fresh = sessionStorage.getItem("tranvia:reveal") === "1"; sessionStorage.removeItem("tranvia:reveal"); } catch (e) {}
  if (fresh && !Tranvia.reduce) film.classList.add("is-revealing");
})();
