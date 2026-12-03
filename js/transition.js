/* =========================================================
   transition.js - transition-1/2/3.html
   Builds the track scene, then drives the tram along it.
   The <main id="ride"> tag on each page says where to go:
     data-from="start|1|2"   data-to="1|2|3"   data-next="station-1.html"
   Click the button -> tram rides the track -> auto-redirects (no click needed on arrival).
   ========================================================= */
(function () {
  var main  = document.getElementById("ride");
  var scene = document.getElementById("scene");
  var btn   = document.getElementById("go");
  var from  = main.dataset.from, to = main.dataset.to, next = main.dataset.next;

  /* ---- scene coordinate box: x -500..900, y 0..1100 (the track image sits at 0,0 and is 898x960) ---- */
  var OX = 500, W = 1400, H = 1100;
  var pctX = function (x) { return ((x + OX) / W * 100).toFixed(3) + "%"; };
  var pctY = function (y) { return (y / H * 100).toFixed(3) + "%"; };

  /* ---- 1. path = short lead-in (depot -> first pin) + the traced track ---- */
  var lead = [], P0 = [-420, 1010], C1 = [-300, 1075], C2 = [-120, 900], P3 = TRACK_POINTS[0];
  for (var i = 0; i <= 40; i++) {
    var t = i / 40, u = 1 - t;
    lead.push([
      u*u*u*P0[0] + 3*u*u*t*C1[0] + 3*u*t*t*C2[0] + t*t*t*P3[0],
      u*u*u*P0[1] + 3*u*u*t*C1[1] + 3*u*t*t*C2[1] + t*t*t*P3[1]
    ]);
  }
  var pts = lead.concat(TRACK_POINTS.slice(1));
  var cum = [0];
  for (var k = 1; k < pts.length; k++) {
    cum.push(cum[k-1] + Math.hypot(pts[k][0]-pts[k-1][0], pts[k][1]-pts[k-1][1]));
  }
  var toD = function (a) { return "M" + a.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L"); };
  var trackIdx = function (n) { return lead.length - 1 + n; };      // index of TRACK_POINTS[n] inside pts

  /* ---- 2. DOM ---- */
  var NS = "http://www.w3.org/2000/svg";
  scene.innerHTML =
    '<div class="scene-fit" id="fit">' +
      '<svg class="scene-svg" viewBox="' + (-OX) + ' 0 ' + W + ' ' + H + '" aria-hidden="true">' +
        '<image href="../assets/images/track.webp" x="0" y="0" width="898" height="960"/>' +
        '<path class="lead" d="' + toD(lead) + '"/>' +
        '<path id="route" d="' + toD(pts) + '" fill="none" stroke="none"/>' +
      '</svg>' +
      '<img class="scene-tram" id="tram" src="../assets/images/tram-small.webp" alt="Tranvia">' +
    '</div>';
  var fit = document.getElementById("fit"), tram = document.getElementById("tram"), route = document.getElementById("route");

  /* station labels - [name, subtitle, top-left x, top-left y] in scene units */
  var STATIONS = {
    1: ["Station 1", "Pre-establishment", -10, 962],
    2: ["Station 2", "Establishment",     455, 618],
    3: ["Station 3", "Expansion",         735, 150]
  };
  var labels = {};
  Object.keys(STATIONS).forEach(function (n) {
    var s = STATIONS[n], el = document.createElement("div");
    el.className = "station";
    el.style.left = pctX(s[2]); el.style.top = pctY(s[3]);
    el.innerHTML = '<span class="station__tag">' + s[0] + '</span><span class="station__name">' + s[1] + '</span>';
    fit.appendChild(el); labels[n] = el;
  });

  /* ---- 3. where the tram waits at each stop: [length along path, dx, dy] (dx/dy nudge it beside the pin) ---- */
  var STOPS = {
    "start": { len: 0,                          off: [0, 0] },
    "1":     { len: cum[lead.length-1] - 235,   off: [0, 0] },
    "2":     { len: cum[trackIdx(62)],          off: [150, -70] },
    "3":     { len: cum[trackIdx(190)],         off: [-150, -5] }
  };

  function place(len, off, bob) {
    var p = route.getPointAtLength(len);
    tram.style.left = pctX(p.x + off[0]);
    tram.style.top  = pctY(p.y + off[1] + (bob || 0) + 14);
  }
  function mark(stopNow) {
    Object.keys(labels).forEach(function (n) {
      labels[n].classList.toggle("is-current", String(n) === String(stopNow));
      labels[n].classList.toggle("is-visited", Number(n) < Number(stopNow === "start" ? 0 : stopNow));
    });
  }

  place(STOPS[from].len, STOPS[from].off);
  mark(from);

  /* ---- 4. ride ---- */
  var ease = function (t) { return t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2; };
  function ride(done) {
    var a = STOPS[from], b = STOPS[to], dist = b.len - a.len;
    var dur = Tranvia.reduce ? 500 : Math.max(2600, dist / 0.26);       // ~260 units per second
    var t0 = null;
    mark(null);
    (function frame(now) {
      if (t0 === null) t0 = now;
      var p = Math.min(1, (now - t0) / dur), e = ease(p);
      var off = [a.off[0] + (b.off[0]-a.off[0]) * e, a.off[1] + (b.off[1]-a.off[1]) * e];
      var bob = Tranvia.reduce ? 0 : Math.sin(now / 85) * 1.8 * Math.sin(Math.PI * p);   // little rattle while moving
      place(a.len + dist * e, off, bob);
      if (p < 1) requestAnimationFrame(frame); else done();
    })(performance.now());
  }

  btn.addEventListener("click", function () {
    btn.disabled = true;
    btn.textContent = main.dataset.riding || "All aboard...";
    ride(function () {
      mark(to);
      // arrived - no click needed, go straight to the next page
      setTimeout(function () { Tranvia.go(next); }, 1100);
    });
  });
})();
