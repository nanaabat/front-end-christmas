(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var themeColor = document.querySelector('meta[name="theme-color"]');

  function pinnedTheme() {
    var explicit = root.getAttribute("data-theme");
    if (explicit === "light" || explicit === "dark") {
      return explicit;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function paintChrome(theme) {
    if (themeColor) {
      themeColor.setAttribute("content", theme === "dark" ? "#181716" : "#f9f8f7");
    }
    if (toggle) {
      toggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light appearance" : "Switch to dark appearance"
      );
    }
  }

  paintChrome(pinnedTheme());

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = pinnedTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (error) {
        /* Private browsing can block storage. The pinned attribute still applies. */
      }
      paintChrome(next);
    });
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  var layer = document.createElement("div");
  layer.className = "snow";
  layer.setAttribute("aria-hidden", "true");

  var count = Math.max(18, Math.min(36, Math.round(window.innerWidth / 32)));

  for (var i = 0; i < count; i += 1) {
    var flake = document.createElement("span");
    var size = 2 + Math.random() * 4;
    flake.style.left = Math.random() * 100 + "%";
    flake.style.width = size + "px";
    flake.style.height = size + "px";
    flake.style.animationDuration = 9 + Math.random() * 10 + "s";
    flake.style.animationDelay = -Math.random() * 16 + "s";
    layer.appendChild(flake);
  }

  document.body.appendChild(layer);
})();
