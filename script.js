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

  // Interactive Rule-Based Guava Algorithm Demonstration on project.html
  const r630Input = document.getElementById("demoR630");
  const r590Input = document.getElementById("demoR590");
  if (r630Input && r590Input) {
    const r630ValEl = document.getElementById("demoR630Val");
    const r590ValEl = document.getElementById("demoR590Val");
    const s630El = document.getElementById("demoS630");
    const s590El = document.getElementById("demoS590");
    const rawEl = document.getElementById("demoRawScore");
    const dispEl = document.getElementById("demoDispScore");
    const stageEl = document.getElementById("demoStage");
    const flagsEl = document.getElementById("demoFlags");
    const pointerEl = document.getElementById("demoPointer");

    function updateAlgoDemo() {
      const r630 = parseFloat(r630Input.value);
      const r590 = parseFloat(r590Input.value);
      const s630 = ((r630 - 0.499) / (0.789 - 0.499)) * 100.0;
      const s590 = ((r590 - 0.785) / (1.017 - 0.785)) * 100.0;
      const rawScore = 0.5 * (s630 + s590);
      const clamped = Math.min(100, Math.max(0, rawScore));
      const dispScore = Math.round(clamped);

      let stage = "GREEN";
      let stageClass = "stage-green";
      if (rawScore >= 25 && rawScore < 75) {
        stage = "MEDIUM";
        stageClass = "stage-medium";
      } else if (rawScore >= 75 && rawScore <= 110) {
        stage = "RIPE";
        stageClass = "stage-ripe";
      } else if (rawScore > 110) {
        stage = "OVER-RIPE?";
        stageClass = "stage-over";
      }

      const outsideCal = rawScore < -10 || rawScore > 110;
      const diff = Math.abs(s630 - s590);
      const lowAgreement = diff > 25;

      if (r630ValEl) r630ValEl.textContent = r630.toFixed(3);
      if (r590ValEl) r590ValEl.textContent = r590.toFixed(3);
      if (s630El) s630El.textContent = s630.toFixed(1);
      if (s590El) s590El.textContent = s590.toFixed(1);
      if (rawEl) rawEl.textContent = rawScore.toFixed(1);
      if (dispEl) dispEl.textContent = String(dispScore);
      if (stageEl) {
        stageEl.textContent = stage;
        stageEl.className = "demo-stage-pill " + stageClass;
      }
      if (pointerEl) {
        pointerEl.style.left = clamped.toFixed(1) + "%";
      }
      if (flagsEl) {
        const msgs = [];
        if (outsideCal) {
          msgs.push("Outside calibration (raw score < -10 or > 110)");
        }
        if (lowAgreement) {
          msgs.push("Low index agreement (|S630 - S590| = " + diff.toFixed(1) + " > 25)");
        } else {
          msgs.push("Index agreement OK (|S630 - S590| = " + diff.toFixed(1) + " <= 25; heuristic check only)");
        }
        flagsEl.textContent = msgs.join(" · ");
      }
    }

    r630Input.addEventListener("input", updateAlgoDemo);
    r590Input.addEventListener("input", updateAlgoDemo);

    document.querySelectorAll("[data-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const vals = (btn.getAttribute("data-preset") || "").split(",");
        if (vals.length === 2) {
          r630Input.value = vals[0];
          r590Input.value = vals[1];
          updateAlgoDemo();
        }
      });
    });

    updateAlgoDemo();
  }

  // Topic filter on research.html
  const resPills = document.querySelectorAll("[data-research-filter]");
  const paperCards = document.querySelectorAll("[data-topics]");
  if (resPills.length && paperCards.length) {
    resPills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        const topic = pill.getAttribute("data-research-filter");
        resPills.forEach(function (p) {
          p.classList.remove("active");
        });
        pill.classList.add("active");

        paperCards.forEach(function (card) {
          const list = (card.getAttribute("data-topics") || "").split(",");
          card.style.display = (topic === "all" || list.includes(topic)) ? "" : "none";
        });
      });
    });
  }

  // Copy APA citation button handler on research.html
  document.querySelectorAll(".copy-apa-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const text = btn.getAttribute("data-apa") || "";
      const orig = btn.textContent;
      function markCopied() {
        btn.textContent = "Copied APA ✓";
        setTimeout(function () { btn.textContent = orig; }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied).catch(function () {});
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); markCopied(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });
})();
