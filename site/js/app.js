(function () {
  const data = window.WORKSHOP_DATA;
  if (!data) return;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const EMAIL_CODES = [99, 114, 117, 101, 98, 101, 114, 64, 103, 109, 97, 105, 108, 46, 99, 111, 109];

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

  function svgIcon(pathData, viewBox) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("viewBox", viewBox || "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", pathData);
    svg.appendChild(path);
    return svg;
  }

  /* Theme toggle */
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
      // Ignore storage errors in restricted contexts.
    }
    syncThemeButton();
  });
  syncThemeButton();

  /* Modal dialog */
  const dialog = document.getElementById("app-dialog");
  const dialogContent = document.getElementById("dialog-content");
  const appById = new Map(data.apps.map(app => [app.id, app]));
  let lastFocusedEl = null;

  function isModalOpen() {
    return !dialog.classList.contains("hidden");
  }

  function closeModal() {
    if (!isModalOpen()) return;
    dialog.classList.add("hidden");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openModal(app) {
    if (!app) return;
    if (!isModalOpen()) {
      lastFocusedEl = document.activeElement;
    }
    dialogContent.replaceChildren();

    const top = el("div", "dialog-top");
    const titleGroup = el("div", "dialog-title-group");
    const badge = el("img", "dialog-badge");
    badge.src = app.badge;
    badge.alt = "";
    badge.width = 38;
    badge.height = 38;

    const titleText = el("div");
    const h2 = el("h2");
    h2.id = "dialog-title";
    h2.textContent = app.name;
    if (app.pronunciation) {
      h2.appendChild(el("span", "app-pron", " (" + app.pronunciation + ")"));
    }
    titleText.appendChild(h2);
    titleText.appendChild(el("span", "ver-pill", app.version));

    titleGroup.append(badge, titleText);

    const closeBtn = el("button", "dialog-close", "Close ✕");
    closeBtn.type = "button";
    closeBtn.addEventListener("click", closeModal);
    top.append(titleGroup, closeBtn);

    const preview = el("div", "dialog-preview");
    const img = el("img");
    img.src = app.thumb;
    img.alt = app.name + " preview";
    img.width = 440;
    img.height = 250;
    preview.appendChild(img);

    const tagline = el("p", "dialog-tagline", app.tagline);
    const summary = el("p", "dialog-summary", app.summary);
    const hlTitle = el("h3", "dialog-highlights-title", "Key Capabilities");
    const hlList = el("ul", "dialog-highlights");
    app.highlights.forEach(item => {
      hlList.appendChild(el("li", null, item));
    });

    const chips = el("div", "chip-row");
    app.platforms.forEach(p => chips.appendChild(el("span", "chip chip-platform", p)));
    app.stack.forEach(s => chips.appendChild(el("span", "chip", s)));

    const actions = el("div", "dialog-actions");
    if (app.website) {
      actions.appendChild(extLink(app.website, "Visit Website ↗", "btn btn-primary"));
    }
    actions.appendChild(extLink(app.github, "GitHub Repo ↗", app.website ? "btn btn-secondary" : "btn btn-primary"));
    if (app.releases) {
      actions.appendChild(extLink(app.releases, "Latest Release ↗", "btn btn-secondary"));
    }
    if (app.sibling) {
      const sibBtn = el("button", "btn btn-ghost", "See " + app.sibling.label + " →");
      sibBtn.type = "button";
      sibBtn.addEventListener("click", () => openModal(appById.get(app.sibling.targetId)));
      actions.appendChild(sibBtn);
    }

    dialogContent.append(top, preview, tagline, summary, hlTitle, hlList, chips, actions);

    dialog.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  dialog.addEventListener("click", e => {
    if (e.target === dialog) closeModal();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && isModalOpen()) {
      closeModal();
    }
  });

  /* App cards */
  function buildHeader(app) {
    const head = el("div", "app-head");
    const titleWrap = el("div", "app-title-wrap");
    const badge = el("img", "app-badge");
    badge.src = app.badge;
    badge.alt = "";
    badge.width = 28;
    badge.height = 28;

    const h3 = el("h3", "app-title");
    const titleLink = extLink(app.website || app.github, app.name);
    h3.appendChild(titleLink);
    if (app.pronunciation) {
      h3.appendChild(el("span", "app-pron", "(" + app.pronunciation + ")"));
    }

    titleWrap.append(badge, h3);
    head.append(titleWrap, el("span", "ver-pill", app.version));
    return head;
  }

  function buildChips(app, includePlatforms) {
    const wrap = el("div", "chip-row");
    if (includePlatforms) {
      app.platforms.forEach(p => wrap.appendChild(el("span", "chip chip-platform", p)));
    }
    app.stack.forEach(s => wrap.appendChild(el("span", "chip", s)));
    return wrap;
  }

  function buildFooter(app) {
    const foot = el("div", "card-foot");
    const links = el("div", "card-links");
    if (app.website) {
      links.appendChild(extLink(app.website, "Website ↗"));
    }
    links.appendChild(extLink(app.github, "GitHub ↗"));
    if (app.releases) {
      links.appendChild(extLink(app.releases, "Release ↗"));
    }

    const detailsBtn = el("button", "details-btn", "Details");
    detailsBtn.type = "button";
    detailsBtn.addEventListener("click", () => openModal(app));
    foot.append(links, detailsBtn);
    return foot;
  }

  function createSpotlightCard(app) {
    const card = el("article", "spot-card");
    card.id = "app-" + app.id;

    const frame = el("div", "spot-frame");
    const thumbBtn = el("button", "spot-thumb-btn");
    thumbBtn.type = "button";
    thumbBtn.setAttribute("aria-label", "Inspect " + app.name + " details");
    thumbBtn.addEventListener("click", () => openModal(app));

    const img = el("img");
    img.src = app.thumb;
    img.alt = app.name + " application screenshot";
    img.width = 440;
    img.height = 250;
    thumbBtn.appendChild(img);

    const ribbon = el("div", "spot-ribbon");
    ribbon.append(el("span", null, "SPOTLIGHT"), el("span", null, app.platforms.join(" · ")));
    frame.append(thumbBtn, ribbon);

    const body = el("div", "spot-body");
    const ul = el("ul", "app-bullets");
    app.highlights.slice(0, 2).forEach(h => ul.appendChild(el("li", null, h)));

    body.append(
      buildHeader(app),
      el("p", "app-tagline", app.tagline),
      el("p", "app-summary", app.summary),
      ul,
      buildChips(app, false),
      buildFooter(app)
    );

    card.append(frame, body);
    return card;
  }

  function createEditorialCard(app) {
    const card = el("article", "editorial-card");
    card.id = "app-" + app.id;

    const media = el("div", "ed-media");
    const thumbBtn = el("button", "ed-media-btn");
    thumbBtn.type = "button";
    thumbBtn.setAttribute("aria-label", "Inspect " + app.name + " details");
    thumbBtn.addEventListener("click", () => openModal(app));

    const img = el("img");
    img.src = app.thumb;
    img.alt = app.name + " application screenshot";
    img.width = 440;
    img.height = 250;
    thumbBtn.appendChild(img);

    const mediaMeta = el("div", "ed-media-meta");
    mediaMeta.append(
      el("span", null, app.section === "homelab" ? "SELF-HOSTED" : "STAND-ALONE"),
      el("span", null, app.platforms.join(" · "))
    );
    media.append(thumbBtn, mediaMeta);

    const body = el("div", "ed-body");
    body.append(
      buildHeader(app),
      el("p", "app-tagline", app.tagline),
      el("p", "app-summary", app.summary)
    );

    if (app.sibling) {
      const sib = el("p", "ed-sibling", "Cross-platform sibling of ");
      const jump = el("button", "sibling-jump", app.sibling.label);
      jump.type = "button";
      jump.addEventListener("click", () => {
        const target = document.getElementById("app-" + app.sibling.targetId);
        if (target && !chaptersView.classList.contains("hidden")) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          openModal(appById.get(app.sibling.targetId));
        }
      });
      sib.appendChild(jump);
      body.appendChild(sib);
    }

    const ul = el("ul", "app-bullets");
    app.highlights.slice(0, 3).forEach(h => ul.appendChild(el("li", null, h)));
    body.append(ul, buildChips(app, true), buildFooter(app));

    card.append(media, body);
    return card;
  }

  /* Render unfiltered chapter layout */
  const homelabSpotlights = document.getElementById("homelab-spotlights");
  const homelabList = document.getElementById("homelab-list");
  const standaloneSpotlights = document.getElementById("standalone-spotlights");
  const standaloneList = document.getElementById("standalone-list");

  data.apps.forEach(app => {
    if (app.section === "homelab") {
      if (app.spotlight) {
        homelabSpotlights.appendChild(createSpotlightCard(app));
      } else {
        homelabList.appendChild(createEditorialCard(app));
      }
    } else if (app.spotlight) {
      standaloneSpotlights.appendChild(createSpotlightCard(app));
    } else {
      standaloneList.appendChild(createEditorialCard(app));
    }
  });

  /* Filtering & Search */
  const chaptersView = document.getElementById("chapters-view");
  const filteredView = document.getElementById("filtered-view");
  const filteredGrid = document.getElementById("filtered-grid");
  const emptyState = document.getElementById("empty-state");
  const emptyReset = document.getElementById("empty-reset");
  const clearBtn = document.getElementById("clear-filters");
  const resultsCount = document.getElementById("results-count");
  const searchInput = document.getElementById("app-search");
  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));

  let activeFilter = "all";
  let searchQuery = "";

  function matchesApp(app, filter, query) {
    const filterOk = filter === "all" || app.cats.includes(filter);
    if (!filterOk) return false;
    if (!query) return true;
    const haystack = [
      app.name,
      app.pronunciation || "",
      app.tagline,
      app.summary,
      app.highlights.join(" "),
      app.stack.join(" "),
      app.platforms.join(" ")
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  }

  function renderShowcase() {
    const q = searchQuery.trim().toLowerCase();
    const isFiltering = activeFilter !== "all" || q.length > 0;

    clearBtn.classList.toggle("hidden", !isFiltering);

    if (!isFiltering) {
      chaptersView.classList.remove("hidden");
      filteredView.classList.add("hidden");
      resultsCount.textContent = "Showing " + data.apps.length + " of " + data.apps.length;
      return;
    }

    chaptersView.classList.add("hidden");
    filteredView.classList.remove("hidden");
    filteredGrid.replaceChildren();

    const matched = data.apps.filter(app => matchesApp(app, activeFilter, q));
    matched.forEach(app => filteredGrid.appendChild(createEditorialCard(app)));

    emptyState.classList.toggle("hidden", matched.length > 0);
    resultsCount.textContent = "Showing " + matched.length + " of " + data.apps.length;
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
    renderShowcase();
  }

  filterTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      activeFilter = tab.dataset.filter;
      filterTabs.forEach(t => {
        const isCurrent = t === tab;
        t.classList.toggle("active", isCurrent);
        t.setAttribute("aria-selected", isCurrent ? "true" : "false");
      });
      renderShowcase();
    });
  });

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    renderShowcase();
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

  /* Radio & Side Projects */
  const sideGrid = document.getElementById("side-projects-grid");
  data.sideProjects.forEach(proj => {
    const card = el("article", "side-card");
    const top = el("div");
    top.appendChild(el("div", "side-kicker", proj.badge));
    const h3 = el("h3");
    h3.appendChild(extLink(proj.website || proj.github, proj.name));
    top.appendChild(h3);
    top.appendChild(el("p", null, proj.summary));

    const foot = el("div", "side-foot");
    foot.appendChild(el("span", "side-stack", proj.stack.join(" · ")));
    const links = el("div", "side-links");
    if (proj.website) links.appendChild(extLink(proj.website, "Live ↗"));
    links.appendChild(extLink(proj.github, "GitHub ↗"));
    foot.appendChild(links);

    card.append(top, foot);
    sideGrid.appendChild(card);
  });

  /* Contributions */
  const contribList = document.getElementById("contributions-list");
  data.contributions.forEach(item => {
    const row = el("div", "contrib-row");
    const text = el("div");
    text.appendChild(el("strong", null, item.title));
    text.appendChild(el("span", null, item.detail));

    const links = el("div", "contrib-links");
    item.links.forEach(lnk => links.appendChild(extLink(lnk.url, lnk.label + " ↗", "contrib-link")));

    row.append(text, links);
    contribList.appendChild(row);
  });

  /* Tech Philosophy */
  const philBody = document.getElementById("philosophy-body");
  const quoteBox = el("blockquote", "phil-quote");
  quoteBox.appendChild(el("p", null, "“" + data.philosophy.quote + "”"));
  quoteBox.appendChild(el("small", null, data.philosophy.quoteTail));

  const pillarsGrid = el("div", "phil-pillars");
  data.philosophy.pillars.forEach(pillar => {
    const card = el("article", "pillar-card");
    card.append(el("h3", null, pillar.title), el("p", null, pillar.body));
    pillarsGrid.appendChild(card);
  });

  const techBar = el("div", "tech-bar");
  const langGroup = el("div", "tech-group");
  langGroup.appendChild(el("span", "tech-label", "Languages & UI"));
  data.philosophy.languagesAndUi.forEach(t => langGroup.appendChild(el("span", "chip", t)));

  const storeGroup = el("div", "tech-group");
  storeGroup.appendChild(el("span", "tech-label", "Storage & State"));
  data.philosophy.storage.forEach(t => storeGroup.appendChild(el("span", "chip", t)));

  const emojiRow = el("div", "emoji-line");
  emojiRow.append(el("span", null, "Me in emojis"), el("span", null, data.philosophy.emojis));

  techBar.append(langGroup, storeGroup, emojiRow);
  philBody.append(quoteBox, pillarsGrid, techBar);

  /* Connect / Where to Find Me */
  const connectGrid = document.getElementById("connect-grid");
  const feat = data.connect.featured;

  const featCard = el("article", "connect-featured");
  const featText = el("div");
  featText.append(
    el("div", "connect-featured-kicker", feat.kicker),
    el("h3", null, feat.label + " — " + feat.handle),
    el("p", null, feat.description)
  );
  const featBtn = extLink(feat.url, "", "btn btn-primary");
  featBtn.appendChild(
    svgIcon(
      "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
    )
  );
  featBtn.appendChild(el("span", null, feat.cta + " ↗"));
  featCard.append(featText, featBtn);
  connectGrid.appendChild(featCard);

  data.connect.links.forEach(item => {
    const card = el("article", "connect-card");
    const top = el("div");
    top.append(
      el("h3", null, item.label),
      el("div", "connect-handle", item.handle),
      el("p", null, item.description)
    );
    const actions = el("div", "connect-actions");
    actions.appendChild(extLink(item.url, item.cta + " ↗", "btn btn-secondary"));
    card.append(top, actions);
    connectGrid.appendChild(card);
  });

  /* Direct Email Card (click-to-reveal) */
  const emailCard = el("article", "connect-card");
  const emailTop = el("div");
  const emailHandle = el("div", "connect-handle", "Direct email (click to reveal)");
  emailTop.append(
    el("h3", null, "Email"),
    emailHandle,
    el("p", null, "Prefer a direct message outside social feeds? Reveal my address below.")
  );
  const emailActions = el("div", "connect-actions");
  const emailRevealBtn = el("a", "btn btn-secondary", "Show Email");
  emailRevealBtn.href = "#connect";
  emailRevealBtn.setAttribute("data-email-reveal", "");

  const copyBtn = el("button", "btn btn-ghost hidden", "Copy");
  copyBtn.type = "button";
  emailActions.append(emailRevealBtn, copyBtn);
  emailCard.append(emailTop, emailActions);
  connectGrid.appendChild(emailCard);

  let emailRevealed = false;
  function decodeEmail() {
    return EMAIL_CODES.map(c => String.fromCharCode(c)).join("");
  }

  function handleEmailReveal(e) {
    if (emailRevealed) return;
    e.preventDefault();
    emailRevealed = true;
    const addr = decodeEmail();
    document.querySelectorAll("[data-email-reveal]").forEach(node => {
      node.textContent = addr;
      node.href = "mailto:" + addr;
      node.removeAttribute("data-email-reveal");
    });
    emailHandle.textContent = addr;
    copyBtn.classList.remove("hidden");
  }

  document.querySelectorAll("[data-email-reveal]").forEach(node => {
    node.addEventListener("click", handleEmailReveal);
  });

  copyBtn.addEventListener("click", () => {
    const addr = decodeEmail();
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(addr).then(() => {
        copyBtn.textContent = "Copied";
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1800);
      });
    }
  });
})();
