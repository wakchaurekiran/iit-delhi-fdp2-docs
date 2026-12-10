(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("fdp-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  const themeBtn = document.getElementById("themeToggle");
  function syncThemeLabel() {
    if (!themeBtn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
  }
  syncThemeLabel();

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("fdp-theme", next);
      syncThemeLabel();
    });
  }

  // Day category filter on workshop.html
  const filterPills = document.querySelectorAll("[data-filter]");
  const dayCards = document.querySelectorAll("[data-category]");
  if (filterPills.length && dayCards.length) {
    filterPills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        const filter = pill.getAttribute("data-filter");
        filterPills.forEach(function (p) {
          p.classList.remove("active");
        });
        pill.classList.add("active");

        dayCards.forEach(function (card) {
          const cats = (card.getAttribute("data-category") || "").split(" ");
          if (filter === "all" || cats.includes(filter)) {
            card.style.display = "";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }
})();
