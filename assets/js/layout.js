/* Shared header & footer.
   Included synchronously as <script src="assets/js/layout.js" data-part="header|footer">
   so the markup is in place before first paint (no flash). When the site moves to a
   CMS / framework, these become real template partials. */
(function () {
  var NAV = [
    { label: "Home", href: "index.html", key: "home" },
    { label: "About", key: "about", children: [
      { label: "About Us", href: "about.html", key: "about", note: "Our two units and shared purpose" },
      { label: "The Order", href: "the-order.html", key: "order", note: "Knights of St. John International" },
      { label: "Mission & Values", href: "mission-values.html", key: "mission", note: "What guides our service" }
    ]},
    { label: "Our Units", key: "units", children: [
      { label: "Commandery 1016", href: "commandery-1016.html", key: "c1016", note: "Magodo, Lagos" },
      { label: "Laux 881", href: "laux-881.html", key: "l881", note: "Profile & pathway" }
    ]},
    { label: "Activities", key: "activities", children: [
      { label: "Activities", href: "activities.html", key: "activities", note: "Faith, charity and service" },
      { label: "Faith & Family", href: "faith-family.html", key: "faith", note: "Stronger families & communities" }
    ]},
    { label: "News & Events", key: "news", children: [
      { label: "News & Events", href: "news-events.html", key: "news", note: "Announcements and dates" },
      { label: "Gallery", href: "gallery.html", key: "gallery", note: "Approved photographs" }
    ]},
    { label: "Contact", href: "contact.html", key: "contact" }
  ];

  var ARROW = '<svg class="arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" stroke-width="1.6"/></svg>';
  var CHEV = '<svg class="chev" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M1 3l4 4 4-4" stroke="currentColor" stroke-width="1.4"/></svg>';
  // Site brand lockup (emblem + title)
  var BRAND = '<a class="brand" href="index.html" aria-label="Knights of St. John International — Commandery 1016 &amp; Laux 881, home">' +
    '<span class="brand-mark" aria-hidden="true"><img src="assets/images/logo.png" alt="" width="52" height="52" decoding="async"></span>' +
    '<span class="brand-text"><strong>Knights of St. John</strong><span>Commandery 1016 · Laux 881</span></span></a>';

  var me = document.currentScript;
  var part = me.getAttribute("data-part");
  var page = document.body.getAttribute("data-page") || "";

  function isActive(item) {
    if (item.key === page) return true;
    return !!(item.children && item.children.some(function (c) { return c.key === page; }));
  }
  function cur(key) { return key === page ? ' aria-current="page"' : ""; }

  if (part === "header") {
    var desktop = NAV.map(function (item) {
      var cls = "nav-item" + (isActive(item) ? " is-active" : "");
      if (!item.children) return '<li class="' + cls + '"><a class="nav-link" href="' + item.href + '"' + cur(item.key) + ">" + item.label + "</a></li>";
      var sub = item.children.map(function (c) {
        return '<li><a href="' + c.href + '"' + cur(c.key) + "><strong>" + c.label + "</strong><span>" + c.note + "</span></a></li>";
      }).join("");
      return '<li class="' + cls + '"><button class="nav-link" type="button" aria-haspopup="true">' + item.label + CHEV + '</button><ul class="dropdown">' + sub + "</ul></li>";
    }).join("");

    var mobile = NAV.map(function (item, i) {
      var links = item.children
        ? item.children.map(function (c) { return '<a href="' + c.href + '"' + cur(c.key) + ">" + c.label + "</a>"; }).join("")
        : '<a href="' + item.href + '"' + cur(item.key) + ">" + item.label + "</a>";
      return '<div class="mobile-group" style="transition-delay:' + (200 + i * 60) + 'ms">' + (item.children ? "<h4>" + item.label + "</h4>" : "") + links + "</div>";
    }).join("");

    me.insertAdjacentHTML("beforebegin",
      '<a class="skip-link" href="#main">Skip to content</a>' +
      '<div class="scroll-progress" aria-hidden="true"></div>' +
      '<div class="page-curtain" aria-hidden="true"></div>' +
      '<header class="site-header" id="site-header"><div class="container header-inner">' + BRAND +
      '<nav aria-label="Main"><ul class="nav">' + desktop + "</ul></nav>" +
      '<a class="btn btn--gold header-cta" href="join.html">Express Interest' + ARROW + "</a>" +
      '<button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>' +
      "</div></header>" +
      '<div class="mobile-menu" id="mobile-menu" aria-label="Mobile">' + mobile +
      '<a class="btn btn--gold" href="join.html">Express Interest' + ARROW + "</a></div>"
    );
  }

  if (part === "footer") {
    me.insertAdjacentHTML("beforebegin",
      '<footer class="site-footer"><div class="container">' +
      '<p class="footer-motto" data-reveal>Faith in Action. <em>Charity in Service.</em> Unity in Brotherhood.</p>' +
      '<div class="footer-grid">' +
        '<div class="footer-brand">' + BRAND +
        "<p>The joint website of Knights of St. John International, Commandery 1016 and Laux 881 — Magodo, Lagos, Nigeria.</p></div>" +
        '<div><h4>Explore</h4><ul><li><a href="about.html">About Us</a></li><li><a href="the-order.html">The Order</a></li><li><a href="mission-values.html">Mission &amp; Values</a></li><li><a href="activities.html">Activities</a></li><li><a href="faith-family.html">Faith &amp; Family</a></li></ul></div>' +
        '<div><h4>Our Units</h4><ul><li><a href="commandery-1016.html">Commandery 1016</a></li><li><a href="laux-881.html">Laux 881</a></li><li><a href="news-events.html">News &amp; Events</a></li><li><a href="gallery.html">Gallery</a></li></ul></div>' +
        '<div><h4>Connect</h4><ul><li><a href="join.html">Join / Express Interest</a></li><li><a href="contact.html">Contact</a></li><li><a href="privacy.html">Privacy Notice</a></li></ul></div>' +
      "</div>" +
      '<div class="footer-bottom"><p class="footer-disclaimer">&copy; Knights of St. John 2026 &middot; Commandery 1016 &amp; Laux 881, Magodo, Lagos. All rights reserved.</p>' +
      '<button class="to-top" type="button" data-to-top>Back to top ↑</button></div>' +
      "</div></footer>"
    );
  }
})();
