/* =========================================================
   activity-intro.js - activity-intro.html
   "How would you reach your destination?"  Walk / Carriage / Tranvia.
   Edit the MODES object below to change the outcome cards.
   ========================================================= */
(function () {
  var MODES = {
    walk: {
      kicker: "If you think you should walk\u2026",
      headline: "You decided to save your money and travel on foot.",
      adv: ["No transportation fare", "Freedom to choose your route", "No waiting for a vehicle"],
      dis: ["Physically tiring over long distances", "Exposure to heat and rain", "Limited ability to carry heavy belongings"],
      fact: "Walking remained an important means of transportation for ordinary Manila residents, particularly those with limited financial resources."
    },
    carriage: {
      kicker: "If you think you should ride a horse-drawn carriage\u2026",
      headline: "You decided to hire a carriage driven by a cochero.",   // [PLACEHOLDER] edit
      adv: ["Less physically demanding than walking", "Flexible routes and destinations"],
      dis: ["Requires payment for every hired journey", "Comfort varies depending on the carriage", "Dependent on the condition of the horse and roads"],
      fact: "Horse-drawn carriages varied in affordability. The carruaje was the most expensive type, while the carromata offered the lowest carriage fare."
    },
    tranvia: {
      kicker: "If you think you should ride a horse-drawn tranvia\u2026",
      headline: "You decided to board one of Manila's early public streetcars.",  // [PLACEHOLDER] edit
      adv: ["Relatively affordable public transportation", "Can accommodate multiple passengers", "Connects different districts through established routes"],
      dis: ["Restricted to existing railway tracks", "Limited passenger capacity", "Dependent on animal power"],
      fact: "Manila's early horse-drawn tranvías accommodated 12 seated and 8 standing passengers, for a total capacity of 20 passengers."
    }
  };
  var NUDGE = "Explore the other transportation options to compare your experiences.";

  var card = document.getElementById("act-card");
  var q = document.getElementById("question-view");
  var out = document.getElementById("outcome-view");
  var actions = document.getElementById("outcome-actions");

  // slide the card in from the right after the page has faded in
  setTimeout(function () { card.classList.add("is-in"); }, 250);

  function li(arr) { return arr.map(function (t) { return "<li>" + t + "</li>"; }).join(""); }

  function show(key) {
    var m = MODES[key];
    out.innerHTML =
      '<div class="outcome fade-swap">' +
        '<p class="kicker">' + m.kicker + '</p>' +
        '<h2>' + m.headline + '</h2>' +
        '<div class="cols">' +
          '<div><h3>Advantages</h3><ol>' + li(m.adv) + '</ol></div>' +
          '<div><h3>Disadvantages</h3><ol>' + li(m.dis) + '</ol></div>' +
        '</div>' +
        '<div class="fact"><h3>Did you know?</h3><p>' + m.fact + '</p></div>' +
        '<p class="nudge">' + NUDGE + '</p>' +
      '</div>';
    q.classList.add("is-hidden");
    out.classList.remove("is-hidden");
    actions.classList.remove("is-hidden");
  }
  function reset() {
    out.classList.add("is-hidden"); actions.classList.add("is-hidden");
    q.classList.remove("is-hidden"); q.classList.add("fade-swap");
  }

  document.querySelectorAll("[data-mode]").forEach(function (b) {
    b.addEventListener("click", function () { show(b.dataset.mode); });
  });
  document.getElementById("try-another").addEventListener("click", reset);
})();
