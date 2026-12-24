(function () {
  var root = document.documentElement;
  var saved = localStorage.getItem("theme");
  if (saved === "dark" || saved === "light") {
    root.setAttribute("data-theme", saved);
  }

  var button = document.getElementById("theme-toggle");
  if (!button) return;

  function syncLabel() {
    var dark = root.getAttribute("data-theme") === "dark";
    button.textContent = dark ? "浅色" : "深色";
    button.setAttribute("aria-label", dark ? "切换到浅色主题" : "切换到深色主题");
  }

  button.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    syncLabel();
  });

  syncLabel();
})();
