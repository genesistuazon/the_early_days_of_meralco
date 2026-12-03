/* header.js - prints the top bar. Edit BRAND / links here and every page updates.
   Loaded with a data-root attribute: "" on index.html, "../" on pages/*.html   */
(function () {
  var BRAND = "Lacabe, Nioko, Postrado, Tuazon, Yu";                       // <- logo / site name goes here
  var root = document.currentScript.getAttribute("data-root") || "";
  var html =
    '<header class="site-header">' +
      '<p class="brand">' + BRAND + '</p>' +
      '<nav>' +
        '<a href="' + root + 'index.html" data-go>Home</a>' +
        '<a href="' + root + 'pages/intro.html" data-go>About</a>' +
        '<a href="' + root + 'pages/references.html#more" data-go>References</a>' +
      '</nav>' +
    '</header>';
  document.currentScript.insertAdjacentHTML("beforebegin", html);
})();
