(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  const rackEl = document.getElementById("rack");
  data.rack.forEach(item => {
    const row = el("div", "rack-row");
    const idx = el("span", "rack-idx", item.idx);
    const meta = el("div", "rack-meta");
    meta.appendChild(el("span", null, item.label));
    meta.appendChild(el("small", null, item.detail));
    const val = el("div", "rack-val", item.value);
    row.append(idx, meta, val);
    rackEl.appendChild(row);
  });

  const bentoEl = document.getElementById("bento");
  data.projects.forEach(proj => {
    const tile = el("article", `tile ${proj.span}`);
    tile.dataset.cat = proj.cats.join(" ");

    const top = el("div");
    top.appendChild(el("div", "t-kicker", proj.kicker));

    const h3 = el("h3");
    proj.links.forEach((lnk, i) => {
      if (i > 0) {
        h3.appendChild(document.createTextNode(i === proj.links.length - 1 ? " & " : ", "));
      }
      const a = el("a", null, lnk.label);
      a.href = lnk.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      h3.appendChild(a);
    });
    top.appendChild(h3);
    top.appendChild(el("p", null, proj.description));

    const foot = el("div", "t-foot");
    foot.appendChild(el("span", null, proj.stack));
    if (proj.destUrl) {
      const destLink = el("a", null, proj.dest);
      destLink.href = proj.destUrl;
      destLink.target = "_blank";
      destLink.rel = "noopener noreferrer";
      foot.appendChild(destLink);
    } else {
      foot.appendChild(el("span", null, proj.dest));
    }

    tile.append(top, foot);
    bentoEl.appendChild(tile);
  });

  const careerEl = document.getElementById("career-panel");
  function buildRoleRow(when, org, title, callouts, summaryText, stackItems) {
    const row = el("div", "role-row");
    const left = el("div", "r-left");
    left.appendChild(el("strong", null, when));
    left.appendChild(el("span", null, org));

    const right = el("div", "r-right");
    right.appendChild(el("h3", null, title));

    const calloutWrap = el("div", "callouts");
    callouts.forEach(c => {
      calloutWrap.appendChild(el("span", c.highlight ? "callout amber" : "callout", c.text));
    });
    right.appendChild(calloutWrap);

    if (summaryText) right.appendChild(el("p", null, summaryText));
    if (stackItems && stackItems.length) {
      const chips = el("div", "stack-chips");
      stackItems.forEach(s => chips.appendChild(el("span", "s-chip", s)));
      right.appendChild(chips);
    }

    row.append(left, right);
    return row;
  }

  data.career.forEach(job => {
    careerEl.appendChild(buildRoleRow(job.when, job.org, job.title, job.callouts, job.summary));
  });

  const cred = data.credentials;
  careerEl.appendChild(buildRoleRow(cred.when, cred.org, cred.title, cred.callouts, null, cred.stack));

  const countEl = document.getElementById("proj-count");
  const tabs = document.querySelectorAll(".tab");
  const tiles = Array.from(bentoEl.querySelectorAll(".tile"));

  function applyFilter(cat) {
    let shown = 0;
    bentoEl.classList.toggle("filtered", cat !== "all");
    tiles.forEach(tile => {
      const cats = tile.dataset.cat.split(" ");
      const hide = cat !== "all" && !cats.includes(cat);
      tile.classList.toggle("hidden", hide);
      if (!hide) shown++;
    });
    countEl.textContent = "Showing " + shown;
  }

  tabs.forEach(btn => {
    btn.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      btn.classList.add("active");
      applyFilter(btn.dataset.filter);
    });
  });

  applyFilter("all");

  const emailTriggers = document.querySelectorAll("[data-email-reveal]");
  let emailRevealed = false;
  function revealEmail(e) {
    if (emailRevealed) return;
    e.preventDefault();
    emailRevealed = true;
    const addr = [99, 114, 117, 101, 98, 101, 114, 64, 103, 109, 97, 105, 108, 46, 99, 111, 109]
      .map(c => String.fromCharCode(c))
      .join("");
    emailTriggers.forEach(node => {
      node.textContent = addr;
      node.href = "mailto:" + addr;
      node.removeAttribute("data-email-reveal");
    });
  }
  emailTriggers.forEach(node => node.addEventListener("click", revealEmail));
})();
