(() => {
  "use strict";

  function initializeLiteraryLens() {

    const reader = document.getElementById("bibleVerses");
    const bookSelect = document.getElementById("bibleBook");

    if (!reader || !bookSelect) return;

    if (document.getElementById("dbLiteraryLensStyle")) return;

    const storageKey = "DesertBible.LiteraryLens.v1";

    let enabled = true;

    try {
      enabled = localStorage.getItem(storageKey) !== "off";
    } catch {}

    // LITERARY STYLES

    const styles = {

      narrative: [
        "◈", "Narrative", "Events · Characters · Setting",
        "Follow the sequence of events, the decisions of the characters and how the account develops.",
        "#93b6d2"
      ],

      torah: [
        "◇", "Torah", "Narrative · Covenant · Instruction",
        "This collection brings together accounts, covenant relationships, laws and instructions. Individual passages use different literary forms.",
        "#c9aa70"
      ],

      poetry: [
        "✧", "Hebrew poetry", "Imagery · Parallelism",
        "Notice how successive lines develop, repeat or contrast ideas. Imagery communicates meaning beyond a simple description.",
        "#d7b778"
      ],

      metaphor: [
        "✧", "Poetic metaphor", "Imagery · Comparison",
        "A familiar image communicates a deeper idea. Consider what the comparison reveals without treating every detail as a literal description.",
        "#d7b778"
      ],

      wisdom: [
        "✦", "Wisdom literature", "Reflection · Instruction",
        "Consider the principles, observations and questions being explored. Wisdom sayings are not necessarily unconditional promises.",
        "#bfcc91"
      ],

      prophecy: [
        "◇", "Prophetic literature", "Warning · Hope · Oracle",
        "Consider the original audience, historical circumstances and the message being communicated. Prophecy includes more than predictions.",
        "#bba3d8"
      ],

      parable: [
        "◈", "Parable", "Story · Comparison",
        "A teaching story uses familiar situations to communicate a deeper point. Examine its audience, context and central message.",
        "#91c7a7"
      ],

      law: [
        "§", "Biblical law", "Covenant · Commandment",
        "Consider the original covenant setting, the purpose of the instruction and the people to whom it was addressed.",
        "#cbb59a"
      ],

      epistle: [
        "✉", "Epistle", "Letter · Argument · Instruction",
        "Read the passage as part of a letter. Pay attention to its recipients, purpose and the development of its argument.",
        "#93acd6"
      ],

      apocalypse: [
        "✶", "Apocalyptic literature", "Visions · Symbolism",
        "Look for symbolic imagery, references to earlier Scripture and the message communicated through the visions.",
        "#d3a28c"
      ],

      gospel: [
        "◈", "Gospel literature", "Narrative · Teaching",
        "The Gospels combine accounts of Jesus with teachings, conversations and other literary forms. Read each passage within the wider account.",
        "#91c7a7"
      ],

      genealogy: [
        "⌘", "Genealogy", "Ancestry · Generations",
        "Notice the relationships between generations and how ancestry contributes to the identity and purpose of the account.",
        "#c9aa70"
      ],

      discourse: [
        "◇", "Teaching discourse", "Instruction · Argument",
        "Follow the progression of the teaching. Consider how examples, commands and explanations contribute to its central message.",
        "#93b6d2"
      ],

      prayer: [
        "✧", "Prayer and praise", "Worship · Petition",
        "Notice how the speaker addresses God through gratitude, requests, confession or praise.",
        "#b9c993"
      ],

      lament: [
        "☾", "Lament poetry", "Grief · Appeal · Hope",
        "Observe how suffering and grief are expressed, and whether the passage moves toward trust, petition or hope.",
        "#adb3ce"
      ],

      acrostic: [
        "✦", "Acrostic poetry", "Structure · Hebrew alphabet",
        "The original Hebrew composition follows an alphabetical pattern that organizes its poetic sections.",
        "#d7b778"
      ],

      prologue: [
        "◈", "Theological prologue", "Introduction · Themes",
        "The opening introduces themes and ideas that develop throughout the book. Look for connections with the later narrative.",
        "#91c7a7"
      ],

      mixed: [
        "◇", "Mixed literary forms", "Context · Structure",
        "This book contains several forms of writing. Examine the immediate passage before deciding how its language should be understood.",
        "#c9aa70"
      ]

    };

    // BOOK-LEVEL LITERARY CONTEXT

    const groups = {

      narrative:
        "Joshua|Judges|Ruth|1 Samuel|2 Samuel|1 Kings|2 Kings|1 Chronicles|2 Chronicles|Ezra|Nehemiah|Esther|Acts",

      torah:
        "Genesis|Exodus|Leviticus|Numbers|Deuteronomy",

      poetry:
        "Psalms|Song of Solomon",

      wisdom:
        "Job|Proverbs|Ecclesiastes",

      prophecy:
        "Isaiah|Jeremiah|Ezekiel|Hosea|Joel|Amos|Obadiah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi",

      gospel:
        "Matthew|Mark|Luke|John",

      epistle:
        "Romans|1 Corinthians|2 Corinthians|Galatians|Ephesians|Philippians|Colossians|1 Thessalonians|2 Thessalonians|1 Timothy|2 Timothy|Titus|Philemon|Hebrews|James|1 Peter|2 Peter|1 John|2 John|3 John|Jude",

      apocalypse:
        "Revelation",

      lament:
        "Lamentations",

      mixed:
        "Daniel|Jonah"

    };

    const bookStyles = {};

    Object.entries(groups).forEach(([style, books]) => {

      books.split("|").forEach(book => {
        bookStyles[book] = style;
      });

    });

    // CURATED PASSAGE-LEVEL CLASSIFICATIONS
    // Book, chapter, first verse, last verse, style

    const passages = [

      ["Genesis", 5, 1, 32, "genealogy"],
      ["Genesis", 10, 1, 32, "genealogy"],

      ["Exodus", 15, 1, 18, "poetry"],
      ["Exodus", 20, 1, 17, "law"],

      ["Numbers", 6, 24, 26, "prayer"],

      ["Judges", 5, 2, 31, "poetry"],

      ["1 Samuel", 2, 1, 10, "prayer"],

      ["Job", 1, 1, 22, "narrative"],
      ["Job", 3, 3, 26, "lament"],

      ["Psalms", 23, 1, 6, "metaphor"],
      ["Psalms", 51, 1, 19, "prayer"],
      ["Psalms", 119, 1, 176, "acrostic"],

      ["Proverbs", 10, 1, 32, "wisdom"],

      ["Isaiah", 5, 1, 7, "poetry"],
      ["Isaiah", 6, 1, 13, "prophecy"],

      ["Ezekiel", 17, 1, 10, "parable"],

      ["Daniel", 6, 1, 28, "narrative"],
      ["Daniel", 7, 1, 28, "apocalypse"],

      ["Jonah", 2, 2, 9, "prayer"],

      ["Matthew", 1, 1, 17, "genealogy"],
      ["Matthew", 5, 3, 48, "discourse"],
      ["Matthew", 6, 1, 34, "discourse"],
      ["Matthew", 7, 1, 27, "discourse"],

      ["Matthew", 13, 3, 9, "parable"],
      ["Matthew", 13, 18, 23, "discourse"],
      ["Matthew", 13, 24, 30, "parable"],
      ["Matthew", 13, 31, 33, "parable"],
      ["Matthew", 13, 44, 50, "parable"],

      ["Mark", 4, 3, 9, "parable"],

      ["Luke", 1, 46, 55, "prayer"],
      ["Luke", 3, 23, 38, "genealogy"],
      ["Luke", 10, 30, 37, "parable"],
      ["Luke", 15, 3, 32, "parable"],

      ["John", 1, 1, 18, "prologue"],
      ["John", 10, 1, 18, "metaphor"],
      ["John", 15, 1, 8, "metaphor"],
      ["John", 17, 1, 26, "prayer"],

      ["1 Corinthians", 13, 1, 13, "discourse"],

      ["Revelation", 4, 1, 11, "apocalypse"],
      ["Revelation", 21, 1, 27, "apocalypse"]

    ];

    // VISUAL DESIGN

    const css = document.createElement("style");

    css.id = "dbLiteraryLensStyle";

    css.textContent = `
      .db-literary-lens {
        --lens-color: #c9aa70;
        margin: 12px 0;
        border-left: 2px solid var(--lens-color);
        background: var(--panel, #191a17);
        border-radius: 0 10px 10px 0;
        font-family: system-ui, sans-serif;
        overflow-wrap: anywhere;
      }

      .db-literary-lens summary {
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        padding: 10px 14px;
        min-height: 44px;
        list-style: none;
      }

      .db-literary-lens summary::-webkit-details-marker {
        display: none;
      }

      .db-lens-symbol {
        color: var(--lens-color);
        font-size: 20px;
        flex-shrink: 0;
      }

      .db-lens-title {
        color: var(--lens-color);
        font-size: 14px;
        font-weight: 600;
        line-height: 1.4;
      }

      .db-lens-subtitle {
        display: block;
        color: var(--muted, #aaa99e);
        font-weight: 400;
        font-size: 11px;
        margin-top: 2px;
      }

      .db-lens-arrow {
        color: var(--lens-color);
        margin-left: auto;
        font-size: 15px;
      }

      .db-literary-lens[open] .db-lens-arrow {
        transform: rotate(180deg);
      }

      .db-lens-explanation {
        padding: 0 15px 15px 15px;
        font-size: 14px;
        line-height: 1.7;
      }

      .db-lens-explanation a {
        display: inline-block;
        color: var(--gold, #c9aa70);
        font-size: 13px;
        margin-top: 8px;
      }

      .db-lens-scope {
        color: var(--muted, #aaa99e);
        font-size: 12px;
        margin-bottom: 6px;
      }

      .db-literary-lens summary:focus-visible {
        outline: 2px solid var(--gold, #c9aa70);
        outline-offset: 2px;
      }

      #bibleVerses.db-lens-off .db-literary-lens {
        display: none !important;
      }

      #dbLiteraryLensToggle {
        min-height: 44px;
        margin: 8px 0;
      }

      @media (prefers-color-scheme: light) {
        .db-lens-title,
        .db-lens-symbol {
          color: var(--gold, #c9aa70);
        }
      }
    `;

    document.head.appendChild(css);

    // BUILD LITERARY INDICATORS

    function createLens(style, scope, reference) {

      const info = styles[style] || styles.mixed;

      const lens = document.createElement("details");

      lens.className = "db-literary-lens";

      lens.style.setProperty("--lens-color", info[4]);

      const summary = document.createElement("summary");

      const icon = document.createElement("span");

      icon.className = "db-lens-symbol";
      icon.textContent = info[0];
      icon.setAttribute("aria-hidden", "true");

      const label = document.createElement("span");

      label.className = "db-lens-title";
      label.textContent = info[1];

      const subtitle = document.createElement("span");

      subtitle.className = "db-lens-subtitle";
      subtitle.textContent = info[2];

      label.appendChild(subtitle);

      const arrow = document.createElement("span");

      arrow.className = "db-lens-arrow";
      arrow.textContent = "⌄";
      arrow.setAttribute("aria-hidden", "true");

      summary.append(icon, label, arrow);

      const explanation = document.createElement("div");

      explanation.className = "db-lens-explanation";

      const caption = document.createElement("div");

      caption.className = "db-lens-scope";

      caption.textContent =
        scope === "passage"
          ? reference + " · Passage classification"
          : "Book-level literary context";

      const description = document.createElement("p");

      description.textContent = info[3];

      const source = document.createElement("a");

      source.href =
        "https://www.americanbible.org/engage/bible-resources/articles/different-kinds-of-literature-in-the-bible/";

      source.target = "_blank";
      source.rel = "noopener noreferrer";
      source.textContent = "Learn about biblical literary styles ↗";

      explanation.append(caption, description, source);

      const literaryCategory = Array.from(
        document.querySelectorAll("#categoryGrid button.category")
      ).find(button => {

        const title =
          button.querySelector("h3")?.textContent ||
          button.textContent;

        return title.trim().toLowerCase() ===
          "literary analysis";

      });

      if (literaryCategory) {

        const explore = document.createElement("button");

        explore.type = "button";
        explore.textContent = "Explore Literary Analysis";

        explore.style.display = "block";
        explore.style.marginTop = "10px";

        explore.addEventListener("click", () => {

          const navigator = document.getElementById("dbNavigator");

          if (navigator) navigator.hidden = true;

          if (typeof showView === "function") {
            showView("categories");
          }

          literaryCategory.classList.remove("hidden");
          literaryCategory.click();

        });

        explanation.appendChild(explore);

      }

      lens.append(summary, explanation);

      return lens;

    }

    function decorateChapter(section) {

      if (section.dataset.lensReady === "true") return;

      const verses = Array.from(
        section.querySelectorAll(".verse[data-verse]")
      );

      if (!verses.length) return;

      const book = verses[0].dataset.book;

      const chapter = Number(verses[0].dataset.chapter);

      const translation =
        typeof dbLoadedBook === "string" &&
        dbLoadedBook.includes(":")
          ? dbLoadedBook.split(":")[0]
          : document.getElementById("bibleTranslation")?.value || "WEB";

      // Septuagint numbering may differ.
      // Use book-level context rather than
      // incorrectly matching verse ranges.

      const matches = translation === "LXX"
        ? []
        : passages.filter(item =>
            item[0] === book &&
            item[1] === chapter
          );

      let previousKey = "";

      verses.forEach(verse => {

        const number = Number(verse.dataset.verse);
        const hit = window.DesertBibleProphecy.lookup({book, chapter, verse:number}, translation)[0];
        if (hit && hit.pair[hit.side][2] === number) {
          const badge = document.createElement("button");
          badge.className = "db-prophecy-marker";
          badge.type = "button";
          badge.textContent = "◇ " + hit.role + " · " + hit.pair[0];
          badge.onclick = () => {
            verse.click();
            const panel = document.querySelector("#dbStudyResearch .db-prophecy");
            if (panel) panel.closest(".db-context").open = true;
            if (panel && !panel.open) panel.querySelector("summary").click();
          };
          verse.before(badge);
        }

        const match = matches.find(item =>
          number >= item[2] &&
          number <= item[3]
        );

        const style = match
          ? match[4]
          : bookStyles[book] || "mixed";

        const key = match
          ? match.join(":")
          : "book:" + style;

        if (key === previousKey) return;

        previousKey = key;

        const reference = match
          ? `${book} ${chapter}:${match[2]}–${match[3]}`
          : book;

        const lens = createLens(
          style,
          match ? "passage" : "book",
          reference
        );

        verse.before(lens);

      });

      section.dataset.lensReady = "true";

    }

    // OPTIONAL READING CONTROL

    const toggle = document.createElement("button");

    toggle.id = "dbLiteraryLensToggle";
    toggle.type = "button";

    function updateToggle() {

      toggle.textContent =
        enabled
          ? "✧ Literary Lens: On"
          : "✧ Literary Lens: Off";

      toggle.setAttribute(
        "aria-pressed",
        String(enabled)
      );

      reader.classList.toggle(
        "db-lens-off",
        !enabled
      );

    }

    toggle.addEventListener("click", () => {

      enabled = !enabled;

      try {

        localStorage.setItem(
          storageKey,
          enabled ? "on" : "off"
        );

      } catch {}

      updateToggle();

    });

    const loadButton =
      document.getElementById("loadBibleChapter");

    if (loadButton) {

      loadButton.after(toggle);

    } else {

      reader.before(toggle);

    }

    updateToggle();

    // AUTOMATICALLY SUPPORT CONTINUOUS READING

    window.dbDecorateChapter = decorateChapter;
    reader.querySelectorAll(".db-book-chapter")
      .forEach(decorateChapter);

    const observer = new MutationObserver(mutations => {

      mutations.forEach(mutation => {

        mutation.addedNodes.forEach(node => {

          if (!(node instanceof HTMLElement)) return;

          if (node.matches(".db-book-chapter")) {

            decorateChapter(node);

          }

        });

      });

    });

    observer.observe(reader, {
      childList: true
    });

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeLiteraryLens,
      { once: true }
    );

  } else {

    initializeLiteraryLens();

  }

})();
