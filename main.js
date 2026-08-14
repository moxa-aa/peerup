/* ============================================================
   PeerUp — landing behaviour: mobile menu + stat count-up
   ============================================================ */
(function () {
  "use strict";

  /* ---------------- mobile menu ---------------- */
  var burger = document.querySelector(".burger");
  var overlay = document.querySelector(".menu-overlay");
  var menu = document.querySelector(".mobile-menu");

  function openMenu() {
    if (!menu) return;
    menu.hidden = false;
    overlay.hidden = false;
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Close menu");
    document.body.classList.add("menu-open");
  }

  function closeMenu() {
    if (!menu) return;
    menu.hidden = true;
    overlay.hidden = true;
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("menu-open");
  }

  function isOpen() {
    return burger && burger.getAttribute("aria-expanded") === "true";
  }

  if (burger) {
    burger.addEventListener("click", function () {
      isOpen() ? closeMenu() : openMenu();
    });
  }

  if (overlay) overlay.addEventListener("click", closeMenu);

  if (menu) {
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) closeMenu();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 720 && isOpen()) closeMenu();
  });

  /* ---------------- stat count-up ---------------- */
  var values = Array.prototype.slice.call(
    document.querySelectorAll(".stat-value")
  );
  if (!values.length) return;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function format(n, decimals, suffix) {
    return n.toFixed(decimals) + suffix;
  }

  function settle(el) {
    var target = parseFloat(el.dataset.target);
    var decimals = parseInt(el.dataset.decimals, 10) || 0;
    el.textContent = format(target, decimals, el.dataset.suffix || "");
  }

  function countUp(el, index) {
    var target = parseFloat(el.dataset.target);
    var decimals = parseInt(el.dataset.decimals, 10) || 0;
    var suffix = el.dataset.suffix || "";
    var duration = 1500 + index * 80;
    var start = null;

    function step(now) {
      if (start === null) start = now;
      var t = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      el.textContent = format(target * eased, decimals, suffix);
      if (t < 1) requestAnimationFrame(step);
    }

    setTimeout(function () {
      requestAnimationFrame(step);
    }, 480 + index * 90);
  }

  if (reduced) {
    values.forEach(settle);
    return;
  }

  if (!("IntersectionObserver" in window)) {
    values.forEach(countUp);
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        observer.unobserve(el);
        countUp(el, values.indexOf(el));
      });
    },
    { threshold: 0.25 }
  );

  values.forEach(function (el) {
    observer.observe(el);
  });
})();
