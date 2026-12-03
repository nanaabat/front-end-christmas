(function () {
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
    flake.style.opacity = String(0.35 + Math.random() * 0.55);
    flake.style.animationDuration = 9 + Math.random() * 10 + "s";
    flake.style.animationDelay = -Math.random() * 16 + "s";
    layer.appendChild(flake);
  }

  document.body.appendChild(layer);
})();
