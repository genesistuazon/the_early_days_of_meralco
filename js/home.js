/* home.js - index.html
   START -> the tram swooshes right, the title block swooshes left, then the intro video page is revealed. */
(function () {
  var btn = document.getElementById("start");
  var stage = document.getElementById("stage");
  btn.addEventListener("click", function () {
    btn.disabled = true;
    try { sessionStorage.setItem("tranvia:reveal", "1"); } catch (e) {}
    if (Tranvia.reduce) { Tranvia.go("pages/intro.html", { immediate: true }); return; }
    stage.classList.add("is-swooshing");
    // go to the next page the moment the swoosh ends (CSS animation is 1s)
    setTimeout(function () { Tranvia.go("pages/intro.html", { immediate: true }); }, 950);
  });
})();
