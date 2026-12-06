(() => {
  "use strict";

  function initializeStudy() {
    const scripture = document.getElementById("scripture");
    const verses = document.getElementById("bibleVerses");
    const book = document.getElementById("bibleBook");
    const chapter = document.getElementById("bibleChapter");
    const heading = document.getElementById("chapterHeading");
    const status = document.getElementById("bibleStatus");

    if (!scripture || !verses || !book || !chapter ||
        !heading || !status) return;

    if (document.getElementById("dbStudyWorkspace")) return;

    const storageKey = "DesertBible.Study.v1";

    let settings = {
      fontSize: 20,
      readingMode: false,
      lastPassage: null
    };

    try {
      const saved = JSON.parse(
        localStorage.getItem(storageKey) || "{}"
      );

      if (saved && typeof saved === "object") {
        settings = { ...settings, ...saved };
      }
    } catch (_) {}

    settings.fontSize = Math.max(
      16,
      Math.min(32, Number(settings.fontSize) || 20)
    );

    function save() {
      try {
        localStorage.setItem(
          storageKey,
          JSON.stringify(settings)
        );
      } catch (_) {}
    }

    function make(tag, text, parent, className) {
      const node = document.createElement(tag);

      if (text !== null && text !== undefined) {
        node.textContent = text;
      }

      if (className) node.className = className;
      if (parent) parent.appendChild(node);

      return node;
    }

    function button(parent, label, action) {
      const node = make("button", label, parent);
      node.type = "button";
      node.addEventListener("click", action);
      return node;
    }

    const style = make("style", null, document.head);

    style.textContent = `
      #dbStudyWorkspace {
        display: grid;
        grid-template-columns:
          minmax(0, 1.15fr) minmax(0, 1fr);
        gap: 18px;
        align-items: start;
      }

      #dbStudyWorkspace > * {
        min-width: 0;
      }

      #dbStudyReader {
        min-width: 0;
      }

      #dbStudyReader #bibleVerses .verse p {
        font-size: var(--db-reading-size, 20px);
        line-height: 1.95;
        font-family: Georgia, "Times New Roman", serif;
      }

      #dbStudyReader #bibleVerses .verse {
        padding: 12px 10px;
        margin: 4px 0;
        border-radius: 8px;
      }

      #dbStudyReader .verse[aria-pressed="true"] {
        outline: 1px solid var(--gold);
        outline-offset: -1px;
      }

      #dbStudyResearch {
        position: sticky;
        top: 100px;
        max-height: calc(100dvh - 120px);
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: thin;
        border: 1px solid var(--line);
        border-radius: 16px;
        background: var(--panel);
      }

      #dbStudyResearch #verseResearch {
        border: none;
        margin: 0;
        padding: 18px;
        background: transparent;
      }

      #dbStudyResearch .categories {
        display: grid;
        grid-template-columns:
          repeat(2, minmax(0, 1fr));
        gap: 8px;
      }

      #dbStudyResearch .category {
        min-height: 54px;
        padding: 10px;
        font-size: 13px;
        overflow-wrap: anywhere;
      }

      #dbStudyResearch #researchDetails {
        overflow-wrap: anywhere;
      }

      #dbStudyResearch table {
        display: block;
        max-width: 100%;
        overflow-x: auto;
      }

      #dbStudyResearch img,
      #dbStudyResearch iframe,
      #dbStudyResearch svg {
        max-width: 100%;
      }

      .db-study-toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        margin: 16px 0;
      }

      .db-study-toolbar button {
        min-height: 44px;
        font-size: 13px;
      }

      .db-passage-form {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 12px 0;
      }

      .db-passage-form input {
        min-width: 0;
        flex: 1 1 180px;
        font-size: 16px;
      }

      .db-study-research-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 16px;
        border-bottom: 1px solid var(--line);
        position: sticky;
        top: 0;
        z-index: 2;
        background: var(--panel);
      }

      .db-study-research-header button {
        min-height: 44px;
      }

      .db-study-empty {
        padding: 24px;
      }

      .db-study-empty h3 {
        color: var(--gold);
      }

      #dbStudyWorkspace.db-reading-mode {
        grid-template-columns: minmax(0, 1fr);
        max-width: 850px;
        margin: auto;
      }

      #dbStudyWorkspace.db-reading-mode
      #dbStudyResearch {
        display: none;
      }

      #dbStudyWorkspace [hidden] {
        display: none !important;
      }

      @media (max-width: 1100px) {
        #dbStudyWorkspace {
          grid-template-columns: minmax(0, 1fr);
        }

        #dbStudyResearch {
          display: none;
        }

        #dbStudyResearch.db-drawer-open {
          display: block;
          position: fixed;
          inset: auto 0 0 0;
          z-index: 300;
          width: 100%;
          max-height: 82dvh;
          border-radius: 22px 22px 0 0;
          box-shadow: 0 -15px 60px #0008;
          padding-bottom:
            env(safe-area-inset-bottom, 0px);
        }

        #dbStudyResearch #verseResearch {
          padding: 16px;
        }

        #dbStudyReader #bibleVerses .verse p {
          line-height: 1.85;
        }
      }
    `;

    const readerPanel = verses.closest(".panel");
    const controls = book.closest(".panel");

    if (!readerPanel || !controls) return;

    const workspace = make(
      "div", null, scripture
    );

    workspace.id = "dbStudyWorkspace";

    const reader = make("div", null, workspace);
    reader.id = "dbStudyReader";
    reader.appendChild(readerPanel);

    const research = make("aside", null, workspace);
    research.id = "dbStudyResearch";

    research.setAttribute(
      "aria-label", "Selected passage research"
    );

    const researchHeader = make(
      "div", null, research,
      "db-study-research-header"
    );

    make(
      "strong",
      "Passage research",
      researchHeader
    );

    let selectedVerse = null;

function closeResearch() {
  research.classList.remove("db-drawer-open");

  research.hidden = true;

  workspace.classList.add("db-research-closed");

  if (selectedVerse) {
    selectedVerse.focus({
      preventScroll: true
    });
  }
}

    button(
      researchHeader,
      "Close",
      closeResearch
    );

    const empty = make(
      "div", null, research, "db-study-empty"
    );

    make("h3", "Explore the passage", empty);

    make(
      "p",
      "Select any verse to investigate its original wording, translations, historical context, archaeology, ancient documents, cross-references and commentary.",
      empty
    );

    const toolbar = make(
      "div", null, controls, "db-study-toolbar"
    );

    const books = Object.keys(bibleChapterCounts);

    let loading = false;

    const previous = button(
      toolbar, "← Previous chapter",
      () => moveChapter(-1)
    );

    const next = button(
      toolbar, "Next chapter →",
      () => moveChapter(1)
    );

    button(toolbar, "A−", () => {
      settings.fontSize = Math.max(
        16, settings.fontSize - 1
      );
      applySettings();
    });

    button(toolbar, "A+", () => {
      settings.fontSize = Math.min(
        32, settings.fontSize + 1
      );
      applySettings();
    });

    const readingMode = button(
      toolbar,
      "Reading mode",
      () => {
        settings.readingMode =
          !settings.readingMode;

        closeResearch();
        applySettings();
      }
    );

    const resume = button(
      toolbar,
      "Resume reading",
      () => {
        const last = settings.lastPassage;

        if (last) {
          navigate(
            last.book,
            last.chapter,
            last.verse
          );
        }
      }
    );

    const form = make(
      "form", null, controls, "db-passage-form"
    );

    const passageInput = make(
      "input", null, form
    );

    passageInput.type = "search";
    passageInput.placeholder =
      "Go to passage, e.g. John 3:16";

    passageInput.setAttribute(
      "aria-label", "Go to Bible passage"
    );

    const submit = make(
      "button", "Go to passage", form
    );

    submit.type = "submit";

    const message = make(
      "p", "", controls, "small"
    );

    message.setAttribute("role", "status");
    message.setAttribute("aria-live", "polite");

    function applySettings() {
      reader.style.setProperty(
        "--db-reading-size",
        `${settings.fontSize}px`
      );

      workspace.classList.toggle(
        "db-reading-mode",
        Boolean(settings.readingMode)
      );

      readingMode.textContent =
        settings.readingMode
          ? "Exit reading mode"
          : "Reading mode";

      readingMode.setAttribute(
        "aria-pressed",
        String(Boolean(settings.readingMode))
      );

      resume.disabled = !settings.lastPassage;

      save();
    }

    function clearResearch() {
      const existing =
        document.getElementById("verseResearch");

      if (existing) existing.remove();

      selectedVerse = null;
      empty.hidden = false;
      research.classList.remove("db-drawer-open");
    }

    function rememberPassage(verse = null) {
      settings.lastPassage = {
        book: currentBibleReference.book,
        chapter: currentBibleReference.chapter,
        verse
      };

      resume.disabled = false;
      save();
    }

    function updateChapterButtons() {
      const index = books.indexOf(
        currentBibleReference.book
      );

      const number =
        currentBibleReference.chapter;

      previous.disabled = loading ||
        (index === 0 && number === 1);

      next.disabled = loading ||
        (
          index === books.length - 1 &&
          number === bibleChapterCounts[
            currentBibleReference.book
          ]
        );

      submit.disabled = loading;
    }

    async function navigate(
      bookName,
      chapterNumber,
      verseNumber = null
    ) {
      if (loading) return;

      const count = bibleChapterCounts[bookName];

      if (!count ||
          !Number.isInteger(chapterNumber) ||
          chapterNumber < 1 ||
          chapterNumber > count) {
        message.textContent =
          "Enter a valid Bible book and chapter.";
        return;
      }

      loading = true;
      message.textContent = "";
      updateChapterButtons();

      try {
        book.value = bookName;
        populateChapterOptions();

        chapter.value = String(chapterNumber);

        await loadBibleChapter();

        if (!verses.children.length ||
            currentBibleReference.book !== bookName ||
            currentBibleReference.chapter !== chapterNumber) {
          message.textContent =
            "The passage could not be loaded. Please retry.";
          return;
        }

        rememberPassage();

        if (verseNumber !== null) {
          const target = Array.from(
            verses.querySelectorAll(".verse")
          ).find(node => {
            const number = node.querySelector(
              ".verse-num"
            )?.textContent.trim();

            return number ===
              `${chapterNumber}:${verseNumber}`;
          });

          if (target) {
            target.scrollIntoView({
              behavior: "auto",
              block: "center"
            });

            target.click();
          } else {
            message.textContent =
              "That verse was not returned for this chapter.";
          }
        } else {
          readerPanel.scrollIntoView({
            behavior: "auto",
            block: "start"
          });
        }
      } finally {
        loading = false;
        updateChapterButtons();
      }
    }

    function moveChapter(direction) {
      let index = books.indexOf(
        currentBibleReference.book
      );

      let number =
        currentBibleReference.chapter + direction;

      if (number < 1) {
        index--;

        if (index < 0) return;

        number = bibleChapterCounts[
          books[index]
        ];
      }

      if (number >
          bibleChapterCounts[books[index]]) {
        index++;

        if (index >= books.length) return;

        number = 1;
      }

      navigate(books[index], number);
    }

    form.addEventListener("submit", event => {
      event.preventDefault();

      const value = passageInput.value
        .trim()
        .replace(/\s+/g, " ");

      const match = value.match(
        /^(.+?)\s+(\d+)(?::(\d+))?$/
      );

      if (!match) {
        message.textContent =
          "Use a passage such as John 3:16 or Genesis 1.";
        return;
      }

      const name = books.find(
        item => item.toLowerCase() ===
          match[1].toLowerCase()
      );

      if (!name) {
        message.textContent =
          "Use the full name of a Bible book.";
        return;
      }

      navigate(
        name,
        Number(match[2]),
        match[3] ? Number(match[3]) : null
      );
    });

    function renderVerseActions(reference, panel) {
  panel.querySelector(".db-verse-actions")?.remove();

  const passage =
    `${reference.book} ${reference.chapter}:${reference.verse}`;

  const verseText = selectedVerse
    ?.querySelector("p")
    ?.textContent.trim() || "";

  const section = make(
    "section", null, panel, "db-verse-actions"
  );

  const heading = panel.querySelector("h2");

  if (heading) {
    heading.after(section);
  } else {
    panel.prepend(section);
  }

  make("small", "EXPLORE THIS VERSE", section);

  const preview = make(
    "blockquote",
    verseText || passage,
    section
  );

  preview.className = "db-verse-preview";

  make("cite", passage, section);

  const actions = make(
    "div", null, section, "db-verse-action-grid"
  );

  const feedback = make(
    "p", "", section, "db-verse-feedback"
  );

  feedback.setAttribute("role", "status");
  feedback.setAttribute("aria-live", "polite");

  const text = verseText
    ? `${passage}\n${verseText}`
    : passage;

  const url = new URL(window.location.href);

  url.hash = "";

  async function copyText(value) {
    try {
      await navigator.clipboard.writeText(value);
      feedback.textContent = "Copied successfully.";
    } catch (_) {
      feedback.textContent =
        "Clipboard unavailable. Select and copy the verse manually.";
    }
  }

  button(actions, "Copy verse", () => {
    copyText(text);
  });

  button(actions, "Share verse", async () => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: passage,
          text,
          url: url.href
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          await copyText(text);
        }
      }
    } else {
      await copyText(text);
    }
  });

  function investigateVerse(question) {
    const navigatorAPI = window.DesertBibleNavigator;

    if (
      !navigatorAPI ||
      typeof navigatorAPI.investigate !== "function"
    ) {
      feedback.textContent =
        "AI research is currently unavailable.";
      return;
    }

    closeResearch();

    navigatorAPI.open("Discover");
    navigatorAPI.investigate(question);
  }

  button(actions, "Investigate with AI", () => {
    investigateVerse(
      `Conduct a detailed investigation of ${passage}. Explain its literary context, original language, historical background, relevant evidence and scholarly interpretations. Distinguish established facts from disputed conclusions and provide accurate source references.`
    );
  });

  button(actions, "Understand this verse", () => {
    investigateVerse(
      `Explain ${passage} in accessible language for someone unfamiliar with the Bible. Describe its immediate context, central message and theological significance. Distinguish the biblical text from interpretation.`
    );
  });

  button(actions, "Explore historical evidence", () => {
    investigateVerse(
      `Investigate the historical and archaeological context of ${passage}. Identify relevant primary sources, ancient documents and material evidence where available. Explain what the evidence establishes and what it cannot establish.`
    );
  });

  button(actions, "Explore deeper meaning", () => {
    investigateVerse(
      `Examine the literary, theological and original-language significance of ${passage}. Compare relevant Christian scholarly interpretations and related Scripture without imposing unsupported meanings on the passage.`
    );
  });
}

    const originalResearch =
      window.showBibleVerseResearch;

    if (typeof originalResearch === "function") {
      window.showBibleVerseResearch =
        function(reference) {
          let panel =
            document.getElementById("verseResearch");

          if (!panel) {
            panel = make(
              "div", null, research, "panel"
            );

            panel.id = "verseResearch";
          } else if (
            panel.parentElement !== research
          ) {
            research.appendChild(panel);
          }

          // Prevent the legacy function from
          // scrolling the entire reading page.
          panel.scrollIntoView = () => {};

          empty.hidden = true;

          selectedVerse = verses.querySelector(
            '.verse[aria-pressed="true"]'
          );

          if (settings.readingMode) {
            settings.readingMode = false;
            applySettings();
          }

          originalResearch.call(this, reference);

          renderVerseActions(reference, panel);

          research.hidden = false;

workspace.classList.remove("db-research-closed");

          research.classList.add(
            "db-drawer-open"
          );

          research.scrollTop = 0;

          rememberPassage(reference.verse);
        };
    }

    const originalLoad =
      window.loadBibleChapter;

    if (typeof originalLoad === "function") {
      window.loadBibleChapter =
        async function(...args) {
          clearResearch();

          const result = await originalLoad.apply(
            this, args
          );

          if (verses.children.length) {
            rememberPassage();
          }

          updateChapterButtons();

          return result;
        };

      const loadButton =
        document.getElementById("loadBibleChapter");

      if (loadButton) {
        loadButton.removeEventListener(
          "click", originalLoad
        );

        loadButton.addEventListener(
          "click",
          () => navigate(
            book.value,
            Number(chapter.value)
          )
        );
      }
    }

    document.addEventListener(
      "keydown",
      event => {
        if (event.key === "Escape") {
          closeResearch();
        }
      }
    );

    const visibilityObserver =
      new MutationObserver(() => {
        if (scripture.classList.contains("hidden")) {
          closeResearch();
        }
      });

    visibilityObserver.observe(scripture, {
      attributes: true,
      attributeFilter: ["class"]
    });

    applySettings();
    updateChapterButtons();
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initializeStudy,
      { once: true }
    );
  } else {
    initializeStudy();
  }
})();
