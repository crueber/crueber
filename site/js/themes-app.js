(function () {
  const data = window.OMARCHY_THEMES_DATA;
  if (!data) return;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function extLink(href, text, className) {
    const a = el("a", className, text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone));
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      onDone();
    } catch (err) {
      // Ignore clipboard failures in restricted environments.
    }
  }

  /* Theme toggle (shared localStorage key "cr-theme") */
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");

  function syncThemeButton() {
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    themeIcon.textContent = next === "dark" ? "☾" : "☀";
    themeLabel.textContent = next === "dark" ? "Dark" : "Light";
    themeBtn.setAttribute("aria-label", "Switch to " + next + " theme");
  }

  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("cr-theme", next);
    } catch (err) {
      // Ignore storage errors.
    }
    syncThemeButton();
  });
  syncThemeButton();

  function formatMotionStats(stats) {
    const parts = [stats.scenes + " SCENES"];
    if (stats.intros > 0) parts.push(stats.intros + (stats.intros === 1 ? " INTRO" : " INTROS"));
    if (stats.loops > 0) parts.push(stats.loops + (stats.loops === 1 ? " LOOP" : " LOOPS"));
    return parts.join(" · ");
  }

  const SWATCH_KEYS = [
    ["bg", "background"],
    ["sel", "selection"],
    ["fg", "foreground"],
    ["accent", "accent"],
    ["red", "red"],
    ["orange", "orange"],
    ["yellow", "yellow"],
    ["green", "green"],
    ["cyan", "cyan"],
    ["blue", "blue"],
    ["magenta", "magenta"]
  ];

  /* Modal inspector */
  const dialog = document.getElementById("theme-dialog");
  const dialogContent = document.getElementById("theme-dialog-content");
  let lastFocusedEl = null;
  let activeThemeIdx = -1;
  let activeTab = "social";
  let activeSceneIdx = 0;

  function isModalOpen() {
    return !dialog.classList.contains("hidden");
  }

  function closeModal() {
    if (!isModalOpen()) return;
    dialog.classList.add("hidden");
    document.body.style.overflow = "";
    dialogContent.replaceChildren();
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function buildTerminalPreview(theme) {
    const p = theme.palette;
    const wrap = el("div", "term-window-wrap");
    wrap.style.background = "linear-gradient(135deg, " + theme.borderGradient[0] + ", " + theme.borderGradient[1] + ")";

    const win = el("div", "term-window");
    win.style.backgroundColor = p.background;
    win.style.color = p.foreground;

    const bar = el("div", "term-bar");
    bar.style.backgroundColor = p.dark_background;
    bar.style.borderBottom = "1px solid " + p.lighter_background;

    const dots = el("span", "term-dots");
    [p.red, p.yellow, p.green].forEach(c => {
      const d = el("span");
      d.style.backgroundColor = c;
      dots.appendChild(d);
    });

    const title = el("span", null, "ghostty — " + theme.repo + " (" + theme.contrast + ")");
    title.style.color = p.muted;

    const modeBadge = el("span", null, "colors.toml");
    modeBadge.style.color = p.accent;
    bar.append(dots, title, modeBadge);

    const body = el("div", "term-body");

    function addLine(segments) {
      const row = el("div", "term-line");
      segments.forEach(seg => {
        const span = el("span", null, seg.t);
        if (seg.c) span.style.color = seg.c;
        if (seg.bg) {
          span.style.backgroundColor = seg.bg;
          span.style.padding = "1px 4px";
          span.style.borderRadius = "3px";
        }
        if (seg.b) span.style.fontWeight = "700";
        row.appendChild(span);
      });
      body.appendChild(row);
    }

    addLine([
      { t: "❯ ", c: p.accent, b: true },
      { t: "omarchy theme set ", c: p.foreground },
      { t: '"' + theme.setName + '"', c: p.green }
    ]);
    addLine([
      { t: "  ✓ ", c: p.green, b: true },
      { t: "Applied ", c: p.muted },
      { t: theme.name, c: p.foreground, b: true },
      { t: "  [" + theme.stats.scenes + " 4K scenes · " + theme.contrast + "]", c: p.cyan }
    ]);
    addLine([{ t: " " }]);
    addLine([
      { t: "# ", c: p.muted },
      { t: theme.borderNote, c: p.muted }
    ]);
    addLine([
      { t: "mode", c: p.blue },
      { t: "       = ", c: p.muted },
      { t: '"dark"', c: p.green }
    ]);
    addLine([
      { t: "background", c: p.blue },
      { t: " = ", c: p.muted },
      { t: '"' + p.background + '"', c: p.orange },
      { t: "   " },
      { t: "foreground", c: p.blue },
      { t: " = ", c: p.muted },
      { t: '"' + p.foreground + '"', c: p.yellow }
    ]);
    addLine([
      { t: "accent", c: p.blue },
      { t: "     = ", c: p.muted },
      { t: '"' + p.accent + '"', c: p.accent, b: true },
      { t: "   " },
      { t: "selection", c: p.blue },
      { t: "  = ", c: p.muted },
      { t: ' "' + p.selection + '" ', c: p.foreground, bg: p.selection }
    ]);
    addLine([
      { t: "hyprland", c: p.magenta },
      { t: "   = ", c: p.muted },
      { t: '"' + p.hyprland_active_border + '"', c: p.cyan }
    ]);

    win.append(bar, body);
    wrap.appendChild(win);
    return wrap;
  }

  function renderModalStage(stage, theme) {
    stage.replaceChildren();

    if (activeTab === "social") {
      const img = el("img", "modal-social-img");
      img.src = theme.socialCard;
      img.alt = theme.name + " social preview card";
      img.width = 1280;
      img.height = 640;
      stage.appendChild(img);
      return;
    }

    if (activeTab === "scenes") {
      const scene = theme.scenes[activeSceneIdx] || theme.scenes[0];
      const mediaBox = el("div", "scene-viewer-media");

      const stillImg = el("img");
      stillImg.src = activeSceneIdx === 0 ? theme.heroScene : theme.rawBase + scene.image;
      stillImg.alt = theme.name + " — " + scene.title;
      stillImg.addEventListener("error", () => {
        if (stillImg.src !== theme.heroScene) stillImg.src = theme.heroScene;
      });
      mediaBox.appendChild(stillImg);

      const captionBar = el("div", "scene-caption-bar");
      const captionText = el("div", "scene-caption-text");
      captionText.appendChild(el("strong", null, (activeSceneIdx + 1) + ". " + scene.title));
      if (scene.ref) {
        captionText.appendChild(el("span", null, scene.ref));
      }

      const controls = el("div", "scene-controls");
      const kindPill = el(
        "span",
        "scene-kind-pill" + (scene.kind === "loop" ? " is-loop" : ""),
        scene.kind === "loop" ? "Seamless 4K Loop" : "Silent 4K Intro"
      );
      controls.appendChild(kindPill);

      let playingVideo = false;
      const playBtn = el("button", "scene-play-btn", "▶ Play Motion Clip");
      playBtn.type = "button";
      playBtn.addEventListener("click", () => {
        if (!playingVideo) {
          playingVideo = true;
          playBtn.textContent = "◼ Show Still";
          mediaBox.replaceChildren();
          const video = document.createElement("video");
          video.src = theme.rawBase + scene.video;
          video.poster = activeSceneIdx === 0 ? theme.heroScene : theme.rawBase + scene.image;
          video.autoplay = true;
          video.loop = true;
          video.muted = true;
          video.playsInline = true;
          video.controls = true;
          mediaBox.appendChild(video);
        } else {
          playingVideo = false;
          playBtn.textContent = "▶ Play Motion Clip";
          mediaBox.replaceChildren(stillImg);
        }
      });
      controls.appendChild(playBtn);
      captionBar.append(captionText, controls);

      const selector = el("div", "scene-selector-list");
      theme.scenes.forEach((sc, idx) => {
        const btn = el("button", "scene-pill-btn" + (idx === activeSceneIdx ? " active" : ""));
        btn.type = "button";
        btn.appendChild(el("span", "scene-pill-name", (idx + 1) + ". " + sc.title));
        const meta = (sc.kind === "loop" ? "Loop" : "Intro") + (sc.ref ? " · " + sc.ref : "");
        btn.appendChild(el("span", "scene-pill-meta", meta));
        btn.addEventListener("click", () => {
          activeSceneIdx = idx;
          renderModalStage(stage, theme);
        });
        selector.appendChild(btn);
      });

      stage.append(mediaBox, captionBar, selector);
      return;
    }

    /* Palette & Live Terminal tab */
    const termPreview = buildTerminalPreview(theme);
    const grid = el("div", "palette-grid");
    const keys = [
      ["background", theme.palette.background],
      ["lighter_bg", theme.palette.lighter_background],
      ["selection", theme.palette.selection],
      ["foreground", theme.palette.foreground],
      ["muted", theme.palette.muted],
      ["accent", theme.palette.accent],
      ["red", theme.palette.red],
      ["orange", theme.palette.orange],
      ["yellow", theme.palette.yellow],
      ["green", theme.palette.green],
      ["cyan", theme.palette.cyan],
      ["blue", theme.palette.blue],
      ["magenta", theme.palette.magenta]
    ];

    keys.forEach(([key, hex]) => {
      const cell = el("button", "palette-cell");
      cell.type = "button";
      cell.title = "Copy " + hex;
      const chip = el("span", "palette-chip");
      chip.style.backgroundColor = hex;
      const meta = el("span", "palette-meta");
      const keyNode = el("span", "palette-key", key);
      const hexNode = el("span", "palette-hex", hex);
      meta.append(keyNode, hexNode);
      cell.append(chip, meta);
      cell.addEventListener("click", () => {
        copyText(hex, () => {
          hexNode.textContent = "Copied!";
          setTimeout(() => {
            hexNode.textContent = hex;
          }, 1200);
        });
      });
      grid.appendChild(cell);
    });

    stage.append(termPreview, grid);
  }

  function openThemeModal(idx, initialTab) {
    const theme = data.themes[idx];
    if (!theme) return;
    if (!isModalOpen()) {
      lastFocusedEl = document.activeElement;
    }
    activeThemeIdx = idx;
    activeTab = initialTab || "social";
    activeSceneIdx = 0;

    dialogContent.replaceChildren();

    const top = el("div", "dialog-top");
    const titleGroup = el("div", "dialog-title-group");
    const titleText = el("div");
    titleText.appendChild(el("div", "theme-cat-kicker", theme.categoryLabel + " · " + theme.contrast));
    const h2 = el("h2");
    h2.id = "theme-dialog-title";
    h2.textContent = theme.name;
    titleText.appendChild(h2);
    titleGroup.appendChild(titleText);

    const navControls = el("div", "dialog-nav-controls");
    const prevBtn = el("button", "dialog-step-btn", "← Prev");
    prevBtn.type = "button";
    prevBtn.setAttribute("aria-label", "Previous theme");
    prevBtn.addEventListener("click", () => {
      openThemeModal((activeThemeIdx - 1 + data.themes.length) % data.themes.length, activeTab);
    });

    const nextBtn = el("button", "dialog-step-btn", "Next →");
    nextBtn.type = "button";
    nextBtn.setAttribute("aria-label", "Next theme");
    nextBtn.addEventListener("click", () => {
      openThemeModal((activeThemeIdx + 1) % data.themes.length, activeTab);
    });

    const closeBtn = el("button", "dialog-close", "Close ✕");
    closeBtn.type = "button";
    closeBtn.addEventListener("click", closeModal);

    navControls.append(prevBtn, nextBtn, closeBtn);
    top.append(titleGroup, navControls);

    const tabs = el("div", "modal-tabs");
    tabs.setAttribute("role", "tablist");
    const stage = el("div", "modal-stage");

    const tabDefs = [
      { id: "social", label: "Social Card" },
      { id: "scenes", label: "Scenes & Motion (" + theme.stats.scenes + ")" },
      { id: "palette", label: "Live Terminal & Palette" }
    ];

    const tabButtons = [];
    tabDefs.forEach(def => {
      const btn = el("button", "modal-tab" + (activeTab === def.id ? " active" : ""), def.label);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", activeTab === def.id ? "true" : "false");
      btn.addEventListener("click", () => {
        activeTab = def.id;
        tabButtons.forEach(b => {
          const isOn = b.dataset.tab === activeTab;
          b.classList.toggle("active", isOn);
          b.setAttribute("aria-selected", isOn ? "true" : "false");
        });
        renderModalStage(stage, theme);
      });
      btn.dataset.tab = def.id;
      tabButtons.push(btn);
      tabs.appendChild(btn);
    });

    renderModalStage(stage, theme);

    const tagline = el("p", "dialog-tagline", theme.tagline);
    const summary = el("p", "dialog-summary", theme.summary);

    const installCmd =
      "omarchy theme install " + theme.github + '\nomarchy theme set "' + theme.setName + '"';
    const installBlock = el("div", "modal-install-block");
    const pre = el("pre");
    pre.textContent = installCmd;
    const copyBoth = el("button", "copy-cmd-btn", "Copy Install");
    copyBoth.type = "button";
    copyBoth.addEventListener("click", () => {
      copyText(installCmd, () => {
        copyBoth.textContent = "Copied ✓";
        copyBoth.classList.add("copied");
        setTimeout(() => {
          copyBoth.textContent = "Copy Install";
          copyBoth.classList.remove("copied");
        }, 1600);
      });
    });
    installBlock.append(pre, copyBoth);

    const actions = el("div", "dialog-actions");
    actions.appendChild(extLink(theme.gallery, "Open Live 4K Gallery ↗", "btn btn-primary"));
    actions.appendChild(extLink(theme.github, "GitHub Repo ↗", "btn btn-secondary"));

    dialogContent.append(top, tabs, stage, tagline, summary, installBlock, actions);

    dialog.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  dialog.addEventListener("click", e => {
    if (e.target === dialog) closeModal();
  });

  document.addEventListener("keydown", e => {
    if (!isModalOpen()) return;
    if (e.key === "Escape") {
      closeModal();
    } else if (e.key === "ArrowLeft") {
      openThemeModal((activeThemeIdx - 1 + data.themes.length) % data.themes.length, activeTab);
    } else if (e.key === "ArrowRight") {
      openThemeModal((activeThemeIdx + 1) % data.themes.length, activeTab);
    }
  });

  /* Render theme cards */
  const grid = document.getElementById("themes-grid");
  const emptyState = document.getElementById("themes-empty");
  const emptyReset = document.getElementById("themes-empty-reset");
  const clearBtn = document.getElementById("clear-filters");
  const resultsCount = document.getElementById("results-count");
  const searchInput = document.getElementById("theme-search");
  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));

  let activeFilter = "all";
  let searchQuery = "";

  function createThemeCard(theme, globalIdx) {
    const card = el("article", "theme-card");
    card.id = "theme-" + theme.id;

    const hairline = el("div", "theme-hairline");
    hairline.style.background =
      "linear-gradient(90deg, " + theme.borderGradient[0] + ", " + theme.borderGradient[1] + ")";

    const frame = el("div", "theme-frame");
    const socialBtn = el("button", "theme-social-btn");
    socialBtn.type = "button";
    socialBtn.setAttribute("aria-label", "Inspect " + theme.name + " scenes and palette");
    socialBtn.addEventListener("click", () => openThemeModal(globalIdx, "scenes"));

    const img = el("img");
    img.src = theme.socialCard;
    img.alt = theme.name + " Omarchy theme social card";
    img.width = 1280;
    img.height = 640;
    img.loading = globalIdx < 4 ? "eager" : "lazy";
    socialBtn.appendChild(img);
    socialBtn.appendChild(el("span", "theme-hover-badge", "Inspect Scenes & Palette ↗"));

    const ribbon = el("div", "theme-ribbon");
    ribbon.append(
      el("span", "theme-ribbon-left", formatMotionStats(theme.stats)),
      el("span", "theme-ribbon-right", theme.contrast)
    );
    frame.append(socialBtn, ribbon);

    const body = el("div", "theme-body");
    body.appendChild(el("div", "theme-cat-kicker", theme.categoryLabel));

    const head = el("div", "theme-head");
    const h3 = el("h3", "theme-title");
    h3.appendChild(extLink(theme.gallery, theme.name));
    head.append(h3, el("span", "ver-pill", "Dark · 4K"));

    const tagline = el("p", "app-tagline", theme.tagline);
    const summary = el("p", "app-summary", theme.summary);

    /* Click-to-copy palette bar */
    const paletteBar = el("div", "palette-bar");
    const swatchRow = el("div", "swatch-row");
    const readout = el("span", "swatch-readout", "Click swatch to copy");

    SWATCH_KEYS.forEach(([label, key]) => {
      const hex = theme.palette[key];
      const sw = el("button", "swatch-btn");
      sw.type = "button";
      sw.style.backgroundColor = hex;
      sw.title = label + ": " + hex + " (click to copy)";
      sw.setAttribute("aria-label", "Copy " + label + " color " + hex);
      sw.addEventListener("mouseenter", () => {
        readout.textContent = label + " " + hex;
      });
      sw.addEventListener("click", () => {
        copyText(hex, () => {
          readout.textContent = "Copied " + hex;
          setTimeout(() => {
            readout.textContent = "Click swatch to copy";
          }, 1500);
        });
      });
      swatchRow.appendChild(sw);
    });
    paletteBar.append(swatchRow, readout);

    /* One-line install bar */
    const installLine = "omarchy theme install " + theme.github;
    const installBox = el("div", "install-box");
    const code = el("code", null, installLine);
    code.title = installLine;
    const copyBtn = el("button", "copy-cmd-btn", "Copy");
    copyBtn.type = "button";
    copyBtn.setAttribute("aria-label", "Copy install command for " + theme.name);
    copyBtn.addEventListener("click", () => {
      copyText(installLine + '\nomarchy theme set "' + theme.setName + '"', () => {
        copyBtn.textContent = "Copied ✓";
        copyBtn.classList.add("copied");
        setTimeout(() => {
          copyBtn.textContent = "Copy";
          copyBtn.classList.remove("copied");
        }, 1600);
      });
    });
    installBox.append(code, copyBtn);

    /* Chips */
    const chips = el("div", "chip-row");
    theme.topics.forEach(t => chips.appendChild(el("span", "chip", t)));

    /* Footer */
    const foot = el("div", "card-foot");
    const links = el("div", "card-links");
    links.appendChild(extLink(theme.gallery, "Live 4K Gallery ↗"));
    links.appendChild(extLink(theme.github, "GitHub ↗"));

    const inspectBtn = el("button", "details-btn", "Inspect Theme");
    inspectBtn.type = "button";
    inspectBtn.addEventListener("click", () => openThemeModal(globalIdx, "scenes"));

    const termBtn = el("button", "details-btn", "Terminal");
    termBtn.type = "button";
    termBtn.addEventListener("click", () => openThemeModal(globalIdx, "palette"));

    const btnGroup = el("div", "card-links");
    btnGroup.append(termBtn, inspectBtn);
    foot.append(links, btnGroup);

    body.append(head, tagline, summary, paletteBar, installBox, chips, foot);
    card.append(hairline, frame, body);
    return card;
  }

  function matchesTheme(theme, filter, query) {
    const filterOk = filter === "all" || theme.cats.includes(filter);
    if (!filterOk) return false;
    if (!query) return true;
    const haystack = [
      theme.name,
      theme.repo,
      theme.categoryLabel,
      theme.tagline,
      theme.summary,
      theme.borderNote,
      theme.contrast,
      theme.topics.join(" "),
      theme.scenes.map(s => s.title + " " + (s.ref || "")).join(" ")
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  }

  function renderThemes() {
    const q = searchQuery.trim().toLowerCase();
    const isFiltering = activeFilter !== "all" || q.length > 0;
    clearBtn.classList.toggle("hidden", !isFiltering);

    grid.replaceChildren();
    let count = 0;
    data.themes.forEach((theme, idx) => {
      if (matchesTheme(theme, activeFilter, q)) {
        grid.appendChild(createThemeCard(theme, idx));
        count++;
      }
    });

    emptyState.classList.toggle("hidden", count > 0);
    resultsCount.textContent = "Showing " + count + " of " + data.themes.length;
  }

  function resetFilters() {
    activeFilter = "all";
    searchQuery = "";
    searchInput.value = "";
    filterTabs.forEach(tab => {
      const active = tab.dataset.filter === "all";
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderThemes();
  }

  filterTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      activeFilter = tab.dataset.filter;
      filterTabs.forEach(t => {
        const isCurrent = t === tab;
        t.classList.toggle("active", isCurrent);
        t.setAttribute("aria-selected", isCurrent ? "true" : "false");
      });
      renderThemes();
    });
  });

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    renderThemes();
  });

  clearBtn.addEventListener("click", resetFilters);
  emptyReset.addEventListener("click", resetFilters);

  document.addEventListener("keydown", e => {
    if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || isModalOpen()) return;
    e.preventDefault();
    searchInput.focus();
  });

  renderThemes();

  /* Support deep-links like /themes/#middle-earth */
  function handleHash() {
    const slug = window.location.hash.replace(/^#/, "").replace(/^theme-/, "");
    if (!slug) return;
    const target = document.getElementById("theme-" + slug);
    if (target) {
      target.classList.add("is-highlighted");
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => target.classList.remove("is-highlighted"), 2600);
    }
  }
  handleHash();
  window.addEventListener("hashchange", handleHash);
})();
