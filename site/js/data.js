window.PORTFOLIO_DATA = {
  rack: [
    { idx: "01", label: "Decisiv SMS Launch", detail: "Bi-directional SMS & +20% engagement", value: "+$3M Rev" },
    { idx: "02", label: "Remote Delivery", detail: "Team productivity after going remote", value: "+50%" },
    { idx: "03", label: "Engineering Scale & Security", detail: "3 global teams · SRE · ISO-27002", value: "13–23 Eng" },
    { idx: "04", label: "Credentials & Tenure", detail: "WGU · CompTIA · 3× CIW · FCC N0ZSY", value: "20+ Yrs" }
  ],

  projects: [
    {
      span: "s3",
      cats: ["selfhosted", "ai"],
      kicker: "ACTIVE · v0.14 · HUMAN & AGENT PM",
      links: [{ label: "weave", url: "https://crueber.github.io/weave/" }],
      description: "Self-hosted Kanban project management built for humans and AI agents alike—one Go server, SQLite, OIDC auth, and a first-class CLI + agent skill.",
      stack: "Go · HTMX · SQLite · OIDC",
      dest: "↗ GitHub",
      destUrl: "https://github.com/crueber/weave"
    },
    {
      span: "s3",
      cats: ["selfhosted", "ai"],
      kicker: "ACTIVE · v2.6 · LONG-FORM WRITING",
      links: [{ label: "scríobh", url: "https://crueber.github.io/scriobh/" }],
      description: "Privacy-first writing studio for novels and long manuscripts, self-hosted or desktop—Markdown on disk, Git sync, EPUB compile, and opt-in local/BYO AI.",
      stack: "Go · SQLite · Markdown · OIDC",
      dest: "↗ GitHub",
      destUrl: "https://github.com/crueber/scriobh"
    },
    {
      span: "s2",
      cats: ["selfhosted"],
      kicker: "NEARING BETA · OBJECT-STORE GIT HOST",
      links: [{ label: "spindle", url: "https://crueber.github.io/spindle/" }],
      description: "Complete Go Git host where the object store is the only database—HTTP/SSH, LFS, issues, PRs, CI, OCI registry, static sites, and disposable instances.",
      stack: "Go · Object Storage · OIDC",
      dest: "↗ GitHub",
      destUrl: "https://github.com/crueber/spindle"
    },
    {
      span: "s2",
      cats: ["selfhosted"],
      kicker: "RELEASED · v1.1 · HOMELAB AUTH",
      links: [{ label: "passage", url: "https://crueber.github.io/passage/" }],
      description: "One front door for every self-hosted app—OIDC provider and reverse-proxy forward auth with passkeys, magic links, MFA, and an app launcher.",
      stack: "Go · OIDC · Passkeys · Docker",
      dest: "↗ GitHub",
      destUrl: "https://github.com/crueber/passage"
    },
    {
      span: "s2",
      cats: ["selfhosted"],
      kicker: "RELEASED · v1.0 · PRIVATE START PAGE",
      links: [{ label: "loom", url: "https://github.com/crueber/loom" }],
      description: "Self-hosted personal boards for links, Markdown notes, checklists, and images—take back your new tab in one Go binary and SQLite file.",
      stack: "Go · SQLite · Vanilla JS",
      dest: "↗ GitHub"
    },
    {
      span: "s2",
      cats: ["ai"],
      kicker: "ACTIVE · v0.6 · DAILY STANDUP APP",
      links: [{ label: "Cuisle", url: "https://crueber.github.io/cuisle/" }],
      description: "Cross-platform desktop app (macOS, Windows, Linux) syncing Jira boards locally for daily standups—one screen per person with 21-day ticket pulse tracks.",
      stack: "Go · Wails v3 · TypeScript · SQLite",
      dest: "↗ GitHub",
      destUrl: "https://github.com/crueber/cuisle"
    },
    {
      span: "s2",
      cats: ["ai"],
      kicker: "ACTIVE · v1.3 · MACOS AI METERS",
      links: [{ label: "The Agentic Apple", url: "https://crueber.github.io/the-agentic-apple/" }],
      description: "Native Swift macOS menu bar app showing live plan limit meters for Claude, Codex, OpenCode, OpenRouter, Grok, and Antigravity.",
      stack: "Swift · macOS · AI Agents",
      dest: "↗ GitHub",
      destUrl: "https://github.com/crueber/the-agentic-apple"
    },
    {
      span: "s2",
      cats: ["selfhosted", "ai"],
      kicker: "COMING SOON · LOCAL-FIRST PKM",
      links: [{ label: "Metis", url: "https://github.com/crueber/metis" }],
      description: "Offline-first personal knowledge management and collaborative workspace with block pages, inline collections, comments, desktop & server builds, and an agent CLI.",
      stack: "Go · SQLite · Desktop · Server",
      dest: "↗ GitHub"
    },
    {
      span: "s2",
      cats: ["rf"],
      kicker: "AMATEUR RADIO · N0ZSY",
      links: [{ label: "Hamplitude.net", url: "https://hamplitude.net" }],
      description: "Concept-first US Amateur Radio exam study site (Technician, General, Extra pools) paired with a 286-article RF compendium.",
      stack: "TypeScript · React · MDX · RF",
      dest: "↗ GitHub",
      destUrl: "https://github.com/crueber/hamplitude"
    },
    {
      span: "s2",
      cats: ["ai", "rf"],
      kicker: "OMARCHY SUITE · LINUX BAR WIDGETS",
      links: [
        { label: "agent-meters", url: "https://github.com/crueber/omarchy-plugin-agent-meters" },
        { label: "hambands", url: "https://github.com/crueber/omarchy-hambands" },
        { label: "cw-practice", url: "https://github.com/crueber/omarchy-cw-practice" }
      ],
      description: "Omarchy desktop bar plugins: unified AI agent limit meters, live amateur radio band chart, PARIS-timed Morse trainer, glowing-island-bar, omacoin, and rpgdice.",
      stack: "QML · JavaScript · Hyprland",
      dest: "↗ GitHub"
    },
    {
      span: "s2",
      cats: ["rf"],
      kicker: "WEBGL2 · TUI · ANDROID",
      links: [
        { label: "starship", url: "https://crueber.github.io/starship/" },
        { label: "coldstorage", url: "https://github.com/crueber/coldstorage" },
        { label: "android-brightness", url: "https://github.com/crueber/android-brightness" }
      ],
      description: "Browser WebGL2 starship toy with 100,000+ Gaia stars, Go TUI dashboard for local git fleets, and a zero-permission Android brightness widget.",
      stack: "WebGL2 · Go · Kotlin",
      dest: "↗ Live & GitHub"
    }
  ],

  career: [
    {
      when: "Jan 2022 – Present",
      org: "Decisiv, Inc.",
      title: "Director of Engineering",
      callouts: [
        { text: "+$3M New Revenue (Yr 1)", highlight: true },
        { text: "+20% Customer Engagement", highlight: true },
        { text: "3 Teams · 13–23 People" },
        { text: "LLM Integration" },
        { text: "ISO-27002 & SRE" }
      ],
      summary: "Drove bi-directional SMS launch, directed global engineering plus internal BI & AWS data warehouse teams, led strategic LLM adoption, and standardized on-call reliability and security practices."
    },
    {
      when: "Oct 2019 – Apr 2022",
      org: "Best Buy",
      title: "Senior Engineering Manager",
      callouts: [
        { text: "+2% Avg Revenue / AB Feature", highlight: true },
        { text: "A/B Testing Engine" },
        { text: "High-Volume eCommerce" }
      ],
      summary: "Scaled pricing & offers engineering teams, instituted agile delivery predictability, and guided architecture across Java, Node, React, Redux, AWS, OpenShift, Jenkins, and Docker."
    },
    {
      when: "Jan 2019 – Oct 2019",
      org: "Further",
      title: "Principal Engineering Lead",
      callouts: [
        { text: "30-Dev DC Migration", highlight: true },
        { text: "AWS Serverless FaaS" },
        { text: "Standards & Governance" }
      ],
      summary: "Architected serverless microservices (Lambda, API Gateway, S3, DynamoDB) and enforced engineering conventions for a 30-person migration spanning Java, Node.js, MySQL, and DB2."
    },
    {
      when: "Aug 2017 – Jan 2019",
      org: "ConsenSys",
      title: "Principal Engineering Lead",
      callouts: [
        { text: "Real-Time ETH Pipeline", highlight: true },
        { text: "Blockchain Accounting" },
        { text: "Center of Excellence" }
      ],
      summary: "Built a scalable big-data Ethereum analytics pipeline (Parity/Geth, Cassandra, AWS) and pioneered transparent blockchain auditing software."
    },
    {
      when: "Nov 2014 – Aug 2017",
      org: "DRC & TIES",
      title: "Principal Engineering Lead",
      callouts: [
        { text: "On-Prem DCs Retired", highlight: true },
        { text: ".NET Monolith → Microservices" },
        { text: "Measurable Revenue Lift" }
      ],
      summary: "Re-architected education and eCommerce platforms into AWS cloud-native Node.js/Angular microservices, reducing operational costs and accelerating feature delivery."
    },
    {
      when: "2004 – 2015",
      org: "Citadel & Consulting",
      title: "Founder, Product Engineer & Consultant",
      callouts: [
        { text: "11+ Yrs Consulting", highlight: true },
        { text: "Founded Citadel Software" },
        { text: "GIS & Virtual Deal Rooms" }
      ],
      summary: "Built GIS parcel apps and virtual M&A deal rooms at Citadel Software; shipped Ruby/XP and Java enterprise systems for Novu, Bluewater, Best Buy (2011), Merrill Datasite, Thomson Reuters, ECMC, McKesson, and Food Truck Finder."
    }
  ],

  credentials: {
    when: "Credentials & Stack",
    org: "Education · Licenses · Tech",
    title: "Education, Certifications & Technical Focus",
    callouts: [
      { text: "WGU · IT, Software (2007–10)", highlight: true },
      { text: "CompTIA Security+ & Project+" },
      { text: "3× CIW Specialist" },
      { text: "FCC N0ZSY (General)", highlight: true }
    ],
    stack: [
      "Go", "SolidJS", "HTMX", "SQLite / RocksDB", "Postgres / CockroachDB",
      "Cassandra / ClickHouse", "AWS / Docker", "LLMs / AI", "Java / Node / React", "Rust / Elixir / Bun"
    ]
  }
};
