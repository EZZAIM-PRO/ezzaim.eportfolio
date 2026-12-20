// Shared behaviour for every page: starfield background and mobile menu.
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Starfield. Positions are percentages, so it fits any screen size
  // without reloading the page on resize.
  var sky = document.querySelector(".sky");
  if (sky) {
    var count = window.innerWidth < 768 ? 70 : 160;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var star = document.createElement("div");
      var size = Math.random() * 3 + 2;
      star.className = "star";
      star.style.width = size + "px";
      star.style.height = size + "px";
      star.style.left = Math.random() * 100 + "%";
      star.style.top = Math.random() * 100 + "%";
      star.style.animationDelay = Math.random() * 3 + "s";
      frag.appendChild(star);
    }
    sky.appendChild(frag);
  }

  // Mobile navigation toggle.
  var toggle = document.querySelector(".nav-toggle");
  var list = document.getElementById("nav-list");
  if (toggle && list) {
    toggle.addEventListener("click", function () {
      var open = list.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && list.classList.contains("is-open")) {
        list.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  // Show a still avatar to visitors who asked for less motion.
  var avatar = document.querySelector("[data-still-src]");
  if (avatar && reduceMotion) {
    avatar.src = avatar.getAttribute("data-still-src");
  }
})();
