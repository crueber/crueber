window.OMARCHY_THEMES_DATA = {
  summary: {
    themeCount: 8,
    sceneCount: 35,
    introCount: 20,
    loopCount: 15
  },

  themes: [
    {
      id: "advent",
      repo: "omarchy-advent-theme",
      name: "Advent",
      setName: "Advent",
      category: "biblical",
      categoryLabel: "Biblical & Faith",
      cats: ["biblical", "intros"],
      contrast: "15.2:1 AAA",
      borderNote: "Candlelight gold to liturgical violet",
      borderGradient: ["#ebc062", "#be94e8"],
      tagline: "Four Sundays of Advent — Hope, Peace, Joy & Love with Scripture inscriptions.",
      summary:
        "Four native 4K illustrated scenes marking the Sundays of Advent, each paired with a silent lighting-reveal intro and safe-margin Scripture inscription over a warm liturgical violet-and-gold dark palette.",
      topics: ["4K", "Animated", "Advent", "Biblical", "Scripture"],
      stats: { scenes: 4, intros: 4, loops: 0 },
      socialCard: "../assets/themes/advent-social.webp",
      heroScene: "../assets/themes/advent-scene.webp",
      gallery: "https://crueber.github.io/omarchy-advent-theme/",
      github: "https://github.com/crueber/omarchy-advent-theme",
      rawBase: "https://raw.githubusercontent.com/crueber/omarchy-advent-theme/main/",
      palette: {
        background: "#131119",
        dark_background: "#0e0c13",
        lighter_background: "#211d2b",
        selection: "#2e2440",
        foreground: "#f0e7d6",
        muted: "#948c9e",
        accent: "#ebc062",
        red: "#e27880",
        orange: "#e89c5a",
        yellow: "#f0cb6e",
        green: "#84bc88",
        cyan: "#72bab4",
        blue: "#84abde",
        magenta: "#be94e8",
        hyprland_active_border: "rgba(ebc062ff) rgba(be94e8ff) 45deg",
        hyprland_inactive_border: "rgba(4c435ecc)"
      },
      scenes: [
        {
          title: "Hope — Promise in the Scroll",
          ref: "Isaiah 7:14",
          kind: "intro",
          image: "backgrounds/1-promise-in-the-scroll.webp",
          video: "screenshots/web/1-promise-in-the-scroll.mp4"
        },
        {
          title: "Peace — O Little Town",
          ref: "Micah 5:2",
          kind: "intro",
          image: "backgrounds/2-o-little-town.webp",
          video: "screenshots/web/2-o-little-town.mp4"
        },
        {
          title: "Joy — Magnificat Dawn",
          ref: "Luke 1:46–47",
          kind: "intro",
          image: "backgrounds/3-magnificat-dawn.webp",
          video: "screenshots/web/3-magnificat-dawn.mp4"
        },
        {
          title: "Love — The Word Became Flesh",
          ref: "John 1:14",
          kind: "intro",
          image: "backgrounds/4-the-word-became-flesh.webp",
          video: "screenshots/web/4-the-word-became-flesh.mp4"
        }
      ]
    },
    {
      id: "american-heartland",
      repo: "omarchy-american-heartland-theme",
      name: "American Heartland",
      setName: "American Heartland",
      category: "heritage",
      categoryLabel: "Historical & Heritage",
      cats: ["heritage", "intros", "loops"],
      contrast: "14.1:1 AAA",
      borderNote: "Tallow gold to Cascade alpine teal",
      borderGradient: ["#e6b960", "#75bcb6"],
      tagline: "Four native 4K painted scenes of American craft, civic rooms, and mountain watchtowers.",
      summary:
        "From candlelit Independence Hall and a glowing Pittsburgh steel forge to a Cascade mountain lookout and the Library of Congress rotunda — backed by Independence baize selection and tallow-gold accents.",
      topics: ["4K", "Painted", "Americana", "3 Intros", "1 Loop"],
      stats: { scenes: 4, intros: 3, loops: 1 },
      socialCard: "../assets/themes/american-heartland-social.webp",
      heroScene: "../assets/themes/american-heartland-scene.webp",
      gallery: "https://crueber.github.io/omarchy-american-heartland-theme/",
      github: "https://github.com/crueber/omarchy-american-heartland-theme",
      rawBase: "https://raw.githubusercontent.com/crueber/omarchy-american-heartland-theme/main/",
      palette: {
        background: "#141820",
        dark_background: "#0f131a",
        lighter_background: "#212734",
        selection: "#2a3f36",
        foreground: "#eee4cf",
        muted: "#858d99",
        accent: "#e6b960",
        red: "#df7768",
        orange: "#e59354",
        yellow: "#e6b960",
        green: "#7fbe8c",
        cyan: "#75bcb6",
        blue: "#84aed8",
        magenta: "#c994b4",
        hyprland_active_border: "rgba(e6b960ff) rgba(75bcb6ff) 45deg",
        hyprland_inactive_border: "rgba(4a5364cc)"
      },
      scenes: [
        {
          title: "Independence Chamber",
          ref: null,
          kind: "intro",
          image: "backgrounds/1-independence-chamber.webp",
          video: "backgrounds/intros/1-independence-chamber.mp4"
        },
        {
          title: "Pittsburgh Steel Forge",
          ref: null,
          kind: "loop",
          image: "backgrounds/2-pittsburgh-forge.webp",
          video: "backgrounds/loops/2-pittsburgh-forge.mp4"
        },
        {
          title: "Cascade Fire Lookout",
          ref: null,
          kind: "intro",
          image: "backgrounds/3-cascade-fire-lookout.webp",
          video: "backgrounds/intros/3-cascade-fire-lookout.mp4"
        },
        {
          title: "Library of Congress Rotunda",
          ref: null,
          kind: "intro",
          image: "backgrounds/4-library-of-congress-rotunda.webp",
          video: "backgrounds/intros/4-library-of-congress-rotunda.mp4"
        }
      ]
    },
    {
      id: "celtic-scriptorium",
      repo: "omarchy-celtic-scriptorium-theme",
      name: "Celtic Scriptorium",
      setName: "Celtic Scriptorium",
      category: "heritage",
      categoryLabel: "Historical & Heritage",
      cats: ["heritage", "intros", "loops"],
      contrast: "14.5:1 AAA",
      borderNote: "Beeswax & orpiment gold to Atlantic crest teal",
      borderGradient: ["#ebb854", "#64b8b8"],
      tagline: "An Irish island monastery in 4K oil paintings with a Book-of-Kells mineral pigment palette.",
      summary:
        "Candlelit manuscripts, ground mineral pigments, a peat hearth in a stone beehive cell, and a storm-swept oratory arch — tuned around wet basalt stone, illuminated vellum, and malachite verdigris.",
      topics: ["4K", "Oil Painting", "Celtic", "Cozy", "3 Loops"],
      stats: { scenes: 4, intros: 1, loops: 3 },
      socialCard: "../assets/themes/celtic-scriptorium-social.webp",
      heroScene: "../assets/themes/celtic-scriptorium-scene.webp",
      gallery: "https://crueber.github.io/omarchy-celtic-scriptorium-theme/",
      github: "https://github.com/crueber/omarchy-celtic-scriptorium-theme",
      rawBase: "https://raw.githubusercontent.com/crueber/omarchy-celtic-scriptorium-theme/main/",
      palette: {
        background: "#141411",
        dark_background: "#0f0f0c",
        lighter_background: "#21201b",
        selection: "#22362e",
        foreground: "#efe3cb",
        muted: "#827e71",
        accent: "#ebb854",
        red: "#dc6559",
        orange: "#e38c4c",
        yellow: "#ebb854",
        green: "#6fc492",
        cyan: "#64b8b8",
        blue: "#75a6cf",
        magenta: "#c989a8",
        hyprland_active_border: "rgba(ebb854ff) rgba(64b8b8ff) 45deg",
        hyprland_inactive_border: "rgba(47453acc)"
      },
      scenes: [
        {
          title: "The Cliffside Scriptorium",
          ref: null,
          kind: "loop",
          image: "backgrounds/1-cliffside-scriptorium.webp",
          video: "backgrounds/loops/1-cliffside-scriptorium.mp4"
        },
        {
          title: "The Illuminator's Workbench",
          ref: null,
          kind: "loop",
          image: "backgrounds/2-pigment-workbench.webp",
          video: "backgrounds/loops/2-pigment-workbench.mp4"
        },
        {
          title: "The Beehive Cell Peat Hearth",
          ref: null,
          kind: "loop",
          image: "backgrounds/3-peat-hearth-cell.webp",
          video: "backgrounds/loops/3-peat-hearth-cell.mp4"
        },
        {
          title: "The Storm-Swept Oratory Arch",
          ref: null,
          kind: "intro",
          image: "backgrounds/4-oratory-lantern-arch.webp",
          video: "backgrounds/intros/4-oratory-lantern-arch.mp4"
        }
      ]
    },
    {
      id: "middle-earth",
      repo: "omarchy-middle-earth-theme",
      name: "Middle-earth",
      setName: "Middle Earth",
      category: "fantasy",
      categoryLabel: "Fantasy",
      cats: ["fantasy", "intros", "loops"],
      contrast: "13.4:1 AAA",
      borderNote: "Mallorn gold to ithildin starlight",
      borderGradient: ["#e6ba63", "#7eb8b2"],
      tagline: "Eight native 4K painted Middle-earth scenes from Bag End to Tolkien's Study.",
      summary:
        "The largest pack in the collection: eight storybook worlds spanning Bag End, Tom Bombadil's house, Rivendell, Beorn's Hall, the Doors of Durin, Lothlórien, the Grey Havens, and Tolkien's desk.",
      topics: ["4K", "8 Scenes", "Middle-earth", "6 Intros", "2 Loops"],
      stats: { scenes: 8, intros: 6, loops: 2 },
      socialCard: "../assets/themes/middle-earth-social.webp",
      heroScene: "../assets/themes/middle-earth-scene.webp",
      gallery: "https://crueber.github.io/omarchy-middle-earth-theme/",
      github: "https://github.com/crueber/omarchy-middle-earth-theme",
      rawBase: "https://raw.githubusercontent.com/crueber/omarchy-middle-earth-theme/main/",
      palette: {
        background: "#1b1a16",
        dark_background: "#151410",
        lighter_background: "#2a2720",
        selection: "#3b4a36",
        foreground: "#ece1c8",
        muted: "#8f8570",
        accent: "#e6ba63",
        red: "#dd7e68",
        orange: "#e39a5d",
        yellow: "#e8c670",
        green: "#99be70",
        cyan: "#7eb8b2",
        blue: "#88aec8",
        magenta: "#c996ad",
        hyprland_active_border: "rgba(e6ba63ff) rgba(7eb8b2ff) 45deg",
        hyprland_inactive_border: "rgba(5a5140cc)"
      },
      scenes: [
        {
          title: "Bag End",
          ref: null,
          kind: "intro",
          image: "backgrounds/1-bag-end.webp",
          video: "screenshots/web/1-bag-end.mp4"
        },
        {
          title: "House of Tom Bombadil",
          ref: null,
          kind: "intro",
          image: "backgrounds/2-tom-bombadil.webp",
          video: "screenshots/web/2-tom-bombadil.mp4"
        },
        {
          title: "Rivendell",
          ref: null,
          kind: "loop",
          image: "backgrounds/3-rivendell.webp",
          video: "screenshots/web/3-rivendell.mp4"
        },
        {
          title: "Beorn's Hall",
          ref: null,
          kind: "loop",
          image: "backgrounds/4-beorns-hall.webp",
          video: "screenshots/web/4-beorns-hall.mp4"
        },
        {
          title: "Doors of Durin",
          ref: null,
          kind: "intro",
          image: "backgrounds/5-doors-of-durin.webp",
          video: "screenshots/web/5-doors-of-durin.mp4"
        },
        {
          title: "Lothlórien",
          ref: null,
          kind: "intro",
          image: "backgrounds/6-lothlorien.webp",
          video: "screenshots/web/6-lothlorien.mp4"
        },
        {
          title: "The Grey Havens",
          ref: null,
          kind: "intro",
          image: "backgrounds/7-the-grey-havens.webp",
          video: "screenshots/web/7-the-grey-havens.mp4"
        },
        {
          title: "Tolkien's Study",
          ref: null,
          kind: "intro",
          image: "backgrounds/8-tolkiens-study.webp",
          video: "screenshots/web/8-tolkiens-study.mp4"
        }
      ]
    },
    {
      id: "biblical-arc",
      repo: "omarchy-biblical-arc-themes",
      name: "Biblical Arc",
      setName: "Biblical Arc Themes",
      category: "biblical",
      categoryLabel: "Biblical & Faith",
      cats: ["biblical", "intros", "loops"],
      contrast: "14.5:1 AAA",
      borderNote: "Sinai burnished gold to New Jerusalem jasper",
      borderGradient: ["#eab95a", "#68bfb2"],
      tagline: "Five scenes tracing Scripture's arc — Creation, Exodus, Golgotha, Resurrection & New Creation.",
      summary:
        "Sweeps from the Four Rivers of Eden through the Burning Bush, Three Crosses at Golgotha, and the Stone Rolled Away to the River of Life, framed in Sinai gold and jasper teal.",
      topics: ["4K", "5 Scenes", "Biblical", "3 Intros", "2 Loops"],
      stats: { scenes: 5, intros: 3, loops: 2 },
      socialCard: "../assets/themes/biblical-arc-social.webp",
      heroScene: "../assets/themes/biblical-arc-scene.webp",
      gallery: "https://crueber.github.io/omarchy-biblical-arc-themes/",
      github: "https://github.com/crueber/omarchy-biblical-arc-themes",
      rawBase: "https://raw.githubusercontent.com/crueber/omarchy-biblical-arc-themes/main/",
      palette: {
        background: "#131518",
        dark_background: "#0e1013",
        lighter_background: "#21252b",
        selection: "#2b423a",
        foreground: "#eee4cf",
        muted: "#8f8b80",
        accent: "#eab95a",
        red: "#e07262",
        orange: "#ea9752",
        yellow: "#ecc668",
        green: "#82be7e",
        cyan: "#68bfb2",
        blue: "#7da8d6",
        magenta: "#c292bc",
        hyprland_active_border: "rgba(eab95aff) rgba(68bfb2ff) 45deg",
        hyprland_inactive_border: "rgba(484e58cc)"
      },
      scenes: [
        {
          title: "The Four Rivers of Eden",
          ref: "Genesis 2:10",
          kind: "loop",
          image: "backgrounds/1-four-rivers-of-eden.webp",
          video: "screenshots/web/1-four-rivers-of-eden.mp4"
        },
        {
          title: "The Burning Bush",
          ref: "Exodus 3:2",
          kind: "intro",
          image: "backgrounds/2-burning-bush.webp",
          video: "screenshots/web/2-burning-bush.mp4"
        },
        {
          title: "Three Crosses at Golgotha",
          ref: "Matthew 27:45",
          kind: "intro",
          image: "backgrounds/3-three-crosses.webp",
          video: "screenshots/web/3-three-crosses.mp4"
        },
        {
          title: "The Stone Rolled Away",
          ref: "Luke 24:2, 6",
          kind: "intro",
          image: "backgrounds/4-stone-rolled-away.webp",
          video: "screenshots/web/4-stone-rolled-away.mp4"
        },
        {
          title: "River of the Water of Life",
          ref: "Revelation 22:1",
          kind: "loop",
          image: "backgrounds/5-river-of-life.webp",
          video: "screenshots/web/5-river-of-life.mp4"
        }
      ]
    },
    {
      id: "medieval-exploration",
      repo: "omarchy-medieval-exploration-theme",
      name: "Medieval Exploration",
      setName: "Medieval Exploration",
      category: "heritage",
      categoryLabel: "Historical & Heritage",
      cats: ["heritage", "intros", "loops"],
      contrast: "14.5:1 AAA",
      borderNote: "Adriatic verdigris to astrolabe brass gold",
      borderGradient: ["#5ec7b8", "#e8bc62"],
      tagline: "Four chapters of medieval exploration in 4K oil paintings and maritime mineral pigments.",
      summary:
        "Norse longships drifting past twilight icebergs, a midnight Venetian spice wharf, Skellig's six hundred sea steps, and Al-Idrisi's portolan map chamber — anchored in maritime basalt and Adriatic verdigris.",
      topics: ["4K", "Oil Painting", "Nautical", "Medieval", "3 Loops"],
      stats: { scenes: 4, intros: 1, loops: 3 },
      socialCard: "../assets/themes/medieval-exploration-social.webp",
      heroScene: "../assets/themes/medieval-exploration-scene.webp",
      gallery: "https://crueber.github.io/omarchy-medieval-exploration-theme/",
      github: "https://github.com/crueber/omarchy-medieval-exploration-theme",
      rawBase: "https://raw.githubusercontent.com/crueber/omarchy-medieval-exploration-theme/main/",
      palette: {
        background: "#111519",
        dark_background: "#0d1014",
        lighter_background: "#1c2229",
        selection: "#23373b",
        foreground: "#ede4d3",
        muted: "#7d878c",
        accent: "#5ec7b8",
        red: "#df6b62",
        orange: "#e69455",
        yellow: "#e8bc62",
        green: "#72c98e",
        cyan: "#5ec7b8",
        blue: "#74a8d9",
        magenta: "#c689b8",
        hyprland_active_border: "rgba(5ec7b8ff) rgba(e8bc62ff) 45deg",
        hyprland_inactive_border: "rgba(3d4952cc)"
      },
      scenes: [
        {
          title: "Vinland Drift — Iceberg Passage at Twilight",
          ref: null,
          kind: "loop",
          image: "backgrounds/1-iceberg-passage.webp",
          video: "backgrounds/loops/1-iceberg-passage.mp4"
        },
        {
          title: "Lagoon of Venice — Fondaco Wharf at Midnight",
          ref: null,
          kind: "loop",
          image: "backgrounds/2-fondaco-wharf.webp",
          video: "backgrounds/loops/2-fondaco-wharf.mp4"
        },
        {
          title: "Skellig & Storm — The Six Hundred Sea Steps",
          ref: null,
          kind: "intro",
          image: "backgrounds/3-six-hundred-steps.webp",
          video: "backgrounds/intros/3-six-hundred-steps.mp4"
        },
        {
          title: "Portolan Vellum — Al-Idrisi's Map Chamber",
          ref: null,
          kind: "loop",
          image: "backgrounds/4-al-idrisi-chamber.webp",
          video: "backgrounds/loops/4-al-idrisi-chamber.mp4"
        }
      ]
    },
    {
      id: "christian-contrast",
      repo: "omarchy-christian-contrast-themes",
      name: "Christian Contrast",
      setName: "Christian Contrast Themes",
      category: "biblical",
      categoryLabel: "Biblical & Faith",
      cats: ["biblical", "intros", "loops"],
      contrast: "16.0:1 AAA",
      borderNote: "Horeb flame amber to En Gedi turquoise",
      borderGradient: ["#f2a246", "#62bec2"],
      tagline: "High-contrast 16.0:1 biblical pack — Burning Bush, Rose Window & En Gedi Spring.",
      summary:
        "Our crispest terminal readability (16.0:1 AAA on deep obsidian slate), pairing dramatic desert firelight, Gothic cathedral stained glass at dawn, and a seamlessly looping En Gedi oasis waterfall.",
      topics: ["4K", "16:1 AAA", "Stained Glass", "2 Intros", "1 Loop"],
      stats: { scenes: 3, intros: 2, loops: 1 },
      socialCard: "../assets/themes/christian-contrast-social.webp",
      heroScene: "../assets/themes/christian-contrast-scene.webp",
      gallery: "https://crueber.github.io/omarchy-christian-contrast-themes/",
      github: "https://github.com/crueber/omarchy-christian-contrast-themes",
      rawBase: "https://raw.githubusercontent.com/crueber/omarchy-christian-contrast-themes/main/",
      palette: {
        background: "#101117",
        dark_background: "#0b0c11",
        lighter_background: "#1e202b",
        selection: "#263b4d",
        foreground: "#f1ece4",
        muted: "#8d8f9e",
        accent: "#f2a246",
        red: "#e66a73",
        orange: "#f29a49",
        yellow: "#f0c45e",
        green: "#6bc092",
        cyan: "#62bec2",
        blue: "#76a7ea",
        magenta: "#c292da",
        hyprland_active_border: "rgba(f2a246ff) rgba(62bec2ff) 45deg",
        hyprland_inactive_border: "rgba(44485acc)"
      },
      scenes: [
        {
          title: "The Burning Bush",
          ref: "Exodus 3:2",
          kind: "intro",
          image: "backgrounds/1-burning-bush.webp",
          video: "screenshots/web/1-burning-bush.mp4"
        },
        {
          title: "Rose Window at Dawn",
          ref: "John 1:5",
          kind: "intro",
          image: "backgrounds/2-rose-window-at-dawn.webp",
          video: "screenshots/web/2-rose-window-at-dawn.mp4"
        },
        {
          title: "En Gedi Spring",
          ref: "John 4:14",
          kind: "loop",
          image: "backgrounds/3-en-gedi-spring.webp",
          video: "screenshots/web/3-en-gedi-spring.mp4"
        }
      ]
    },
    {
      id: "cozy-christian",
      repo: "omarchy-cozy-christian-themes",
      name: "Cozy Christian",
      setName: "Cozy Christian Themes",
      category: "biblical",
      categoryLabel: "Biblical & Faith",
      cats: ["biblical", "loops"],
      contrast: "14.7:1 AAA",
      borderNote: "Star-of-Bethlehem gold to evening sky blue",
      borderGradient: ["#efc263", "#84add9"],
      tagline: "Three mathematically seamless 4K ambient loops crafted for calm, all-day coding.",
      summary:
        "Sunlight motes drifting across a cloister lectern, a desert caravan beneath the Bethlehem star, and gentle ripples beside still waters — every scene engineered as a seamless loop over warm parchment ink.",
      topics: ["4K", "Cozy", "3 Seamless Loops", "Warm", "Biblical"],
      stats: { scenes: 3, intros: 0, loops: 3 },
      socialCard: "../assets/themes/cozy-christian-social.webp",
      heroScene: "../assets/themes/cozy-christian-scene.webp",
      gallery: "https://crueber.github.io/omarchy-cozy-christian-themes/",
      github: "https://github.com/crueber/omarchy-cozy-christian-themes",
      rawBase: "https://raw.githubusercontent.com/crueber/omarchy-cozy-christian-themes/main/",
      palette: {
        background: "#181512",
        dark_background: "#120f0d",
        lighter_background: "#28231e",
        selection: "#2a384c",
        foreground: "#f0e6d2",
        muted: "#94897a",
        accent: "#efc263",
        red: "#df7967",
        orange: "#e69c5b",
        yellow: "#efc96e",
        green: "#8fbd76",
        cyan: "#78bab2",
        blue: "#84add9",
        magenta: "#c696b4",
        hyprland_active_border: "rgba(efc263ff) rgba(84add9ff) 45deg",
        hyprland_inactive_border: "rgba(574e44cc)"
      },
      scenes: [
        {
          title: "Cloister Sunbeam",
          ref: "Psalm 119:105",
          kind: "loop",
          image: "backgrounds/1-cloister-sunbeam.webp",
          video: "screenshots/web/1-cloister-sunbeam.mp4"
        },
        {
          title: "Caravan from the East",
          ref: "Matthew 2:2",
          kind: "loop",
          image: "backgrounds/2-caravan-from-the-east.webp",
          video: "screenshots/web/2-caravan-from-the-east.mp4"
        },
        {
          title: "Beside Still Waters",
          ref: "Psalm 23:2",
          kind: "loop",
          image: "backgrounds/3-beside-still-waters.webp",
          video: "screenshots/web/3-beside-still-waters.mp4"
        }
      ]
    }
  ]
};
