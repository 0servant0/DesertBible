(() => {
  "use strict";

  function initializeFoundation() {
    const navigator = document.getElementById("dbNavigator");
    const layout = document.querySelector("main > .layout");
    const header = document.querySelector("body > header");

    if (!navigator || !layout || !header ||
        !window.DesertBibleNavigator) {
      console.error("DesertBible: Navigator initialization failed.");
      return;
    }

    if (document.getElementById("dbFoundationStyles")) return;

    const style = document.createElement("style");
    style.id = "dbFoundationStyles";

    style.textContent = `
      :root {
        --bg: #10110f;
        --panel: #191a17;
        --panel2: #22231f;
        --text: #f1efe7;
        --muted: #b6b4a9;
        --gold: #c9aa70;
        --line: #34352e;
      }

      html {
        scroll-padding-top: 100px;
      }

      body {
        min-height: 100vh;
      }

      body > header {
        position: sticky;
        top: 0;
        z-index: 100;
        padding: 16px 4%;
        background: var(--bg);
        border-bottom: 1px solid var(--line);
        flex-wrap: wrap;
      }

      .db-brand {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        border: none;
        background: transparent;
        padding: 0;
        gap: 2px;
      }

      .db-brand-name {
        font-family: Georgia, serif;
        font-size: 25px;
        letter-spacing: 1.5px;
        color: var(--gold);
      }

      .db-brand-subtitle {
        color: var(--muted);
        font-size: 10px;
        letter-spacing: 2px;
      }

      .db-main-navigation {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
      }

      .db-main-navigation button {
        background: transparent;
        border-color: transparent;
        min-height: 44px;
        padding: 9px 14px;
      }

      .db-main-navigation button:hover,
      .db-main-navigation button[aria-current="page"] {
        background: var(--panel2);
        border-color: var(--line);
        color: var(--gold);
      }

      body > .hero {
        display: none;
      }

      main {
        width: 100%;
        max-width: 1600px;
        padding: 28px 4% 70px;
      }

      main:has(> #dbNavigator:not([hidden])) > .layout {
        display: none;
      }

      #dbNavigator {
        max-width: 1100px;
        margin: 0 auto;
      }

      #dbNavigator[hidden] {
        display: none !important;
      }

      #dbNavigator textarea {
        font: inherit;
        line-height: 1.7;
        color: inherit;
      }

      #dbNavigator textarea::placeholder {
        color: var(--muted);
      }

      button, select, input, textarea, a {
        -webkit-tap-highlight-color: transparent;
      }

      button:focus-visible,
      select:focus-visible,
      input:focus-visible,
      textarea:focus-visible,
      a:focus-visible,
      [tabindex]:focus-visible {
        outline: 2px solid var(--gold) !important;
        outline-offset: 4px;
      }

      a {
        color: var(--gold);
        text-underline-offset: 4px;
        overflow-wrap: anywhere;
      }

      select {
        background: var(--panel2);
        color: var(--text);
        border: 1px solid var(--line);
        border-radius: 8px;
        padding: 10px 12px;
        font: inherit;
        max-width: 100%;
        min-height: 44px;
      }

      .panel {
        border-radius: 16px;
      }

      .category {
        transition: border-color .18s ease,
                    background-color .18s ease;
      }

      .category:hover {
        background: var(--panel2);
      }

      #bibleVerses .verse {
        cursor: pointer;
        border: 1px solid transparent;
        border-radius: 8px;
        background: transparent;
        padding: 12px 16px;
        margin: 4px 0;
      }

      #bibleVerses .verse:hover {
        border-color: var(--line);
        background: var(--panel2);
      }

      #bibleVerses .verse p {
        display: inline;
        margin: 0;
        font-family: Georgia, serif;
        font-size: 19px;
        line-height: 1.95;
      }

      #bibleVerses .verse-num {
        display: inline-block;
        margin-right: 12px;
        font-size: 12px;
        vertical-align: super;
      }

      #researchDetails {
        margin-top: 24px;
        overflow-wrap: anywhere;
      }

      .db-source-list {
        display: grid;
        gap: 12px;
      }

      .db-source-record {
        padding: 18px;
        background: var(--panel2);
        border: 1px solid var(--line);
        border-radius: 12px;
      }

      .db-source-record p {
        margin: 8px 0;
      }

      body > footer {
        text-align: center;
        line-height: 1.8;
      }

      @media (max-width: 720px) {
        body > header {
          position: static;
          padding: 14px 5%;
        }

        .db-brand-name {
          font-size: 22px;
        }

        .db-main-navigation {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .db-main-navigation button {
          background: var(--panel);
          border-color: var(--line);
          font-size: 13px;
        }

        main {
          padding: 18px 4% 45px;
        }

        #bibleVerses .verse {
          padding: 10px 8px;
        }

        #bibleVerses .verse p {
          font-size: 18px;
          line-height: 1.9;
        }

        .panel {
          padding: 16px;
        }

        input, textarea, select {
          font-size: 16px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          scroll-behavior: auto !important;
          transition: none !important;
          animation: none !important;
        }
      }
    `;

    document.head.appendChild(style);

    document.title =
      "DesertBible | Scripture, History & Evidence";

    function create(tag, text, parent, className) {
      const element = document.createElement(tag);

      if (text !== null) element.textContent = text;
      if (className) element.className = className;
      if (parent) parent.appendChild(element);

      return element;
    }

    header.replaceChildren();
    const skip = create("a", "Skip to main content", header, "db-skip-link");
    const main = document.querySelector("main");
    if (main) {
      main.id = "db-main-content";
      main.tabIndex = -1;
      skip.href = "#db-main-content";
    }

    const brand = create(
      "button", null, header, "db-brand"
    );

    brand.type = "button";
    brand.setAttribute("aria-label", "DesertBible home");

    create(
      "span", "DESERTBIBLE", brand, "db-brand-name"
    );

    create(
      "span", "SCRIPTURE · HISTORY · EVIDENCE",
      brand, "db-brand-subtitle"
    );

    const menu = create(
      "div", null, header, "db-main-navigation"
    );

    menu.setAttribute("role", "navigation");
    menu.setAttribute("aria-label", "Main navigation");

    const navigationButtons = new Map();

    function updateNavigation(active) {
      navigationButtons.forEach((button, key) => {
        if (key === active) {
          button.setAttribute("aria-current", "page");
        } else {
          button.removeAttribute("aria-current");
        }
      });
    }

    function openNavigator(tab, active, landing = false) {
      const api = window.DesertBibleNavigator;
      if (landing && typeof api.openLanding === "function") api.openLanding(tab);
      else api.open(tab);
      updateNavigation(active);
    }

    function openView(view) {
      navigator.hidden = true;
      showView(view);
      updateNavigation(view);

      const target = document.getElementById(view);

      if (target) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }

    function addNavigation(label, key, action) {
      const button = create("button", label, menu);
      button.type = "button";
      button.dataset.destination = key;
      button.addEventListener("click", action);
      navigationButtons.set(key, button);
    }

    brand.addEventListener("click", () => {
      openNavigator("Discover", "discover");
    });

    addNavigation("Discover", "discover", () => {
      openNavigator("Discover", "discover");
    });

    addNavigation("Read Scripture", "scripture", () => {
      openView("scripture");
    });

    addNavigation("Research Library", "categories", () => {
      openNavigator("Research", "categories", true);
    });

    addNavigation("My Studies", "studies", () => {
      openNavigator("Notebook", "studies", true);
    });

    addNavigation("Sources", "sources", () => {
      openView("sources");
    });

    addNavigation("Settings", "settings", () => {
      openNavigator("Settings", "settings");
    });

    const sidebar = layout.querySelector("nav");

    if (sidebar) {
      const overviewButton = sidebar.querySelector(
        '[data-view="overview"]'
      );

      if (overviewButton) {
        overviewButton.textContent = "Discover";

        overviewButton.addEventListener("click", () => {
          openNavigator("Discover", "discover");
        });
      }

      const sidebarTitles =
        sidebar.querySelectorAll(".nav-title");

      if (sidebarTitles[0]) {
        sidebarTitles[0].textContent = "RESEARCH WORKSPACE";
      }

      if (sidebarTitles[1]) {
        sidebarTitles[1].textContent = "CURRENT PASSAGE";
      }

      const sidebarParagraphs = sidebar.querySelectorAll("p");

      const passageLabel = sidebarParagraphs[0];

      if (sidebarParagraphs[1]) {
        sidebarParagraphs[1].textContent =
          "Select a book, chapter or verse to investigate.";
      }

      const chapterHeading =
        document.getElementById("chapterHeading");

      function updatePassage() {
        if (passageLabel && chapterHeading) {
          passageLabel.textContent =
            chapterHeading.textContent;
        }
      }

      if (chapterHeading) {
        new MutationObserver(updatePassage).observe(
          chapterHeading,
          {
            childList: true,
            characterData: true,
            subtree: true
          }
        );
      }

      updatePassage();
    }

    const overview = document.getElementById("overview");

    if (overview) {
      overview.replaceChildren();

      const panel = create("div", null, overview, "panel");

      create("div", "DESERTBIBLE", panel, "eyebrow");

      create(
        "h2",
        "Discover the world behind the Word.",
        panel
      );

      create(
        "p",
        "Read Scripture, investigate historical evidence, explore original languages and organize your personal research.",
        panel
      );

      const discover = create(
        "button", "Open Research Navigator", panel
      );

      discover.type = "button";

      discover.addEventListener("click", () => {
        openNavigator("Discover", "discover");
      });
    }

    const categories = document.getElementById("categories");

    if (categories) {
      const heading = categories.querySelector("h2");
      const description = categories.querySelector("p");

      if (heading) heading.textContent = "Specialized research workspaces";

      if (description) {
        description.textContent =
          "Explore specialized research workspaces covering Scripture, languages, history, archaeology, geography, manuscripts and interpretation.";
      }
      const back = create("button", "← Back to Research Library", categories.firstElementChild);
      back.type = "button";
      back.addEventListener("click", () => openNavigator("Research", "categories"));
      const categoryGrid = document.getElementById("categoryGrid");
      if (categoryGrid) categoryGrid.before(back);
    }

    const sources = document.getElementById("sources");

    if (sources) {
      sources.replaceChildren();

      const panel = create("div", null, sources, "panel");

      create(
        "div", "RESEARCH INTEGRITY", panel, "eyebrow"
      );

      create("h2", "Sources & Evidence", panel);

      create(
        "p",
        "Investigate the original sources behind biblical research. These institutions and collections provide resources for independent verification.",
        panel
      );

      const resources = [
        {
          name: "World English Bible",
          type: "Scripture",
          description:
            "Bible text and translation information.",
          url: "https://worldenglish.bible/"
        },
        {
          name: "Open Scriptures Hebrew Bible",
          type: "Original languages",
          description:
            "Hebrew biblical text and morphological data.",
          url: "https://github.com/openscriptures/morphhb"
        },
        {
          name: "MorphGNT",
          type: "Original languages",
          description:
            "Morphologically annotated Greek New Testament data.",
          url: "https://github.com/morphgnt"
        },
        {
          name: "ORACC",
          type: "Ancient documents",
          description:
            "Scholarly editions of ancient cuneiform texts.",
          url: "https://oracc.museum.upenn.edu/"
        },
        {
          name: "British Museum",
          type: "Archaeology",
          description:
            "Museum collection records and artifact documentation.",
          url: "https://www.britishmuseum.org/collection"
        },
        {
          name: "Leon Levy Dead Sea Scrolls Digital Library",
          type: "Manuscripts",
          description:
            "Digital images and information concerning the Dead Sea Scrolls.",
          url: "https://www.deadseascrolls.org.il/"
        },
        {
          name: "Codex Sinaiticus Project",
          type: "Manuscripts",
          description:
            "Digital manuscript images and transcription.",
          url: "https://codexsinaiticus.org/"
        },
        {
          name: "STEP Bible",
          type: "Biblical languages",
          description:
            "Scripture study and original-language research resources.",
          url: "https://www.stepbible.org/"
        }
      ];

      const list = create(
        "div", null, panel, "db-source-list"
      );

      resources.forEach(resource => {
        const record = create(
          "article", null, list, "db-source-record"
        );

        create("span", resource.type, record, "pill");
        create("h3", resource.name, record);
        create("p", resource.description, record);

        const link = create(
          "a", "Open source collection ↗", record
        );

        link.href = resource.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      });

      create("h2", "Evidence standards", panel);

      const standards = [
        "Identify the original source and its provenance.",
        "Distinguish primary evidence from scholarly interpretation.",
        "Explain what the evidence supports and what it cannot establish.",
        "Document disputed dates and alternative interpretations.",
        "Do not treat a general historical parallel as direct proof.",
        "Use passage-specific citations when making historical claims."
      ];

      const standardList = create("ul", null, panel);

      standards.forEach(standard => {
        create("li", standard, standardList);
      });

      create(
        "p",
        "This directory provides starting points for verification. It is not a certification that every existing research claim has been independently reviewed.",
        panel
      );
    }

    const footer = document.querySelector("body > footer");

    if (footer) {
      footer.replaceChildren();

      create(
        "strong",
        "DESERTBIBLE · SCRIPTURE RESEARCH",
        footer
      );

      create(
        "div",
        "Read deeply. Investigate freely. Follow the evidence.",
        footer
      );

      create(
        "div",
        "Research coverage varies by passage. Historical evidence, interpretation and theological conclusions are distinguished.",
        footer
      );
    }

    function synchronizeNavigation() {
      if (!navigator.hidden) {
        const activeTab = navigator.querySelector(
          'button[aria-pressed="true"]'
        )?.textContent.trim();

        if (activeTab === "Settings") {
          updateNavigation("settings");
        } else if (activeTab === "Research") {
          updateNavigation("categories");
        } else if (
          ["Notebook", "Library", "Learning", "History"]
            .includes(activeTab)
        ) {
          updateNavigation("studies");
        } else {
          updateNavigation("discover");
        }
      } else {
        const activeView = layout.querySelector(
          ".view:not(.hidden)"
        );

        if (activeView) {
          updateNavigation(activeView.id);
        }
      }
    }

    const observer = new MutationObserver(
      synchronizeNavigation
    );

    observer.observe(navigator, {
      attributes: true,
      attributeFilter: ["hidden", "aria-pressed"],
      childList: true,
      subtree: true
    });

    layout.querySelectorAll(".view").forEach(view => {
      observer.observe(view, {
        attributes: true,
        attributeFilter: ["class"]
      });
    });

    synchronizeNavigation();
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initializeFoundation,
      { once: true }
    );
  } else {
    initializeFoundation();
  }
})();
