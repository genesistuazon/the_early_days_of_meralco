/* =========================================================
   config.js  -  the one place to edit site-wide settings
   ========================================================= */
window.TRANVIA_CONFIG = {

  /* ---- FORUM ---- */
  forumQuestion: "Which mattered most in Meralco's early rise: money, politics, or technology?", // [PLACEHOLDER] replace with your final question
  maxNoteChars: 240,      // longest note a viewer can post
  notesPerPage: 3,        // sticky notes visible at once (left / centre / right)

  /* Permanent notes need a free Firebase (Firestore) project - see README.md, step "Forum".
     Leave both blank and the forum runs in DEMO MODE (notes only saved in that browser). */
  firebase: {
    projectId: "",        // e.g. "early-days-of-meralco"
    apiKey: "",           // Firebase web API key
    collection: "notes"
  }
};
