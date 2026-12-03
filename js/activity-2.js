/* =========================================================
   activity-2.js - Station 2 "Establishment" (pages/activity-2.html)
   Four stages in ONE page:
     1 multiple choice  ->  2 drag & drop  ->  (case file 1)
     3 click the map corridors  ->  (case file 2)  ->  4 check the right boxes
     -> light animation + reading text -> "Service inaugurated!" -> Next station
   All the words live in js/activity-2-content.js.
   TIP: add ?launch=5 to the page address to make the finale peak after 5 seconds (for testing).
   ========================================================= */
(function () {
  var C = window.EST_CONTENT;
  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }
  function shuffled(a) {
    a = a.slice();
    if (!C.shuffle) return a;
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  var fb = $("feedback"), cont = $("continue");
  var stage = 1, onContinue = null;

  function setFeedback(msg, kind) {
    fb.textContent = msg || "";
    fb.className = "feedback" + (kind ? " is-" + kind : "") + (msg ? " fade-swap" : "");
  }
  function complete(next) { onContinue = next; cont.hidden = false; }

  function goTo(n) {
    var cur = $("stage-" + stage), nxt = $("stage-" + n);
    cont.hidden = true; setFeedback("");
    cur.classList.add("is-leaving");
    setTimeout(function () { cur.hidden = true; cur.classList.remove("is-leaving"); nxt.hidden = false; stage = n; }, 330);
  }

  cont.addEventListener("click", function () { var f = onContinue; onContinue = null; cont.hidden = true; setFeedback(""); if (f) f(); });

  /* ---------- case-file pop-up ---------- */
  function caseFile(data, after) {
    $("cf-lead").textContent = data.lead; $("cf-title").textContent = data.title;
    var body = $("cf-body"); body.innerHTML = "";
    data.paragraphs.forEach(function (t) { var p = el("p"); p.textContent = t; body.appendChild(p); });
    var box = $("casefile"); box.hidden = false; box.querySelector(".casefile__sheet").scrollTop = 0;
    $("cf-next").focus({ preventScroll: true });
    $("cf-next").onclick = function () { box.hidden = true; after(); };
  }

  /* =======================================================
     STAGE 1 - multiple choice
     ======================================================= */
  (function () {
    var box = $("s1-options"), done = false;
    shuffled(C.stage1.options).forEach(function (o) {
      var b = el("button", "opt"); b.type = "button"; b.textContent = o.text;
      b.addEventListener("click", function () {
        if (done) return;
        if (o.correct) {
          done = true; b.classList.add("is-correct");
          $$(".opt", box).forEach(function (x) { if (x !== b) { x.disabled = true; x.classList.add("is-dim"); } });
          b.disabled = true;
          setFeedback(o.feedback, "good");
          complete(function () { goTo(2); });
        } else {
          b.classList.add("is-wrong"); b.disabled = true;      // red, and they try again
          setFeedback(o.feedback, "bad");
        }
      });
      box.appendChild(b);
    });
  })();

  /* =======================================================
     STAGE 2 - drag and drop (mouse, touch, and click-to-pick for keyboards)
     ======================================================= */
  (function () {
    var tray = $("s2-tray"), pairs = $("s2-pairs"), locked = false, picked = null, drag = null;

    C.stage2.logos.forEach(function (l) {
      var slot = el("div", "tray__slot"); slot.setAttribute("data-home", l.id);
      var card = el("figure", "logo"); card.setAttribute("data-id", l.id);
      card.tabIndex = 0; card.setAttribute("role", "button"); card.setAttribute("aria-label", l.name + ". Drag it to a role, or press Enter to pick it up.");
      var img = el("img"); img.src = "../assets/images/establishment/" + l.img; img.alt = ""; img.draggable = false;
      var cap = el("figcaption"); cap.textContent = l.name;
      card.appendChild(img); card.appendChild(cap); slot.appendChild(card); tray.appendChild(slot);
    });
    shuffled(C.stage2.roles).forEach(function (r) {
      var row = el("div", "pair");
      var zone = el("div", "zone"); zone.setAttribute("data-want", r.answer);
      zone.tabIndex = 0; zone.setAttribute("role", "button"); zone.setAttribute("aria-label", "Drop zone. " + r.text);
      var p = el("p", "role"); p.textContent = r.text;
      row.appendChild(zone); row.appendChild(p); pairs.appendChild(row);
    });

    var zones = function () { return $$(".zone", pairs); };
    var home = function (card) { return tray.querySelector('.tray__slot[data-home="' + card.getAttribute("data-id") + '"]'); };

    function refresh() { zones().forEach(function (z) { z.classList.toggle("is-filled", !!z.querySelector(".logo")); }); }
    function place(card, zone) {
      if (zone.classList.contains("is-locked")) return;
      var origin = card.parentElement, occ = zone.querySelector(".logo");
      if (occ === card) return;
      zone.appendChild(card);
      if (occ) { (origin.classList.contains("zone") ? origin : home(occ)).appendChild(occ); }   // swap
      refresh();
      if (zones().every(function (z) { return z.querySelector(".logo"); })) evaluate();
    }
    function sendHome(card) { home(card).appendChild(card); refresh(); }
    function unpick() { if (picked) picked.classList.remove("is-picked"); picked = null; }

    function evaluate() {
      locked = true; unpick();
      var ok = true;
      zones().forEach(function (z) {
        var c = z.querySelector(".logo");
        if (c.getAttribute("data-id") === z.getAttribute("data-want")) { z.classList.add("is-right", "is-locked"); c.classList.add("is-locked"); }
        else { ok = false; z.classList.add("is-wrong"); }
      });
      if (ok) { setFeedback(C.stage2.correct, "good"); complete(function () { caseFile(C.caseFile1, function () { goTo(3); }); }); }
      else {
        setFeedback(C.stage2.error, "bad");
        setTimeout(function () {
          zones().forEach(function (z) { if (z.classList.contains("is-wrong")) { sendHome(z.querySelector(".logo")); z.classList.remove("is-wrong"); } });
          locked = false;
        }, 1500);
      }
    }

    /* pointer dragging */
    document.addEventListener("pointerdown", function (e) {
      var card = e.target.closest && e.target.closest("#stage-2 .logo");
      if (!card || locked || card.classList.contains("is-locked") || e.button > 0) return;
      e.preventDefault();
      var r = card.getBoundingClientRect();
      drag = { card: card, dx: e.clientX - r.left, dy: e.clientY - r.top, sx: e.clientX, sy: e.clientY, w: r.width, ghost: null, id: e.pointerId };
    });
    document.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.ghost && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) {
        drag.ghost = drag.card.cloneNode(true); drag.ghost.classList.add("ghost"); drag.ghost.style.width = drag.w + "px";
        document.body.appendChild(drag.ghost); drag.card.classList.add("is-dragging"); unpick();
      }
      if (drag.ghost) {
        drag.ghost.style.left = (e.clientX - drag.dx) + "px"; drag.ghost.style.top = (e.clientY - drag.dy) + "px";
        var t = document.elementFromPoint(e.clientX, e.clientY), z = t && t.closest(".zone");
        zones().forEach(function (zz) { zz.classList.toggle("is-over", zz === z && !zz.classList.contains("is-locked")); });
      }
    });
    function endDrag(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null;
      zones().forEach(function (z) { z.classList.remove("is-over"); });
      if (d.ghost) {
        d.ghost.remove(); d.card.classList.remove("is-dragging");
        var t = e.type === "pointerup" ? document.elementFromPoint(e.clientX, e.clientY) : null, z = t && t.closest(".zone");
        if (z) place(d.card, z); else if (d.card.parentElement.classList.contains("zone")) sendHome(d.card);   // dropped outside: back to the tray
      } else {                                                          // a plain click: pick up / put down
        if (picked === d.card) unpick(); else { unpick(); picked = d.card; picked.classList.add("is-picked"); }
      }
    }
    document.addEventListener("pointerup", endDrag);
    document.addEventListener("pointercancel", endDrag);

    /* click a zone while a logo is picked (also keyboard) */
    pairs.addEventListener("click", function (e) {
      var z = e.target.closest(".zone");
      if (z && picked && !locked) { var c = picked; unpick(); place(c, z); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var t = e.target;
      if (t.classList && t.classList.contains("logo") && !locked && !t.classList.contains("is-locked")) {
        e.preventDefault(); if (picked === t) unpick(); else { unpick(); picked = t; t.classList.add("is-picked"); }
      } else if (t.classList && t.classList.contains("zone") && picked && !locked) {
        e.preventDefault(); var c = picked; unpick(); place(c, t);
      }
    });
  })();

  /* =======================================================
     STAGE 3 - click the three corridors on the map
     ======================================================= */
  (function () {
    var seen = {}, count = 0, total = 3;
    var data = C.stage3.corridors;
    $$(".explainer").forEach(function (a) {
      var d = data[a.getAttribute("data-corridor")];
      a.querySelector("h4").textContent = d.title; a.querySelector("p").textContent = d.text;
    });
    function pick(g) {
      var k = g.getAttribute("data-corridor");
      if (seen[k]) return;
      seen[k] = true; count++;
      g.classList.add("is-lit");
      document.querySelector('.explainer[data-corridor="' + k + '"]').hidden = false;
      if (count === total) { setFeedback(C.stage3.done, "good"); complete(function () { caseFile(C.caseFile2, function () { goTo(4); }); }); }
    }
    $$(".corridor").forEach(function (g) {
      g.addEventListener("click", function () { pick(g); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(g); } });
    });
  })();

  /* =======================================================
     STAGE 4 - check the right boxes -> light show
     ======================================================= */
  (function () {
    var box = $("s4-checks"), rows = [], finished = false;
    shuffled(C.stage4.items).forEach(function (it) {
      var lab = el("label", "check"), inp = el("input"); inp.type = "checkbox";
      var b = el("span", "box"), t = el("span", "txt"); t.textContent = it.title + ": " + it.text;
      lab.appendChild(inp); lab.appendChild(b); lab.appendChild(t); box.appendChild(lab);
      rows.push({ lab: lab, inp: inp, ok: it.correct });
      inp.addEventListener("change", check);
    });
    function check() {
      if (finished) return;
      var sel = rows.filter(function (r) { return r.inp.checked; });
      var perfect = sel.length === rows.filter(function (r) { return r.ok; }).length && sel.every(function (r) { return r.ok; });
      if (perfect) {
        finished = true; box.classList.add("is-locked");
        rows.forEach(function (r) { r.inp.disabled = true; r.lab.classList.add(r.ok ? "is-good" : "is-dim"); });
        setFeedback(C.stage4.preparing, "good");
        setTimeout(startFinale, 1400);
      } else if (sel.length >= 4) setFeedback(C.stage4.incorrect, "bad");
      else setFeedback("");
    }
  })();

  /* =======================================================
     FINALE - an "intense light" animation that builds for ~30 s, peaks, then the dialogue appears
     ======================================================= */
  function startFinale() {
    var reduce = window.Tranvia && Tranvia.reduce;
    var q = parseFloat(new URLSearchParams(location.search).get("launch"));
    var secs = q > 0 ? q : (reduce ? C.reducedMotionSeconds : C.launchSeconds);

    var ov = $("launch"), cv = $("launch-fx"), ctx = cv.getContext("2d");
    var R = C.reading, F = C.final;
    $("read-eyebrow").textContent = R.eyebrow; $("read-title").textContent = R.title;
    var rb = $("read-body"); rb.innerHTML = ""; R.paragraphs.forEach(function (t) { var p = el("p"); p.textContent = t; rb.appendChild(p); });
    $("final-title").textContent = F.title; $("final-text").textContent = F.text;
    var fbtn = $("final-btn"); fbtn.textContent = F.button; fbtn.className = "btn"; fbtn.setAttribute("data-go", F.nextPage);

    ov.hidden = false; requestAnimationFrame(function () { ov.classList.add("is-on"); });

    var dpr = Math.min(2, window.devicePixelRatio || 1), W = 0, H = 0;
    function resize() { W = cv.width = Math.round(innerWidth * dpr); H = cv.height = Math.round(innerHeight * dpr); }
    resize(); window.addEventListener("resize", resize);

    var t0 = performance.now(), peakAt = t0 + secs * 1000, peaked = false, peakT = 0;
    var bolts = [], rings = [], sparks = [], lastBolt = 0, lastRing = 0, fill = $("charge-fill");
    var lerp = function (a, b, t) { return a + (b - a) * t; };

    function bolt(x1, y1, x2, y2, disp, depth, out) {
      if (depth === 0) { out.push([x2, y2]); return; }
      var mx = (x1 + x2) / 2 + (Math.random() - .5) * disp, my = (y1 + y2) / 2 + (Math.random() - .5) * disp;
      bolt(x1, y1, mx, my, disp / 2, depth - 1, out); bolt(mx, my, x2, y2, disp / 2, depth - 1, out);
    }
    function spawnBolt(now) {
      var side = Math.random() * 4 | 0, x, y;
      if (side === 0) { x = Math.random() * W; y = 0; } else if (side === 1) { x = W; y = Math.random() * H; }
      else if (side === 2) { x = Math.random() * W; y = H; } else { x = 0; y = Math.random() * H; }
      var cx = W / 2 + (Math.random() - .5) * W * .22, cy = H / 2 + (Math.random() - .5) * H * .22, pts = [[x, y]];
      bolt(x, y, cx, cy, Math.hypot(W, H) * .13, 6, pts);
      bolts.push({ pts: pts, born: now, life: 150 + Math.random() * 170 });
    }
    function intensity(now) {
      if (!peaked) return Math.pow(Math.max(0, Math.min(1, (now - t0) / (secs * 1000))), 1.7);   // clamped: the first frame can predate t0
      return .3 + .7 * Math.exp(-((now - peakT) / 1000) * 1.1);                // calm warm afterglow
    }

    function peak(now) {
      peaked = true; peakT = now;
      var fl = $("flash"); if (!reduce) fl.classList.add("go");
      for (var i = 0; i < 6; i++) rings.push({ born: now + i * 160 });
      for (i = 0; i < 12; i++) spawnBolt(now);
      for (i = 0; i < 220; i++) { var a = Math.random() * 6.283, s = (2 + Math.random() * 9) * dpr; sparks.push({ x: W / 2, y: H / 2, vx: Math.cos(a) * s, vy: Math.sin(a) * s, born: now, life: 700 + Math.random() * 900 }); }
      fill.style.width = "100%";
      setTimeout(function () {                                                     // swap the reading card for the dialogue just after the flash
        $("read-card").hidden = true; var fc = $("final-card"); fc.hidden = false; fbtn.focus({ preventScroll: true });
      }, reduce ? 0 : 420);
    }

    function frame(now) {
      var I = intensity(now), cx = W / 2, cy = H / 2, dim = Math.max(W, H);
      if (!peaked) {
        fill.style.width = Math.max(0, Math.min(100, (now - t0) / (secs * 10))) + "%";
        if (now >= peakAt) peak(now);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(9,6,3," + (reduce ? 1 : .3) + ")"; ctx.fillRect(0, 0, W, H);          // background + motion trails
      if (!reduce) { var sh = I * I * 5 * dpr; ctx.translate((Math.random() - .5) * sh, (Math.random() - .5) * sh); }
      ctx.globalCompositeOperation = "lighter";

      /* central glow */
      var r = dim * (.1 + .85 * I), g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, "rgba(255,248,225," + (.15 + .75 * I) + ")");
      g.addColorStop(.25, "rgba(255,205,100," + (.12 + .45 * I) + ")");
      g.addColorStop(.6, "rgba(255,140,30," + (.05 + .2 * I) + ")");
      g.addColorStop(1, "rgba(255,100,0,0)");
      ctx.fillStyle = g; ctx.fillRect(-20, -20, W + 40, H + 40);

      /* rotating light rays */
      var n = 14, rot = now * .00012 * (1 + 4 * I);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
      for (var i = 0; i < n; i++) {
        var a = i / n * 6.283, rg = ctx.createLinearGradient(0, 0, Math.cos(a) * dim * .8, Math.sin(a) * dim * .8);
        rg.addColorStop(0, "rgba(255,225,150," + (.03 + .26 * I) + ")"); rg.addColorStop(1, "rgba(255,200,100,0)");
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a - .05) * dim, Math.sin(a - .05) * dim); ctx.lineTo(Math.cos(a + .05) * dim, Math.sin(a + .05) * dim);
        ctx.closePath(); ctx.fillStyle = rg; ctx.fill();
      }
      ctx.restore();

      if (!reduce) {
        /* expanding rings (they come faster as the charge builds) */
        if (!peaked && now - lastRing > lerp(1900, 260, I)) { rings.push({ born: now }); lastRing = now; }
        rings = rings.filter(function (o) { return now - o.born < 1700; });
        rings.forEach(function (o) {
          var age = (now - o.born) / 1700; if (age < 0) return;
          ctx.strokeStyle = "rgba(255,214,120," + ((1 - age) * (.25 + .5 * I)) + ")"; ctx.lineWidth = (2 + 6 * I) * dpr;
          ctx.beginPath(); ctx.arc(cx, cy, age * dim * .6, 0, 6.283); ctx.stroke();
        });

        /* lightning bolts (thin, kept to a few per second so nothing strobes) */
        if (now - lastBolt > lerp(1500, 170, I)) { var k = 1 + (I > .5 ? 1 : 0) + (I > .85 ? 1 : 0); while (k--) spawnBolt(now); lastBolt = now; }
        bolts = bolts.filter(function (b) { return now - b.born < b.life; });
        ctx.lineJoin = "round"; ctx.lineCap = "round";
        bolts.forEach(function (b) {
          var al = (1 - (now - b.born) / b.life) * (.6 + Math.random() * .4);
          ctx.beginPath(); ctx.moveTo(b.pts[0][0], b.pts[0][1]); for (var j = 1; j < b.pts.length; j++) ctx.lineTo(b.pts[j][0], b.pts[j][1]);
          ctx.strokeStyle = "rgba(255,170,40," + .22 * al + ")"; ctx.lineWidth = 11 * dpr; ctx.stroke();
          ctx.strokeStyle = "rgba(255,225,150," + .6 * al + ")"; ctx.lineWidth = 4 * dpr; ctx.stroke();
          ctx.strokeStyle = "rgba(255,255,255," + .95 * al + ")"; ctx.lineWidth = 1.5 * dpr; ctx.stroke();
        });

        /* sparks */
        var spawn = I * 4; while (spawn > 0) {
          if (Math.random() < Math.min(1, spawn)) { var an = Math.random() * 6.283, sp = (1.5 + Math.random() * 4) * (.6 + I * 1.6) * dpr;
            sparks.push({ x: cx + Math.cos(an) * 30 * dpr, y: cy + Math.sin(an) * 30 * dpr, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, born: now, life: 600 + Math.random() * 700 }); }
          spawn -= 1;
        }
        sparks = sparks.filter(function (s) { return now - s.born < s.life; });
        ctx.lineWidth = 1.6 * dpr;
        sparks.forEach(function (s) {
          s.x += s.vx; s.y += s.vy; var al = 1 - (now - s.born) / s.life;
          ctx.strokeStyle = "rgba(255," + (190 + 60 * al | 0) + "," + (100 + 140 * al | 0) + "," + al + ")";
          ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 3, s.y - s.vy * 3); ctx.stroke();
        });
      }
      if (!document.hidden) requestAnimationFrame(frame); else setTimeout(function () { requestAnimationFrame(frame); }, 400);
    }
    requestAnimationFrame(frame);
  }
})();
