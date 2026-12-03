/* header.js - prints the top bar. Edit BRAND / links here and every page updates.
   Loaded with a data-root attribute: "" on index.html, "../" on pages/*.html   */
(function () {
  var BRAND = "The Early Days of Meralco";                       // <- logo / site name goes here
  var root = document.currentScript.getAttribute("data-root") || "";
  var html =
    '<header class="site-header">' +
      '<p class="brand">' + BRAND + '</p>' +
      '<nav>' +
        '<a href="' + root + 'index.html" data-go>Home</a>' +
        '<a href="' + root + 'pages/about.html" data-go>About</a>' +
        '<a href="' + root + 'pages/about.html#more" data-go>More</a>' +
      '</nav>' +
    '</header>';
  document.currentScript.insertAdjacentHTML("beforebegin", html);
})();
