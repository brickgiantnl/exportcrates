/* Export Crates — gedeelde kop en voet voor de publieke pagina's.
   Gebruik: <body data-root="../" data-nav="kennisbank"> en een <div id="site-kop"></div> / <div id="site-voet"></div>.
   data-root = pad naar de hoofdmap (leeg op de hoofdmap, "../" in een submap). */
(function () {
  var b = document.body;
  var r = b.getAttribute("data-root") || "";
  var actief = b.getAttribute("data-nav") || "";
  var items = [
    ["home", "index.html", "Home"],
    ["kennisbank", "kennisbank/index.html", "Kennisbank"],
    ["tools", "tools/index.html", "Tools"],
    ["contact", "contact.html", "Contact"]
  ];
  var nav = items.map(function (i) {
    return '<a href="' + r + i[1] + '"' + (i[0] === actief ? ' class="actief"' : "") + ">" + i[2] + "</a>";
  }).join("") + '<a class="cta" href="' + r + 'portaal.html">Klantenportaal</a>';

  var kop = document.getElementById("site-kop");
  if (kop) {
    kop.outerHTML =
      '<header class="site-kop">' +
      '<a class="merk" href="' + r + 'index.html"><div class="merk-logo">▣</div><div>' +
      '<div class="merk-naam">Export&nbsp;Crates</div>' +
      '<div class="merk-sub">kennis en tools voor verpakken, stuwen en verzenden</div></div></a>' +
      '<nav class="site-nav">' + nav + "</nav></header>";
  }
  var voet = document.getElementById("site-voet");
  if (voet) {
    voet.outerHTML =
      '<footer class="site-voet"><div class="wrap">' +
      "<div>© " + new Date().getFullYear() + " Export Crates · een initiatief van Export Packing B.V.</div>" +
      '<div><a href="' + r + 'kennisbank/index.html">Kennisbank</a> · <a href="' + r + 'tools/index.html">Tools</a> · ' +
      '<a href="' + r + 'contact.html">Contact</a></div>' +
      "</div></footer>";
  }
})();
