/* =========================================================
   notes-store.js - where forum notes live.
   - If js/config.js has a Firebase projectId + apiKey -> notes are saved in Firestore (permanent, shared by everyone).
   - Otherwise -> DEMO MODE: saved in this browser's localStorage only.
   Uses Firestore's plain REST API, so there is no SDK to install.
   ========================================================= */
(function () {
  var C = window.TRANVIA_CONFIG, F = C.firebase || {};
  var live = !!(F.projectId && F.apiKey);
  var col = F.collection || "notes";
  var base = "https://firestore.googleapis.com/v1/projects/" + encodeURIComponent(F.projectId || "") + "/databases/(default)/documents";

  function clean(s, max) { return String(s || "").replace(/\s+/g, " ").trim().slice(0, max); }

  var Firestore = {
    list: function () {
      return fetch(base + ":runQuery?key=" + encodeURIComponent(F.apiKey), {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ structuredQuery: {
          from: [{ collectionId: col }],
          orderBy: [{ field: { fieldPath: "createdAt" }, direction: "DESCENDING" }],
          limit: 300
        } })
      }).then(function (r) { if (!r.ok) throw new Error("list " + r.status); return r.json(); })
        .then(function (rows) {
          return rows.filter(function (r) { return r.document; }).map(function (r) {
            var f = r.document.fields || {};
            return { text: (f.text || {}).stringValue || "", name: (f.name || {}).stringValue || "",
                     at: (f.createdAt || {}).timestampValue || "" };
          });
        });
    },
    add: function (n) {
      return fetch(base + "/" + col + "?key=" + encodeURIComponent(F.apiKey), {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fields: {
          text: { stringValue: n.text }, name: { stringValue: n.name },
          createdAt: { timestampValue: new Date().toISOString() }
        } })
      }).then(function (r) { if (!r.ok) throw new Error("add " + r.status); });
    }
  };

  var KEY = "tranvia:notes:v1";
  var Local = {
    list: function () {
      var a = []; try { a = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) {}
      return Promise.resolve(a.sort(function (x, y) { return (y.at || "").localeCompare(x.at || ""); }));
    },
    add: function (n) {
      var a = []; try { a = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) {}
      a.push({ text: n.text, name: n.name, at: new Date().toISOString() });
      try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {}
      return Promise.resolve();
    }
  };

  var impl = live ? Firestore : Local;
  window.NotesStore = {
    isLive: live,
    list: function () { return impl.list(); },
    add: function (note) {
      return impl.add({ text: clean(note.text, C.maxNoteChars || 240), name: clean(note.name, 30) });
    }
  };
})();
