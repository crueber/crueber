window.WORKSHOP_DATA = {
  apps: [
    {
      id: "passage",
      section: "homelab",
      spotlight: true,
      cats: ["selfhosted"],
      name: "passage",
      version: "v1.1.4",
      tagline: "One front door for every home-lab service.",
      summary:
        "Self-hosted authentication for every service you run: reverse-proxy forward-auth, full OpenID Connect provider, and an iconized app launcher in one lightweight Go binary.",
      highlights: [
        "Passkeys, magic links, TOTP MFA, and upstream OIDC sign-in",
        "Per-app access policies by group, role, CIDR range, and schedule",
        "Full signing-key rotation history, audit logs, and read-only admin API tokens",
        "Pairs cleanly with Weave, Fathom, Metis, and Scríobh"
      ],
      stack: ["Go", "OIDC", "Passkeys", "SQLite", "Docker"],
      platforms: ["Linux", "Docker", "Self-Hosted"],
      website: "https://crueber.github.io/passage/",
      github: "https://github.com/crueber/passage",
      releases: "https://github.com/crueber/passage/releases/latest",
      badge: "./assets/badge-passage.png",
      thumb: "./assets/thumb-passage.png"
    },
    {
      id: "weave",
      section: "homelab",
      spotlight: true,
      cats: ["selfhosted", "ai"],
      name: "weave",
      version: "v0.18.0",
      tagline: "Project management built for humans and AI agents alike.",
      summary:
        "A calm, fast Kanban board inspired by Trello and Planka that your whole team — including AI agents — can work together. Run it as a single-container OIDC server or a zero-setup standalone native desktop app.",
      highlights: [
        "Live Kanban with Inbox, WIP limits, keyboard shortcuts, calendars, and public read-only links",
        "First-class cross-platform CLI (weave listen, weave next), agent skill, and MCP connector",
        "Built-in SQLite with zero external database required",
        "Native macOS/Windows/Linux desktop builds with Ed25519-verified updates"
      ],
      stack: ["Go", "HTMX", "SQLite", "OIDC", "MCP"],
      platforms: ["Self-Hosted", "macOS", "Windows", "Linux"],
      website: "https://crueber.github.io/weave/",
      github: "https://github.com/crueber/weave",
      releases: "https://github.com/crueber/weave/releases/latest",
      badge: "./assets/badge-weave.png",
      thumb: "./assets/thumb-weave.png"
    },
    {
      id: "fathom",
      section: "homelab",
      spotlight: true,
      cats: ["selfhosted", "ai"],
      name: "fathom",
      version: "v0.1.6",
      tagline: "Privacy-first, security-conscious web and product analytics in one binary.",
      summary:
        "Inspired by Umami and engineered with a tiny attack surface: a ~19 MB static Go binary, 5 direct Go dependencies, zero npm packages, zero third-party CDNs, and 100% OIDC authentication.",
      highlights: [
        "Full analytics suite — realtime traffic, funnels, journeys, retention, attribution, revenue, and Core Web Vitals",
        "Sandboxed session replays, click/scroll heatmaps, short links, tracking pixels, and PII-scrubbed error tracking",
        "~33 MB idle RAM with PostgreSQL 17 and Observatory ⌘K multi-site switcher",
        "Streamable HTTP /mcp server exposing 23 read-only tools for AI agents"
      ],
      stack: ["Go", "PostgreSQL", "OIDC", "MCP", "Vanilla JS"],
      platforms: ["Linux", "Docker", "Self-Hosted"],
      website: "https://crueber.github.io/fathom/",
      github: "https://github.com/crueber/fathom",
      releases: "https://github.com/crueber/fathom/releases/latest",
      badge: "./assets/badge-fathom.png",
      thumb: "./assets/thumb-fathom.png"
    },
    {
      id: "spindle",
      section: "homelab",
      spotlight: false,
      cats: ["selfhosted"],
      name: "spindle",
      version: "Nearing Beta",
      tagline: "Object-store Git collaboration where the bucket is the only database.",
      summary:
        "A complete Go Git forge inspired by walgit, GitHub, Gitea, and Forgejo where refs, packs, issues, PRs, CI runs, and policies live directly in object storage — making server instances completely disposable.",
      highlights: [
        "Smart HTTP & SSH Git, LFS, bundles, issues, pull requests, reviews, Threads CI, OCI registry, and static sites",
        "No SQL database, no Redis, no search cluster — wipe any instance and lose nothing but cache warmth",
        "Wire-compatible with walgit's bucket format verified by golden fixtures",
        "Single binary covers serve, maintain, events, and runner"
      ],
      stack: ["Go", "Object Store", "Git", "OIDC"],
      platforms: ["Linux", "Docker", "Self-Hosted"],
      website: "https://crueber.github.io/spindle/",
      github: "https://github.com/crueber/spindle",
      releases: null,
      badge: "./assets/badge-spindle.png",
      thumb: "./assets/thumb-spindle.png"
    },
    {
      id: "loom",
      section: "homelab",
      spotlight: false,
      cats: ["selfhosted"],
      name: "loom",
      version: "Single Binary",
      tagline: "Take back your new tab with a private, self-hosted start page.",
      summary:
        "Minimal personal boards for links, Markdown notes, todo checklists, and images — shipped in one tiny Go binary with native ES modules (no JS bundler or framework) and a single SQLite file.",
      highlights: [
        "Boards, collapsible columns, and drag-and-drop cards across columns and boards",
        "Four block types per card: auto-titled links with favicons, Markdown notes, checklists, and images",
        "Six paper/ink board themes with per-column color washes and inline click-to-edit",
        "Optional OpenID Connect login with per-board viewer/editor invites"
      ],
      stack: ["Go", "SQLite", "Vanilla JS", "OIDC"],
      platforms: ["Linux", "Docker", "Self-Hosted"],
      website: null,
      github: "https://github.com/crueber/loom",
      releases: null,
      badge: "./assets/badge-loom.png",
      thumb: "./assets/thumb-loom.png"
    },
    {
      id: "metis",
      section: "standalone",
      spotlight: true,
      cats: ["standalone", "selfhosted", "ai"],
      name: "Metis",
      version: "v0.2.12",
      tagline: "Local-first personal knowledge workspace & collaborative team server.",
      summary:
        "Inspired by Notion, built to run completely offline with zero listening ports on your machine — and seamlessly federate with self-hosted OIDC team servers when you collaborate.",
      highlights: [
        "Block pages, embedded Collections (Table, Board, List), interactive Mermaid diagrams, HTML5 canvas whiteboards, and block-anchored comments",
        "Zero-port desktop storage in SQLite WAL + content-addressed blobs, with portable .zip and PNG exports",
        "Cross-host federation lets one desktop app work smoothly across personal and team servers",
        "17 ACL-enforced MCP tools over both local stdio and hosted OAuth 2.1 Streamable HTTP"
      ],
      stack: ["Go", "Wails", "SQLite WAL", "OIDC", "MCP"],
      platforms: ["macOS", "Windows", "Linux", "Server"],
      website: "https://crueber.github.io/metis/",
      github: "https://github.com/crueber/metis",
      releases: "https://github.com/crueber/metis/releases/latest",
      badge: "./assets/badge-metis.png",
      thumb: "./assets/thumb-metis.png"
    },
    {
      id: "scriobh",
      section: "standalone",
      spotlight: true,
      cats: ["standalone", "selfhosted", "ai"],
      name: "Scríobh",
      pronunciation: "shk-reev",
      version: "v3.0.1",
      tagline: "Your next novel writing studio — from first chapter to finished book.",
      summary:
        "Privacy-first long-form writing software for novels, reports, and essay runs. Your manuscript lives as plain-text Markdown on disk that you can open anywhere, on desktop or your own server.",
      highlights: [
        "Outline, index cards, calm distraction-free writing view, inline alternative wordings, and non-destructive ghosted passages",
        "Built-in Canon for characters, places, items, timelines, and continuity checks across a series",
        "Writing Studio tracks words added (never penalizing cuts), daily goals, streaks, and sprints",
        "Compiles directly to EPUB 3, print-ready PDF, Word, or standard manuscript presets, with opt-in local or BYO AI"
      ],
      stack: ["Go", "SQLite", "Markdown", "Git Sync", "OIDC"],
      platforms: ["macOS", "Windows", "Linux", "Server"],
      website: "https://crueber.github.io/scriobh/",
      github: "https://github.com/crueber/scriobh",
      releases: "https://github.com/crueber/scriobh/releases/latest",
      badge: "./assets/badge-scriobh.png",
      thumb: "./assets/thumb-scriobh.png"
    },
    {
      id: "downright",
      section: "standalone",
      spotlight: true,
      cats: ["standalone"],
      name: "Downright",
      version: "v0.3.1",
      tagline: "Premium, ultra-fast, strictly offline Markdown viewer & editor.",
      summary:
        "Engineered to replace sluggish Electron Markdown viewers: opens and renders 500 KB specifications in ~35 ms with zero scroll-height drift, zero outbound network bytes, and full desktop + CLI parity.",
      highlights: [
        "Read, Split, Write, and Focus modes with hierarchical H1–H6 outline and multi-tab or folder workspace views",
        "Strict zero-telemetry guarantee — zero analytics, zero CDNs, remote images blocked by default",
        "Four WCAG 2.2 AA themes (Alabaster, Charcoal, Sepia, High Contrast) plus live-reloaded custom JSON themes",
        "Native desktop window + full CLI (downright ./docs) sharing one Go operations core"
      ],
      stack: ["Go", "Wails v3", "Svelte 5", "CodeMirror 6"],
      platforms: ["macOS", "Windows", "Linux"],
      website: "https://crueber.github.io/downright/",
      github: "https://github.com/crueber/downright",
      releases: "https://github.com/crueber/downright/releases/latest",
      badge: "./assets/badge-downright.png",
      thumb: "./assets/thumb-downright.png"
    },
    {
      id: "audiliberate",
      section: "standalone",
      spotlight: false,
      cats: ["standalone"],
      name: "Audiliberate",
      version: "v1.0.5",
      tagline: "Your Audible library, liberated to lossless M4B without re-encoding.",
      summary:
        "Native desktop app and CLI written in pure Go + Wails v3 — zero FFmpeg, zero Python, and zero audible-cli. Decrypts and remuxes Audible books in seconds into clean, chaptered .m4b files.",
      highlights: [
        "100% lossless frame decryption via hardware-accelerated Go crypto/aes + mp4ff remuxing (no quality loss)",
        "Intentional 3-step 1. Download → 2. Convert → 3. Move workflow with Recent 20 / All Books filter",
        "Seamlessly merges multipart books while preserving chapters, cover art, series, and narrator metadata",
        "Organizes completed audiobooks into clean Author/Book folders with zero open localhost ports"
      ],
      stack: ["Go", "Wails v3", "SQLite", "Pure Go MP4"],
      platforms: ["macOS", "Windows", "Linux"],
      website: "https://crueber.github.io/audiliberate/",
      github: "https://github.com/crueber/audiliberate",
      releases: "https://github.com/crueber/audiliberate/releases/latest",
      badge: "./assets/badge-audiliberate.png",
      thumb: "./assets/thumb-audiliberate.png"
    },
    {
      id: "the-agentic-apple",
      section: "standalone",
      spotlight: false,
      cats: ["standalone", "meters", "ai"],
      name: "The Agentic Apple",
      version: "v1.4.2",
      tagline: "Native macOS menu bar meters for every AI coding agent you use.",
      summary:
        "A lightweight native Swift menu bar app tracking live session, weekly, and spend limits across Claude, Codex, OpenCode, OpenRouter, Grok, and Antigravity — with zero Node runtime and no background daemon.",
      highlights: [
        "Automatic detection keeps unused agents out of your menu bar",
        "Pace-aware color thresholds flag fast-burning quotas before you hit the wall",
        "Drag-to-reorder marks and expandable detail panel showing reset timers and usage",
        "Native macOS sibling of agent-meters for Omarchy Linux"
      ],
      stack: ["Swift", "macOS 14+", "Menu Bar"],
      platforms: ["macOS"],
      website: "https://crueber.github.io/the-agentic-apple/",
      github: "https://github.com/crueber/the-agentic-apple",
      releases: "https://github.com/crueber/the-agentic-apple/releases/latest",
      badge: "./assets/badge-the-agentic-apple.png",
      thumb: "./assets/thumb-the-agentic-apple.png",
      sibling: { label: "agent-meters (Linux)", targetId: "agent-meters" }
    },
    {
      id: "agent-meters",
      section: "standalone",
      spotlight: false,
      cats: ["standalone", "meters", "ai"],
      name: "agent-meters",
      version: "Omarchy Plugin",
      tagline: "Unified Linux desktop bar meters for live AI agent quotas and pacing.",
      summary:
        "One Omarchy/Quickshell bar widget for OpenRouter, OpenCode, Grok, Codex, Claude, and Antigravity — each with its own clean mark, limit bars, and pace thresholds.",
      highlights: [
        "Colors meters by burn pace by default (usage share vs. elapsed window) with optional fullness mode",
        "Unified successor to the standalone OpenRouter, OpenCode, and Grok bar plugins",
        "Click-open detail popover with per-key spend, session/weekly windows, and reset countdowns",
        "Linux sibling of The Agentic Apple"
      ],
      stack: ["QML", "JavaScript", "Quickshell", "Wayland"],
      platforms: ["Linux", "Omarchy"],
      website: null,
      github: "https://github.com/crueber/omarchy-plugin-agent-meters",
      releases: null,
      badge: "./assets/badge-agent-meters.png",
      thumb: "./assets/thumb-agent-meters.png",
      sibling: { label: "The Agentic Apple (macOS)", targetId: "the-agentic-apple" }
    },
    {
      id: "cuimhne",
      section: "standalone",
      spotlight: false,
      cats: ["standalone"],
      name: "Cuimhne",
      pronunciation: "KIV-neh",
      version: "v0.1.10",
      tagline: "Local-first, encrypted Signal chat history viewer, search engine, and archiver.",
      summary:
        "Irish for memory. Gives years of Signal conversations a permanent, AES-256 encrypted home on your own machine — searchable in ~24 ms across 100,000 messages without touching the cloud.",
      highlights: [
        "52-week text-volume Activity Atlas heatmap with click-and-drag multi-day transcript swaths and 24-hour scrubber",
        "Instant SQLite FTS5 Search & Hit Map across message bodies and filenames (has:file, has:link, from:me)",
        "Safely merges read-only snapshots from Signal Desktop plus .jsonl, Markdown, and portable .cuimhne archives",
        "Encrypted at rest in SQLCipher + AES-256-GCM attachments with zero network sockets"
      ],
      stack: ["Go", "Wails", "SQLCipher", "FTS5"],
      platforms: ["macOS", "Windows", "Linux"],
      website: "https://crueber.github.io/cuimhne/",
      github: "https://github.com/crueber/cuimhne",
      releases: "https://github.com/crueber/cuimhne/releases/latest",
      badge: "./assets/badge-cuimhne.png",
      thumb: "./assets/thumb-cuimhne.png"
    },
    {
      id: "cuisle",
      section: "standalone",
      spotlight: false,
      cats: ["standalone"],
      name: "Cuisle",
      pronunciation: "KISH-luh",
      version: "v0.10.0",
      tagline: "The pulse of your Jira boards, synced locally for daily standups.",
      summary:
        "Irish for pulse. Replaces awkward Jira screen-sharing with a calm, keyboard-driven standup screen: one person at a time, every ticket they own, and how each ticket moved over the last 21 days.",
      highlights: [
        "21-day pulse track per ticket showing lane history, blockers, commits, PRs, and comments at a glance",
        "Automatic days-in-lane counters highlight stalled tickets past your per-lane threshold",
        "Offline ⌘K fuzzy ticket search, in-place ticket inspection/editing, and whole-board overview",
        "Multi-team tabs with instant 1–9 switching and local SQLite sync"
      ],
      stack: ["Go", "Wails v3", "TypeScript", "SQLite"],
      platforms: ["macOS", "Windows", "Linux"],
      website: "https://crueber.github.io/cuisle/",
      github: "https://github.com/crueber/cuisle",
      releases: "https://github.com/crueber/cuisle/releases/latest",
      badge: "./assets/badge-cuisle.png",
      thumb: "./assets/thumb-cuisle.png"
    },
    {
      id: "coldstorage",
      section: "standalone",
      spotlight: false,
      cats: ["standalone"],
      name: "coldstorage",
      version: "v1.0.15",
      tagline: "Live terminal dashboard for inspecting a fleet of local Git repositories.",
      summary:
        "A fast Go reimplementation of Andy Miller's drydock — shows dirty state, branch status, ahead/behind counts, tags, and release readiness across 500–1,000+ checkouts in real time.",
      highlights: [
        "Fingerprint gate + filesystem watchers stay responsive across massive repo fleets without process storms",
        "Honest org sync (pull --ff-only) for GitHub, GitLab, and Forgejo — never merges, rewrites, or deletes",
        "Rich repo detail view with branch tables, changelog verdicts, and commit history",
        "One-key hand-offs to lazygit/tig, terminal file managers, or a subshell"
      ],
      stack: ["Go", "Bubbletea", "Git", "TUI"],
      platforms: ["Linux", "macOS", "Terminal"],
      website: null,
      github: "https://github.com/crueber/coldstorage",
      releases: "https://github.com/crueber/coldstorage/releases/latest",
      badge: "./assets/badge-coldstorage.png",
      thumb: "./assets/thumb-coldstorage.png"
    },
    {
      id: "android-brightness",
      section: "standalone",
      spotlight: false,
      cats: ["standalone"],
      name: "android-brightness",
      version: "v1.1.2",
      tagline: "Minimal, zero-internet-permission brightness slider widget for Android.",
      summary:
        "Built because finding a clean, non-bloated home screen brightness bar in 2026 shouldn't require ads, background services, or network permissions.",
      highlights: [
        "10-segment gamma-corrected horizontal bar matching Quick Settings steps",
        "Single tap sets brightness and disables auto-brightness so your choice sticks",
        "Resizable home-screen widget with clean 50% / 100% visual markers",
        "Zero internet permission, zero background services, installable directly via Obtainium or GitHub Releases"
      ],
      stack: ["Kotlin", "Android", "AppWidget"],
      platforms: ["Android 8+"],
      website: null,
      github: "https://github.com/crueber/android-brightness",
      releases: "https://github.com/crueber/android-brightness/releases/latest",
      badge: "./assets/badge-android-brightness.png",
      thumb: "./assets/thumb-android-brightness.png"
    }
  ],

  sideProjects: [
    {
      name: "Hamplitude.net",
      badge: "Amateur Radio · N0ZSY",
      summary:
        "Concept-first study site for US Amateur Radio exams (Technician, General, Extra) paired with an RF compendium.",
      stack: ["TypeScript", "React", "RF"],
      website: "https://hamplitude.net",
      github: "https://github.com/crueber/hamplitude"
    },
    {
      name: "omarchy-hambands",
      badge: "Omarchy · RF",
      summary:
        "Live amateur radio spectrum drawn to scale in the Omarchy desktop bar, colored by mode with license-class privileges.",
      stack: ["JavaScript", "QML"],
      website: null,
      github: "https://github.com/crueber/omarchy-hambands"
    },
    {
      name: "omarchy-cw-practice",
      badge: "Omarchy · Morse",
      summary:
        "PARIS-timed CW (Morse code) receiving trainer in the Omarchy shell with sidetone and delayed character reveal.",
      stack: ["QML"],
      website: null,
      github: "https://github.com/crueber/omarchy-cw-practice"
    },
    {
      name: "omarchy-glowing-island-bar",
      badge: "Omarchy · UI",
      summary:
        "Full Omarchy bar replacement rendering each section as a glowing island separated by transparent gaps.",
      stack: ["QML"],
      website: null,
      github: "https://github.com/crueber/omarchy-glowing-island-bar"
    },
    {
      name: "omarchy-plugin-rpgdice",
      badge: "Omarchy · Utility",
      summary:
        "Tabletop RPG dice roller widget for the Omarchy bar supporting standard, Fate, and custom dice expressions.",
      stack: ["QML"],
      website: null,
      github: "https://github.com/crueber/omarchy-plugin-rpgdice"
    },
    {
      name: "starship",
      badge: "WebGL2",
      summary:
        "Interactive browser starship flight toy navigating 100,000+ real stars from the Gaia catalog.",
      stack: ["JavaScript", "WebGL2"],
      website: "https://crueber.github.io/starship/",
      github: "https://github.com/crueber/starship"
    }
  ],

  contributions: [
    {
      title: "Navidrome support for cliamp",
      detail: "Added Navidrome music server integration to bjarneo/cliamp.",
      links: [{ label: "bjarneo/cliamp", url: "https://github.com/bjarneo/cliamp" }]
    },
    {
      title: "OpenCode support for text-transform",
      detail: "Extended the Omarchy text-transform plugin to drive OpenCode.",
      links: [
        {
          label: "crueber/omarchy-text-transform",
          url: "https://github.com/crueber/omarchy-text-transform"
        }
      ]
    },
    {
      title: "Multiple monitors for roma-workspaces",
      detail: "Multi-display support for Roman-numeral Omarchy workspace indicators.",
      links: [
        {
          label: "SmartALB/omarchy-roma-workspaces",
          url: "https://github.com/SmartALB/omarchy-roma-workspaces"
        }
      ]
    },
    {
      title: "Homebrew packaging & tap",
      detail: "Homebrew cask for omawrite alongside a personal Homebrew tap for my own tools.",
      links: [
        { label: "homebrew-omawrite", url: "https://github.com/crueber/homebrew-omawrite" },
        { label: "homebrew-tap", url: "https://github.com/crueber/homebrew-tap" }
      ]
    },
    {
      title: "Miscellany: dotfiles & gists",
      detail: "Vim, zsh, git, and tmux configuration plus random and questionably useful gists.",
      links: [
        { label: "crueber/dotfiles", url: "https://github.com/crueber/dotfiles" },
        { label: "gist.github.com/crueber", url: "https://gist.github.com/crueber" }
      ]
    }
  ],

  philosophy: {
    quote: "Simplify, Decentralize, and Open Source.",
    quoteTail: "Those are the name of the game.",
    pillars: [
      {
        title: "Own Your Tools & Data",
        body: "Software belongs on your hardware, in open formats you can inspect ten years from now. Local SQLite files, plain Markdown on disk, and self-hosted single binaries beat walled gardens every time."
      },
      {
        title: "Small Surface, Honest Defaults",
        body: "Zero third-party cookies, zero telemetry, zero unnecessary dependencies. Every app should start fast, respect your machine's resources, and leave out anything that only serves a platform."
      },
      {
        title: "Work With AI, Not Against It",
        body: "AI is making a lot of language and framework choices superfluous, and it's going to continue. Don't be scared of it, learn to live with it, and how to use it well. It isn't going anywhere."
      }
    ],
    languagesAndUi: ["Go", "Bun", "Rust", "Elixir", "HTMX", "SolidJS"],
    storage: ["SQLite", "RocksDB", "Postgres", "Flat Files"],
    emojis: "✝️ 👨‍💻 💻 🌎 📻 🎶 🎸 📖 🔐 🎧"
  },

  connect: {
    featured: {
      id: "x",
      label: "X (Twitter)",
      handle: "@crueber",
      kicker: "PRIMARY SOCIAL · BUILD LOGS & NOTES",
      description:
        "Where I post new releases, work-in-progress screenshots, self-hosted experiments, amateur radio tinkering, and notes on building with AI.",
      url: "https://x.com/crueber",
      cta: "Follow @crueber on X"
    },
    links: [
      {
        id: "github",
        label: "GitHub",
        handle: "github.com/crueber",
        description: "Source repositories, release binaries, issues, and container packages.",
        url: "https://github.com/crueber",
        cta: "Browse repositories"
      },
      {
        id: "sponsors",
        label: "GitHub Sponsors",
        handle: "sponsors/crueber",
        description: "Support independent MIT-licensed tools if any of them save you time.",
        url: "https://github.com/sponsors/crueber",
        cta: "Sponsor my work"
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: "linkedin.com/in/cwrueber",
        description: "Professional profile and direct industry connections.",
        url: "https://www.linkedin.com/in/cwrueber",
        cta: "Connect on LinkedIn"
      }
    ]
  }
};
