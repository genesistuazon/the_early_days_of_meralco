/* forum.js - forum.html : sticky-note wall (3 notes at a time) + "write a note" composer */
(function () {
  var C = window.TRANVIA_CONFIG, PER = C.notesPerPage || 3;
  var $ = function (id) { return document.getElementById(id); };
  var slots = { left: $("note-left"), center: $("note-center"), right: $("note-right") };
  var order = ["center", "left", "right"];          // newest note goes in the middle
  var notes = [], page = 0;

  $("question").textContent = C.forumQuestion;
  if (!NotesStore.isLive) {
    $("banner").textContent = "Demo mode \u2014 notes are only saved in this browser. Add your Firebase keys in js/config.js to make them permanent for everyone.";
  }

  function pages() { return Math.max(1, Math.ceil(notes.length / PER)); }

  function fill(slot, note, hint) {
    var body = slots[slot].querySelector(".note__body");
    body.innerHTML = "";
    var t = document.createElement("div"); t.className = "note__text";
    if (note) {
      t.textContent = note.text;
      if (note.text.length > 170) t.classList.add("is-xlong"); else if (note.text.length > 90) t.classList.add("is-long");
      body.appendChild(t);
      var n = document.createElement("div"); n.className = "note__name";
      n.textContent = note.name ? "\u2014 " + note.name : ""; body.appendChild(n);
    } else if (hint) {
      t.textContent = hint; t.classList.add("is-hint"); body.appendChild(t);
    }
  }

  function render(animate) {
    var chunk = notes.slice(page * PER, page * PER + PER);
    order.forEach(function (slot, i) {
      var hint = (!notes.length && slot === "center") ? "Be the first to leave a note!" : "";
      fill(slot, chunk[i], hint);
      if (animate) { slots[slot].classList.remove("drop"); void slots[slot].offsetWidth; slots[slot].classList.add("drop"); }
    });
    var multi = pages() > 1;
    $("next").classList.toggle("is-hidden", !multi);
    $("prev").classList.toggle("is-hidden", !multi || page === 0);
  }

  function load(animate) {
    return NotesStore.list().then(function (rows) { notes = rows; if (page >= pages()) page = 0; render(animate); })
      .catch(function () {
        $("banner").textContent = "Couldn't load notes right now. Please check your connection and try again.";
        render(false);
      });
  }

  $("next").addEventListener("click", function () { page = (page + 1) % pages(); render(true); });
  $("prev").addEventListener("click", function () { page = Math.max(0, page - 1); render(true); });

  /* ---- composer ---- */
  var modal = $("composer"), ta = $("c-text"), nm = $("c-name"), cnt = $("c-count"), err = $("c-error"), post = $("c-post");
  var MAX = C.maxNoteChars || 240; ta.maxLength = MAX;
  function open() { err.textContent = ""; modal.classList.add("is-open"); setTimeout(function () { if (!modal.contains(document.activeElement)) ta.focus(); }, 50); }
  function close() { modal.classList.remove("is-open"); }
  $("write").addEventListener("click", open);
  $("c-cancel").addEventListener("click", close);
  modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  ta.addEventListener("input", function () { cnt.textContent = ta.value.length + " / " + MAX; });

  $("c-form").addEventListener("submit", function (e) {
    e.preventDefault();
    if ($("c-hp").value) return;                                  // bots fill the hidden field
    var text = ta.value.trim();
    if (text.length < 2) { err.textContent = "Write a few words first."; return; }
    var last = Number(sessionStorage.getItem("tranvia:lastPost") || 0);
    if (Date.now() - last < 15000) { err.textContent = "Easy there - please wait a few seconds before posting again."; return; }
    post.disabled = true; err.textContent = "";
    NotesStore.add({ text: text, name: nm.value }).then(function () {
      sessionStorage.setItem("tranvia:lastPost", String(Date.now()));
      ta.value = ""; cnt.textContent = "0 / " + MAX; close(); page = 0;
      return load(true);
    }).catch(function () { err.textContent = "Couldn't post your note. Please try again."; })
      .then(function () { post.disabled = false; });
  });

  cnt.textContent = "0 / " + MAX;
  load(true);
})();
