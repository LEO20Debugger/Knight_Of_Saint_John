/* Site behaviour & motion. No dependencies. */
(function () {
  "use strict";
  var doc = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Split text into animated words ---------- */
  $$("[data-split]").forEach(function (el) {
    var base = el.getAttribute("data-split-delay") || 200;
    var i = 0;
    // Each child line (<span class="line">) keeps its own mask; plain text becomes one line.
    var lines = el.querySelectorAll(".line").length ? $$(".line", el) : [el];
    lines.forEach(function (line) {
      var html = line.innerHTML.trim();
      var parts = html.split(/(<[^>]+>|\s+)/).filter(Boolean);
      var out = "", openTag = "";
      parts.forEach(function (p) {
        if (/^\s+$/.test(p)) { out += " "; return; }
        if (/^<\/?\w/.test(p)) { if (p[1] === "/") { openTag = ""; } else { openTag = p; } return; }
        var word = openTag ? openTag + p + "</" + openTag.match(/^<(\w+)/)[1] + ">" : p;
        out += '<span class="split-mask"><span class="split-word" style="--i:' + (i++) + ";--base:" + base + 'ms">' + word + "</span></span>";
      });
      line.innerHTML = out;
      line.classList.add("split-line");
    });
    el.classList.add("split-ready");
  });

  window.addEventListener("load", function () { doc.classList.add("is-loaded"); });
  // Safety: show content even if load is slow (e.g. web fonts)
  setTimeout(function () { doc.classList.add("is-loaded"); }, 1200);

  /* ---------- Stagger children ---------- */
  $$("[data-stagger]").forEach(function (group) {
    var step = parseInt(group.getAttribute("data-stagger"), 10) || 90;
    $$("[data-reveal]", group).forEach(function (el, i) { el.style.setProperty("--d", i * step + "ms"); });
  });

  /* ---------- Reveal on scroll ---------- */
  var revealables = $$("[data-reveal], .reveal-mask, .media, .step, [data-split]:not(.hero [data-split])");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Header: solid on scroll, hide on scroll down ---------- */
  var header = $("#site-header");
  var progress = $(".scroll-progress");
  var lastY = window.scrollY, ticking = false;
  var heroBg = $(".hero-bg");
  function onScroll() {
    var y = window.scrollY;
    if (header) {
      header.classList.toggle("is-scrolled", y > 40);
      var hide = y > 400 && y > lastY && !doc.classList.contains("menu-open");
      header.classList.toggle("is-hidden", hide);
    }
    if (progress) {
      var max = document.body.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    }
    if (heroBg && !reduce && y < window.innerHeight * 1.2) {
      heroBg.style.transform = "translate3d(0," + y * 0.3 + "px,0)";
    }
    lastY = y; ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = $(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = doc.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && doc.classList.contains("menu-open")) toggle.click();
    });
  }

  /* ---------- Page transitions (internal links) ---------- */
  if (!reduce) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      var href = a.getAttribute("href");
      if (!href || href[0] === "#" || a.target === "_blank" || /^(mailto:|tel:|https?:)/.test(href)) return;
      if (a.hasAttribute("download")) return;
      e.preventDefault();
      doc.classList.add("is-leaving");
      setTimeout(function () { window.location.href = href; }, 480);
    });
    window.addEventListener("pageshow", function () { doc.classList.remove("is-leaving", "menu-open"); });
  }

  /* ---------- Back to top ---------- */
  $$("[data-to-top]").forEach(function (b) {
    b.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
  });

  /* ---------- FAQ accordion ---------- */
  $$(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.closest(".faq-item");
      var open = !item.classList.contains("is-open");
      item.classList.toggle("is-open", open);
      q.setAttribute("aria-expanded", String(open));
    });
  });

  /* ---------- Unit filters (Activities / News / Gallery) ---------- */
  $$("[data-filters]").forEach(function (bar) {
    var scope = document.getElementById(bar.getAttribute("data-filters"));
    if (!scope) return;
    var items = $$("[data-filter-item]", scope);
    $$(".chip", bar).forEach(function (chip) {
      chip.addEventListener("click", function () {
        $$(".chip", bar).forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
        chip.setAttribute("aria-pressed", "true");
        var f = chip.getAttribute("data-filter");
        items.forEach(function (it) {
          var show = f === "all" || it.getAttribute("data-unit") === f;
          if (show) {
            it.classList.remove("is-gone");
            requestAnimationFrame(function () { it.classList.remove("is-filtered-out"); });
          } else {
            it.classList.add("is-filtered-out");
            setTimeout(function () { if (it.classList.contains("is-filtered-out")) it.classList.add("is-gone"); }, 450);
          }
        });
      });
    });
  });

  /* ---------- Expression-of-interest form ---------- */
  var form = $("#eoi-form");
  if (form) {
    var params = new URLSearchParams(location.search);
    var pre = params.get("unit");
    if (pre) { var r = form.querySelector('input[name="unit"][value="' + pre + '"]'); if (r) r.checked = true; }

    function syncUnit() {
      var sel = form.querySelector('input[name="unit"]:checked');
      var v = sel ? sel.value : "";
      $$("[data-unit-fields]", form).forEach(function (box) {
        box.classList.toggle("is-shown", box.getAttribute("data-unit-fields") === v);
      });
    }
    form.addEventListener("change", function (e) { if (e.target.name === "unit") syncUnit(); });
    syncUnit();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      $$(".field", form).forEach(function (f) { f.classList.remove("has-error"); });
      $$("[required]", form).forEach(function (input) {
        var field = input.closest(".field");
        var valid = input.type === "radio"
          ? !!form.querySelector('input[name="' + input.name + '"]:checked')
          : input.type === "checkbox" ? input.checked : input.checkValidity() && input.value.trim() !== "";
        if (!valid && field) { field.classList.add("has-error"); ok = false; }
      });
      if (form.querySelector(".hp-field input").value) return; // honeypot (spam)
      if (!ok) {
        var first = form.querySelector(".has-error");
        if (first) first.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
        return;
      }
      // PROTOTYPE ONLY: no data is sent anywhere. Wire this to the secure backend
      // (routing per unit, acknowledgement email, audit trail) before launch.
      var unit = form.querySelector('input[name="unit"]:checked').value;
      var prefix = unit === "1016" ? "C1016" : unit === "881" ? "L881" : "JW";
      var ref = prefix + "-" + new Date().getFullYear() + "-" + Math.random().toString(36).slice(2, 7).toUpperCase();
      $("#eoi-ref").textContent = ref;
      form.hidden = true;
      $(".form-success").classList.add("is-shown");
    });
  }

  /* ---------- Generic contact form (prototype) ---------- */
  var cform = $("#contact-form");
  if (cform) {
    cform.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!cform.checkValidity()) { cform.reportValidity(); return; }
      cform.hidden = true;
      $("#contact-success").classList.add("is-shown");
    });
  }

  /* ---------- Hero slideshow ---------- */
  $$("[data-slideshow]").forEach(function (root) {
    var slides = $$("[data-slide]", root);
    if (slides.length < 2) return;
    var dots = $$("[data-slide-to]", root);
    var prevBtn = $("[data-slide-prev]", root);
    var nextBtn = $("[data-slide-next]", root);
    var counter = $("[data-slide-current]", root);
    var caption = $("[data-slide-caption]", root);
    var controls = $("[data-slideshow-controls]", root) || root;

    var duration = parseInt(root.getAttribute("data-interval"), 10) || 5500;
    root.style.setProperty("--slide-duration", duration + "ms");

    var index = 0;
    var hoverPaused = false;
    var hiddenPaused = document.hidden;
    var remaining = duration;
    var startedAt = 0;
    var timer = null;

    function clearTimer() {
      if (timer) { clearTimeout(timer); timer = null; }
      if (startedAt) {
        remaining = Math.max(100, remaining - (Date.now() - startedAt));
        startedAt = 0;
      }
    }

    function syncPlayState() {
      var paused = reduce || hoverPaused || hiddenPaused;
      root.classList.toggle("is-paused", paused);
      if (paused) {
        clearTimer();
      } else if (!timer) {
        startedAt = Date.now();
        timer = setTimeout(function () {
          timer = null;
          startedAt = 0;
          goTo(index + 1);
        }, remaining);
      }
    }

    function goTo(next) {
      index = (next + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        var active = i === index;
        s.classList.toggle("is-active", active);
        s.setAttribute("aria-hidden", String(!active));
      });
      dots.forEach(function (d, i) {
        var active = i === index;
        d.classList.remove("is-active");
        d.setAttribute("aria-selected", String(active));
        if (active) {
          void d.offsetWidth;
          d.classList.add("is-active");
        }
      });
      if (counter) counter.textContent = (index < 9 ? "0" : "") + (index + 1);
      if (caption) {
        var label = slides[index].getAttribute("data-slide-label");
        if (label) caption.textContent = label;
      }
      clearTimer();
      remaining = duration;
      syncPlayState();
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { goTo(index - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goTo(index + 1); });
    dots.forEach(function (d) {
      d.addEventListener("click", function () {
        var target = parseInt(d.getAttribute("data-slide-to"), 10);
        if (!isNaN(target)) goTo(target);
      });
    });

    controls.addEventListener("mouseenter", function () { hoverPaused = true; syncPlayState(); });
    controls.addEventListener("mouseleave", function () { hoverPaused = false; syncPlayState(); });
    controls.addEventListener("focusin", function () { hoverPaused = true; syncPlayState(); });
    controls.addEventListener("focusout", function (e) {
      if (!controls.contains(e.relatedTarget)) { hoverPaused = false; syncPlayState(); }
    });
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
    });

    var touchX = 0;
    root.addEventListener("touchstart", function (e) {
      if (e.touches.length === 1) touchX = e.touches[0].clientX;
    }, { passive: true });
    root.addEventListener("touchend", function (e) {
      if (!touchX || e.changedTouches.length !== 1) return;
      var dx = e.changedTouches[0].clientX - touchX;
      touchX = 0;
      if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
    }, { passive: true });

    document.addEventListener("visibilitychange", function () {
      hiddenPaused = document.hidden;
      syncPlayState();
    });

    syncPlayState();
  });
})();
