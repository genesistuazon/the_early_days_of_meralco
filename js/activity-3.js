/* =========================================================
   activity-3.js - Station 3 "Expansion" (pages/activity-3.html)
   lineup  ->  click a person  ->  "Hear my thoughts" plays their audio  ->  Go back
   after everyone has been heard: Reveal -> "And the answer is... ALL OF THEM!" -> Continue
   The words and audio file names live in js/activity-3-content.js
   ========================================================= */
(function () {
  var C = window.EXP_CONTENT, P = C.people;
  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };

  var root = $("exp"), lineupView = $("lineup-view"), focusView = $("focus-view"), lineup = $("lineup");
  var hearBtn = $("hear"), backBtn = $("back"), note = $("f-note");
  var heard = {}, current = null, busy = false;
  var byId = {}; P.forEach(function (p) { byId[p.id] = p; });
  var reduce = window.Tranvia && Tranvia.reduce;

  /* ---------- the voice ---------- */
  var voice = new Audio(); voice.preload = "none"; voice.dataset.id = "";

  function label(t, playing) { hearBtn.textContent = t; hearBtn.classList.toggle("is-playing", !!playing); }
  voice.addEventListener("play",  function () { label("Pause", true); focusView.classList.add("is-speaking"); });
  voice.addEventListener("pause", function () { if (!voice.ended) label("Resume"); focusView.classList.remove("is-speaking"); });
  voice.addEventListener("ended", function () { label("Hear again"); focusView.classList.remove("is-speaking"); });
  function audioMissing() {
    focusView.classList.remove("is-speaking"); label("Hear my thoughts");
    note.textContent = "Audio not found yet. Add the file: " + (current ? current.audio.replace("../", "") : "");
    note.hidden = false;
  }
  voice.addEventListener("error", audioMissing);

  hearBtn.addEventListener("click", function () {
    if (!current) return;
    markHeard(current.id);
    if (voice.dataset.id !== current.id) { voice.src = current.audio; voice.dataset.id = current.id; note.hidden = true; }
    if (voice.paused) { var pr = voice.play(); if (pr && pr.catch) pr.catch(function () { audioMissing(); }); }
    else voice.pause();
  });

  function stopVoice() { voice.pause(); try { voice.currentTime = 0; } catch (e) {} voice.dataset.id = ""; focusView.classList.remove("is-speaking"); }

  /* ---------- progress ---------- */
  var total = P.length;
  function count() { return Object.keys(heard).length; }
  function markHeard(id) {
    heard[id] = true;
    var b = lineup.querySelector('.person[data-id="' + id + '"]'); if (b) b.classList.add("is-heard");
  }
  function updateAsk() {
    var n = count();
    $("ask-count").textContent = n + " of " + total + " heard";
    if (n >= total) {                                  // everyone heard: swap the hint for the Reveal button
      $("ask-hint").hidden = true; $("ask-count").hidden = true; $("reveal").hidden = false;
    }
  }
  updateAsk();

  /* ---------- switching views ---------- */
  function swap(hideEl, showEl, after) {
    if (busy) return; busy = true;
    hideEl.classList.add("is-out");
    setTimeout(function () {
      hideEl.hidden = true; hideEl.classList.remove("is-out");
      showEl.hidden = false;
      busy = false; if (after) after();
    }, reduce ? 0 : 340);
  }

  function open(id) {
    var p = byId[id]; if (!p || busy) return;
    current = p;
    if (!C.requireAllHeard) markHeard(id);
    $("f-img").src = "../assets/images/expansion/" + p.image; $("f-img").alt = p.name;
    $("f-name").textContent = p.name;
    var q = $("f-quote"); q.innerHTML = ""; var sp = document.createElement("span"); sp.textContent = "\u201C" + p.quote + "\u201D"; q.appendChild(sp);
    q.classList.toggle("is-long", p.quote.length > 135);
    focusView.style.setProperty("--fx", p.focus.x); focusView.style.setProperty("--fh", p.focus.h); focusView.style.setProperty("--fb", p.focus.b || "-6%"); focusView.style.setProperty("--tag", p.focus.tag);
    note.hidden = true; label("Hear my thoughts");
    // re-trigger the pop-in animations every time
    $$(".focus__person,.nametag,.bubble__cloud,.bubble__dots,.bubble__text,.focus__actions", focusView).forEach(function (e) { e.style.animation = "none"; void e.offsetWidth; e.style.animation = ""; });
    swap(lineupView, focusView, function () { fitQuote(); placeTag(); hearBtn.focus({ preventScroll: true }); });
  }

  /* shrink the quote until it sits fully inside the cloud (long quotes get a smaller font automatically) */
  function fitQuote() {
    if (focusView.hidden) return;
    var q = $("f-quote"), sp = q.firstChild, px = $("bubble-wrap").clientWidth * 0.054, n = 0;
    if (!sp) return;
    q.style.fontSize = px + "px";
    while ((sp.offsetHeight > q.clientHeight || sp.scrollWidth > q.clientWidth) && px > 9 && n++ < 60) { px *= 0.97; q.style.fontSize = px + "px"; }
  }
  /* put the name tag exactly in the middle of the person */
  function placeTag() {
    if (focusView.hidden) return;
    var img = $("f-img"); if (!img.offsetWidth) return;
    focusView.style.setProperty("--nx", (img.offsetLeft + img.offsetWidth / 2) + "px");
  }
  $("f-img").addEventListener("load", placeTag);
  window.addEventListener("resize", function () { fitQuote(); placeTag(); });

  backBtn.addEventListener("click", function () {
    stopVoice(); current = null;
    swap(focusView, lineupView, function () { updateAsk(); });
  });

  /* ---------- lineup: hover glow + click ---------- */
  $$(".person", lineup).forEach(function (b) {
    var id = b.getAttribute("data-id"), path = b.querySelector("path");
    path.addEventListener("mouseenter", function () { b.classList.add("is-hover"); });
    path.addEventListener("mouseleave", function () { b.classList.remove("is-hover"); });
    b.addEventListener("click", function () { b.classList.remove("is-hover"); open(id); });
  });
  // the buttons themselves ignore the mouse (only the outline reacts) but stay reachable by keyboard
  $$(".person", lineup).forEach(function (b) { b.style.pointerEvents = "none"; b.tabIndex = 0; });

  /* ---------- the reveal ---------- */
  $("reveal").addEventListener("click", function () {
    $("reveal").hidden = true;
    root.setAttribute("data-phase", "answer");
    $("ask-title").textContent = "And the answer is…";
    $$(".person", lineup).forEach(function (b) { b.classList.remove("is-hover"); });
    setTimeout(function () { $("answer").hidden = false; lineup.classList.add("is-lit"); }, reduce ? 0 : 1500);
    setTimeout(function () { var f = $("finish"); f.textContent = "Continue"; f.setAttribute("data-go", C.nextPage); f.hidden = false; }, reduce ? 0 : 3200);
  });
})();
