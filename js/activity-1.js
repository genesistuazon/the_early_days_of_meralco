/* =========================================================
   activity-1.js - Station 1 mini-activity (pages/activity-1.html)
   Click a black part of the photo -> that mask layer fades away,
   its explanation pops up on the left -> Continue -> pick the next one.
   When all 5 are revealed: congratulations + NEXT STATION.

   >>> EDIT THE EXPLANATIONS IN THE `SPOTS` OBJECT BELOW <<<
   Each key matches a hidden part of the photo:
     people   = the pedestrians (3 black figures)
     poles    = the utility poles and wires
     building = the large building on the right
     carriage = the horse-drawn carriage in the foreground
     tram     = the tram in the middle of the street
   ========================================================= */
(function () {
  var SPOTS = {
    people: {
      title: "A Growing City in Need of Greater Mobility",
      text:  "By 1903, the Census of the Philippine Islands recorded a population of 219,928 residents in Manila, which reflects the considerable transportation needs of the colonial capital. However, the existing horse-drawn tranvía had limited passenger capacity and depended on animal power. Political uncertainty surrounding the end of Spanish colonial rule discouraged further investment, leaving an average of only ten streetcars operating daily across five routes in 1902. These limitations made transportation modernization an important concern of the American colonial administration."
    },
    poles: {
      title: "Act No. 484",
      text:  "The legislation established the framework for two related franchises: electric street railway and electricity distribution. Act 484 made possible the construction, maintenance, and operation of an electric street railway serving Manila and its suburb. At the same time, it greenlit the generation and commercial distribution of electricity for lighting, heating, and power."
    },
    building: {
      title: "Beyond Passenger Transportation",
      text:  "Manila’s early street railway development was closely connected to agricultural trade and commercial activities, particularly through the steam-powered Tondo-Malabon line inaugurated on October 20, 1888. Malabon and neighboring Navotas accommodated industries that processed agricultural products, including cigar manufacturing workshops, sugar mills, and fishponds. Historical financial records in 1889 show that the steam-powered Malabon line generated substantially greater operating profits than the four urban horse-drawn lines combined.  Its development demonstrates how transportation infrastructure was shaped by economic opportunities and private investment interests."
    },
    carriage: {
      title: "Before the Electric Tranvía",
      text:  "In the late 19th century, Manila residents traveled on foot, rode horse-drawn vehicles such as calesas and carromatas, and navigated the Pasig River and its connecting waterways using bancas. Transportation reflected socioeconomic inequalities, as wealthier residents afforded private carriages while ordinary residents relied on cheaper alternatives. With growing commercial activity and urban traffic increased, Leon Monssour, an official of the Department of Public Works, proposed a five-line street railway network in 1878. Although the government supported the proposal, its implementation depended on private enterprise. In 1882, Jacobo Zóbel de Zangroniz, Luciano M. Bremon, and Adolfo Bayo organized the Compañía de los Tranvías de Filipinas to develop and operate the network which marked the emergence of organized rail-based public transportation in Manila before the introduction of Meralco’s electric streetcars."
    },
    tram: {
      title: "Connecting the Colonial City",
      text:  "The Compañía de los Tranvías de Filipinas established a street railway network centered at Plaza San Gabriel in Binondo. By the end of the 1880s, five routes served Intramuros, Malate, Sampaloc, Tondo, and Malabon. Four routes utilized horse-drawn streetcars, while the Tondo-Malabon line operated using steam-powered vehicles. This network laid the infrastructural and institutional foundations for Meralco’s electric tranvía system."
    }
  };

  var FINAL_CAPTION = "A normal day in 20<sup>th</sup> century Escolta, Manila";   // shown once everything is revealed
  var NEXT_PAGE = "transition-2.html";                                              // (set in the Next Station button in the HTML)

  /* ------------------------------------------------------- */
  var $ = function (id) { return document.getElementById(id); };
  var root = $("escolta"), panel = $("panel"), done = $("done"), caption = $("caption"), progress = $("progress");
  var total = Object.keys(SPOTS).length, revealed = 0, busy = false;

    /* ---------- typewriter effect ---------- */
  var TYPE_SPEED = 40;          // milliseconds per character (smaller = faster)
  var typing = null;

  function typePanel(titleEl, titleStr, textEl, textStr) {
    if (typing) typing.skip();
    var els = [titleEl, textEl], strs = [titleStr, textStr];
    // the full text is kept in an invisible span so the lines never jump while typing
    var parts = els.map(function (el, k) {
      var shown = document.createElement("span"), rest = document.createElement("span");
      shown.className = "tw-shown"; rest.className = "tw-rest"; rest.textContent = strs[k];
      el.textContent = ""; el.appendChild(shown); el.appendChild(rest);
      return [shown, rest];
    });
    var tl = titleStr.length, total = tl + textStr.length, i = 0, timer = null;

    function paint() {
      var t = Math.min(i, tl), x = Math.max(0, i - tl);
      parts[0][0].textContent = titleStr.slice(0, t); parts[0][1].textContent = titleStr.slice(t);
      parts[1][0].textContent = textStr.slice(0, x);  parts[1][1].textContent = textStr.slice(x);
      els[0].classList.toggle("is-typing", i < tl);
      els[1].classList.toggle("is-typing", i >= tl && i < total);
    }
    function finish() { clearInterval(timer); i = total; paint(); typing = null; }

    if (window.Tranvia && Tranvia.reduce) { i = total; paint(); return; }   // respects "reduce motion"
    paint();
    timer = setInterval(function () { i++; paint(); if (i >= total) finish(); }, TYPE_SPEED);
    typing = { skip: finish };
  }

  function maskOf(id) { return document.querySelector('.mask[data-spot="' + id + '"]'); }

  function setState(s) { root.setAttribute("data-state", s); }

  function reveal(id) {
    if (root.getAttribute("data-state") !== "pick" || !SPOTS[id]) return;
    var mask = maskOf(id), hot = document.querySelector('.hotspot[data-spot="' + id + '"]');
    mask.classList.remove("is-hover"); mask.classList.add("is-revealed");
    hot.classList.add("is-done");
    mask.addEventListener("transitionend", function f(e) {
      if (e.propertyName === "opacity") { mask.style.display = "none"; mask.removeEventListener("transitionend", f); }
    });
    revealed++;
    progress.textContent = revealed + " of " + total + " revealed";

    typePanel($("panel-title"), SPOTS[id].title, $("panel-text"), SPOTS[id].text);
    $("panel-continue").textContent = "Continue";
    panel.classList.remove("is-closing");
    panel.hidden = false;
    setState("reading");
    $("panel-continue").focus({ preventScroll: true });
  }

  $("panel-continue").addEventListener("click", function () {
    if (typing) { typing.skip(); return; }
    panel.classList.add("is-closing");
    setTimeout(function () {
      panel.hidden = true; panel.classList.remove("is-closing");
      if (revealed >= total) finish(); else setState("pick");
    }, 300);
  });

  function finish() {
    setState("done");
    caption.innerHTML = FINAL_CAPTION;
    done.hidden = false;
  }

  /* hotspot wiring: hover glow, click, keyboard */
  document.querySelectorAll(".hotspot").forEach(function (h) {
    var id = h.getAttribute("data-spot");
    function on()  { if (root.getAttribute("data-state") === "pick" && !h.classList.contains("is-done")) maskOf(id).classList.add("is-hover"); }
    function off() { maskOf(id).classList.remove("is-hover"); }
    h.addEventListener("mouseenter", on);
    h.addEventListener("mouseleave", off);
    h.addEventListener("focus", on);
    h.addEventListener("blur", off);
    h.addEventListener("click", function () { reveal(id); });
    h.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); reveal(id); } });
  });
})();
