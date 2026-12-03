/* =========================================================
   activity-3-content.js  -  the words + audio for the Station 3 activity
   (the people's pictures and their clickable outlines are in pages/activity-3.html)
   ========================================================= */
window.EXP_CONTENT = {

  // true  = the Reveal button appears once every person's "Hear my thoughts" has been pressed
  // false = it appears once every person has simply been opened
  requireAllHeard: true,

  // where the "Continue" button after the reveal goes (inside /pages)
  nextPage: "destination.html",

  /* id must match data-id in activity-3.html.
     audio = PLACEHOLDER file names: put your mp3 files in assets/audio/ with these names (or change the names here).
     focus = how the person is placed in the big "thoughts" view:  x = distance from the left edge,
             h = height (100% = the full height of the page area),  b = how far the feet are cropped below the bottom edge (bigger negative = more cropped),  tag = how far up the name tag sits */
  people: [
    { id: "commuter",
      name: "Filipino Commuter",
      image: "person-commuter.webp",
      audio: "../assets/audio/filipino-commuter.mp3",
      quote: "With so many people riding the tranvía, how will it accommodate our transportation needs?",
      focus: { x: "15%", h: "108%", b: "-22%", tag: "12%" } },

    { id: "suburban",
      name: "Suburban Resident",
      image: "person-suburban.webp",
      audio: "../assets/audio/suburban-resident.mp3",
      quote: "I live outside central Manila, but my livelihood depends on the city. Wouldn't it be more convenient if the tranvía reached our community?",
      focus: { x: "14%", h: "106%", b: "-22%", tag: "12%" } },

    { id: "merchant",
      name: "Filipino Merchant",
      image: "person-merchant.webp",
      audio: "../assets/audio/filipino-merchant.mp3",
      quote: "The tranvía carries people across Manila, but what about our merchandise? The railway could also help us transport goods between different parts of the city.",
      focus: { x: "8%", h: "100%", b: "-14%", tag: "10%" } },

    { id: "official",
      name: "American Official",
      image: "person-official.webp",
      audio: "../assets/audio/american-official.mp3",
      quote: "The expansion of Manila’s transportation system is a matter of public interest. However, private companies must operate according to the conditions established by the government.",
      focus: { x: "15%", h: "108%", b: "-21%", tag: "10%" } },

    { id: "investor",
      name: "American Investor",
      image: "person-investor.webp",
      audio: "../assets/audio/american-investor.mp3",
      quote: "Every additional railway line presents a new business opportunity! If the tranvía can transport passengers and goods, the company could generate additional revenue.",
      focus: { x: "16%", h: "110%", b: "-16%", tag: "12%" } }
  ]
};
