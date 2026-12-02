(() => {
  "use strict";

  const init = () => {
    const oldSearch = document.getElementById("search");
    const grid = document.getElementById("categoryGrid");

    if (!oldSearch || !grid) return;
    if (document.getElementById("dbNavigator")) return;

    const storageKey = "DesertBible.Navigator.v2";

    const defaults = {
      notes: [],
      bookmarks: [],
      highlights: [],
      flashcards: [],
      history: [],
      folders: ["General"],
      theme: "dark",
      fontSize: 18,
      speed: 1
    };

    let store = structuredClone(defaults);

    try {
      const saved = JSON.parse(
        localStorage.getItem(storageKey)
      );

      if (saved) store = { ...store, ...saved };
    } catch {}

    let records = [];
    let results = [];
    let lastQuery = "";
    let lastReference = null;
    let activeFolder = "General";
    let currentTab = "Discover";
    let visibleCount = 20;
    let indexing = null;

    const normalize = value =>
      String(value || "")
        .normalize("NFKD")
        .replace(/\p{M}/gu, "")
        .toLowerCase()
        .trim();

    const make = (tag, text, parent) => {
      const element = document.createElement(tag);

      if (text !== null && text !== undefined) {
        element.textContent = text;
      }

      if (parent) parent.appendChild(element);

      return element;
    };

    const button = (parent, text, action) => {
      const element = make("button", text, parent);
      element.type = "button";
      element.addEventListener("click", action);
      return element;
    };

    const input = (parent, placeholder, value = "") => {
      const element = make("input", null, parent);
      element.placeholder = placeholder;
      element.value = value;
      element.setAttribute("aria-label", placeholder);
      return element;
    };

    const select = (parent, values, value, action) => {
      const element = make("select", null, parent);

      values.forEach(item => {
        const option = make("option", item, element);
        option.value = item;
      });

      element.value = value;

      element.addEventListener("change", () => {
        action(element.value);
      });

      return element;
    };

    const row = parent => {
      const element = make("div", null, parent);
      element.className = "dbn-row";
      return element;
    };

    const card = parent => {
      const element = make("article", null, parent);
      element.className = "dbn-card";
      return element;
    };

    const style = make("style", null, document.head);

    style.textContent = `
      #dbNavigator {
        --dbn-bg: #10110f;
        --dbn-panel: #191a17;
        --dbn-text: #f1efe7;
        --dbn-muted: #aaa99e;
        --dbn-line: #454237;
        --dbn-gold: #c9aa70;

        background: var(--dbn-bg);
        color: var(--dbn-text);
        border: 1px solid var(--dbn-line);
        border-radius: 18px;
        padding: clamp(15px, 4vw, 32px);
        margin-bottom: 25px;
        line-height: 1.7;
      }

      #dbNavigator[data-theme="light"] {
        --dbn-bg: #faf7ef;
        --dbn-panel: #ffffff;
        --dbn-text: #26231e;
        --dbn-muted: #514c43;
        --dbn-line: #b8ac94;
        --dbn-gold: #78571e;
      }

      #dbNavigator[data-theme="contrast"] {
        --dbn-bg: #000;
        --dbn-panel: #080808;
        --dbn-text: #fff;
        --dbn-muted: #fff;
        --dbn-line: #fff;
        --dbn-gold: #ffdf00;
      }

      #dbNavigator * {
        box-sizing: border-box;
      }

      #dbNavigator h2,
      #dbNavigator h3,
      #dbNavigator h4 {
        color: var(--dbn-text);
        margin: 8px 0;
      }

      #dbNavigator p,
      #dbNavigator label,
      #dbNavigator small {
        color: var(--dbn-muted);
      }

      #dbNavigator button,
      #dbNavigator input,
      #dbNavigator textarea,
      #dbNavigator select {
        font: inherit;
        color: var(--dbn-text);
        background: var(--dbn-panel);
        border: 1px solid var(--dbn-line);
        border-radius: 10px;
        padding: 11px 15px;
        min-height: 46px;
        max-width: 100%;
      }

      #dbNavigator button:hover,
      #dbNavigator button:focus-visible {
        outline: 2px solid var(--dbn-gold);
      }

      #dbNavigator input,
      #dbNavigator textarea {
        width: 100%;
        min-width: 0;
      }

      #dbNavigator textarea {
        min-height: 140px;
        resize: vertical;
      }

      #dbNavigator a {
        color: var(--dbn-gold);
        overflow-wrap: anywhere;
      }

      #dbNavigator .dbn-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 9px;
        margin: 12px 0;
      }

      #dbNavigator .dbn-card {
        background: var(--dbn-panel);
        border: 1px solid var(--dbn-line);
        border-radius: 14px;
        padding: 18px;
        margin: 14px 0;
        overflow-wrap: anywhere;
      }

      #dbNavigator .dbn-primary {
        background: #c9aa70;
        color: #10110f;
        font-weight: 700;
      }

      #dbNavigator .dbn-label {
        color: var(--dbn-gold);
        font-size: .75em;
        letter-spacing: 2px;
        text-transform: uppercase;
      }

      #dbNavigator .dbn-map {
        display: grid;
        grid-template-columns:
          repeat(auto-fit, minmax(min(100%, 200px), 1fr));
        gap: 12px;
        margin: 18px 0;
      }

      #dbNavigator .dbn-map button {
        min-height: 90px;
      }

      #dbNavigator [hidden] {
        display: none !important;
      }

      @media (max-width: 600px) {
        #dbNavigator {
          padding: 14px;
        }

        #dbNavigator .dbn-row button {
          flex: 1 1 auto;
        }
      }

      @media print {
        body * {
          visibility: hidden;
        }

        #dbNavigator,
        #dbNavigator * {
          visibility: visible;
        }

        #dbNavigator {
          position: absolute;
          inset: 0;
          background: white;
          color: black;
        }

        #dbNavigator button,
        #dbNavigator input,
        #dbNavigator select {
          display: none;
        }

        #dbNavigator p,
        #dbNavigator h2,
        #dbNavigator h3 {
          color: black;
        }
      }
    `;

    const toolbar = oldSearch.closest(".toolbar");
    const root = make("section");

    root.id = "dbNavigator";
    root.hidden = true;
    root.setAttribute(
      "aria-label",
      "DesertBible Research Navigator"
    );

    toolbar.after(root);

    const heading = make("div", null, root);

    const eyebrow = make(
      "div",
      "Scripture Atlas · Research Intelligence",
      heading
    );

    eyebrow.className = "dbn-label";

    make("h2", "Research Navigator", heading);

    make(
      "p",
      "Discover the sources. Investigate the evidence. Build your understanding.",
      heading
    );

    const navigation = row(root);
    const status = make("p", "", root);

    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    const content = make("div", null, root);

    const say = text => {
      status.textContent = text;
    };

    function persist() {
      try {
        localStorage.setItem(
          storageKey,
          JSON.stringify(store)
        );

        return true;
      } catch {
        say(
          "Storage unavailable. Export your studies before leaving."
        );

        return false;
      }
    }

    function applySettings() {
      root.dataset.theme = store.theme;
      root.style.fontSize = `${store.fontSize}px`;
    }

    function download(name, text, type = "text/plain") {
      const url = URL.createObjectURL(
        new Blob([text], { type })
      );

      const link = make("a");

      link.href = url;
      link.download = name;
      link.click();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function speak(text) {
      if (!("speechSynthesis" in window)) {
        say("Read aloud is unavailable in this browser.");
        return;
      }

      speechSynthesis.cancel();

      const utterance =
        new SpeechSynthesisUtterance(text);

      utterance.rate = Number(store.speed);
      speechSynthesis.speak(utterance);
    }

    function voiceSearch(target) {
      const Recognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

      if (!Recognition) {
        say(
          "Voice search is unavailable in this browser."
        );

        return;
      }

      try {
        const recognition = new Recognition();

        recognition.lang = "en-US";
        recognition.interimResults = false;

        recognition.onresult = event => {
          target.value =
            event.results[0][0].transcript;

          search(target.value);
        };

        recognition.onerror = () => {
          say("Voice search could not be completed.");
        };

        recognition.start();
        say("Listening...");
      } catch {
        say("Microphone access is unavailable.");
      }
    }

    function getCategories() {
      return [...grid.querySelectorAll("button.category")]
        .map(element => ({
          title:
            element.querySelector("h3")?.textContent.trim()
            || element.textContent.trim(),

          description:
            element.querySelector("p")?.textContent.trim()
            || "",

          element
        }));
    }

    function openCategory(title) {
      const match = getCategories().find(item =>
        normalize(item.title) === normalize(title)
      );

      if (!match) {
        say("This research category is unavailable.");
        return;
      }

      root.hidden = true;

      if (typeof showView === "function") {
        showView("categories");
      }

      match.element.classList.remove("hidden");
      match.element.click();
    }

    function findReference(query) {
      if (typeof bibleChapterCounts === "undefined") {
        return null;
      }

      const names = Object.keys(bibleChapterCounts)
        .sort((a, b) => b.length - a.length);

      for (const book of names) {
        const escaped = book.replace(
          /[.*+?^${}()|[\]\\]/g,
          "\\$&"
        );

        const pattern = new RegExp(
          `\\b${escaped}\\s+(\\d+)(?::(\\d+))?\\b`,
          "i"
        );

        const match = query.match(pattern);

        if (!match) continue;

        const chapter = Number(match[1]);
        const verse = match[2]
          ? Number(match[2])
          : null;

        if (
          chapter < 1 ||
          chapter > bibleChapterCounts[book] ||
          (verse !== null && verse < 1)
        ) {
          continue;
        }

        return {
          book,
          chapter,
          verse,
          title:
            `${book} ${chapter}` +
            (verse ? `:${verse}` : "")
        };
      }

      return null;
    }

    async function openScripture(reference) {
      if (
        typeof populateChapterOptions !== "function" ||
        typeof loadBibleChapter !== "function"
      ) {
        say("The Scripture reader is unavailable.");
        return;
      }

      const book = document.getElementById("bibleBook");
      const chapter = document.getElementById("bibleChapter");

      book.value = reference.book;
      populateChapterOptions();
      chapter.value = String(reference.chapter);

      root.hidden = true;

      showView("scripture");

      await loadBibleChapter();

      if (reference.verse) {
        const target = [
          ...document.querySelectorAll(
            "#bibleVerses .verse"
          )
        ].find(element =>
          element.querySelector(".verse-num")
            ?.textContent.trim() ===
          `${reference.chapter}:${reference.verse}`
        );

        if (target) {
          target.click();
        } else {
          root.hidden = false;
          say("The requested verse was not returned.");
        }
      }
    }

    // Research source discovery.
    // Only existing source text is retrieved.
    // JavaScript source is never executed by the indexer.

    const sourceFiles = [
      "./Research%20Categories.js",
      "./Research%20Categories%20Part%202.js"
    ];

    const functionCategories = {
      openScriptureTranslations: "Scripture & translations",
      openOriginalLanguages: "Original languages",
      openCrossReferences: "Cross-references",
      openHistoricalContextResearch: "Historical context",
      openPeopleFigures: "People & figures",
      openPlacesGeography: "Places & geography",
      openHistoricalTimeline: "Historical timeline",
      openArchaeology: "Archaeology",
      openAncientDocuments: "Ancient documents",
      openManuscripts: "Manuscripts",
      openScholarlyCommentary: "Scholarly commentary",
      openTheology: "Theology",
      openCultureDailyLife: "Culture & daily life",
      openLiteraryAnalysis: "Literary analysis",
      openProphecyFulfillment: "Prophecy & fulfillment",
      openVisualExploration: "Visual exploration"
    };

    function extractSourceStrings(source) {
      const output = [];

      const pattern =
        /\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`/g;

      let match;

      while ((match = pattern.exec(source))) {
        const raw = match[0];

        if (raw.startsWith("/")) continue;

        let text = raw.slice(1, -1);

        if (raw.startsWith('"')) {
          try {
            text = JSON.parse(raw);
          } catch {}
        }

        text = text
          .replace(/\\n/g, "\n")
          .replace(/\\'/g, "'")
          .replace(/\\"/g, '"')
          .trim();

        if (
          text.includes("${") ||
          text.includes("<div") ||
          text.includes("<style") ||
          text.includes("function(")
        ) {
          continue;
        }

        output.push({
          text,
          offset: match.index
        });
      }

      return output;
    }

     async function buildIndex() {

      const database = window.DesertBibleDatabase;

      if (!database) {
        records = [];
        say("Research database unavailable.");
        return records;
      }

      say("Loading research records...");

      if (window.DesertBibleIndex) {
        await window.DesertBibleIndex.initialize();
      }

      const categories = getCategories();

      records = database.all().map(record => {

        const category = categories.find(item =>
          normalize(item.title) ===
          normalize(record.category)
        );

        return {
          ...record,
          category: category
            ? category.title
            : record.category,
          text: record.description,
          kind: record.evidenceType ||
            "Research record",
          searchText: normalize(record.searchText)
        };

      });

      const stats = database.statistics();

      say(
        `${stats.totalRecords.toLocaleString()} research records · ` +
        `${stats.citedRecords.toLocaleString()} records with citations`
      );

      return records;

    }

    const stopWords = new Set([
      "what", "which", "where", "when", "who",
      "how", "is", "are", "was", "were", "the",
      "a", "an", "of", "to", "for", "in", "on",
      "and", "me", "show", "find", "about",
      "related", "please", "can", "you", "tell",
      "there", "this", "that", "with", "i"
    ]);

    function tokens(text) {
      return [
        ...new Set(
          normalize(text)
            .split(/[^\p{L}\p{N}]+/u)
            .filter(word =>
              word.length > 1 &&
              !stopWords.has(word)
            )
        )
      ];
    }

   function rank(item, query) {

      const words = tokens(query);

      if (!words.length) return 0;

      const title = normalize(item.title);
      const text = normalize(item.searchText);
      const passages = normalize(
        (item.passages || []).join(" ")
      );

      let score = 0;
      let matched = 0;

      for (const word of words) {

        if (
          title.includes(word) ||
          text.includes(word) ||
          passages.includes(word)
        ) matched++;

        if (title.includes(word)) score += 12;
        if (passages.includes(word)) score += 8;
        if (text.includes(word)) score += 3;

      }

      const phrase = normalize(query);

      if (title.includes(phrase)) score += 35;
      if (passages.includes(phrase)) score += 25;
      if (text.includes(phrase)) score += 15;

      return score * (matched / words.length);

    }

    let searchSequence = 0;

    async function search(query) {
      query = String(query || "").trim();

      if (!query) {
        open("Discover");
        return;
      }

      const sequence = ++searchSequence;

      lastQuery = query;
      visibleCount = 20;

      const reference = findReference(query);

      if (reference) lastReference = reference;

      store.history = [
        {
          query,
          date: new Date().toISOString()
        },
        ...store.history.filter(item =>
          item.query !== query
        )
      ].slice(0, 200);

      persist();

      root.hidden = false;
      currentTab = "Discover";

      render();

      await buildIndex();

      if (sequence !== searchSequence) return;

      const contextualQuery =
        !reference &&
        lastReference &&
        /\b(it|this|that|those|there)\b/i.test(query)
          ? `${query} ${lastReference.title}`
          : query;

      results = records
        .map(item => ({
          ...item,
          score: rank(item, contextualQuery)
        }))
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score);

      render();

      say(
        `${results.length.toLocaleString()} matching Research Records. ` +
        "Matches are search results, not verified conclusions."
      );

      root.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    function saveBookmark(item) {
      if (
        !store.bookmarks.some(saved =>
          saved.id === item.id &&
          saved.folder === activeFolder
        )
      ) {
        store.bookmarks.push({
          ...item,
          folder: activeFolder
        });

        persist();
      }

      say(`Saved to ${activeFolder}.`);
    }

    function createNote(title = "", text = "") {
      store.notes.unshift({
        id: crypto.randomUUID(),
        title,
        text,
        folder: activeFolder,
        date: new Date().toISOString()
      });

      persist();
      open("Notebook");
    }

    function saveHighlight(item, text, color) {
      if (!text.trim()) {
        say("Select or enter an excerpt to highlight.");
        return;
      }

      store.highlights.unshift({
        id: crypto.randomUUID(),
        title: item.title,
        category: item.category,
        text,
        color,
        folder: activeFolder
      });

      persist();
      say("Highlight saved.");
    }

    function createFlashcard(question, answer) {
      if (!question.trim() || !answer.trim()) return;

      store.flashcards.push({
        id: crypto.randomUUID(),
        question,
        answer,
        reviewed: 0,
        correct: 0
      });

      persist();
      say("Flashcard saved.");
    }

    function renderResult(item, parent) {
      const panel = card(parent);

      make("small", item.kind || "Research record", panel);
      make("h3", item.title, panel);

      const excerpt = make("p", item.text, panel);

     const details = [
        ["Historical date", item.date],
        ["Provenance", item.provenance],
        ["Significance", item.significance],
        ["Evidence limitations", item.limitations],
        ["Scripture references",
          (item.passages || []).join("; ")]
      ];

      details.forEach(([label, value]) => {

        if (!value) return;

        make("h4", label, panel);
        make("p", String(value), panel);

      });

      make("h4", "Sources & citations", panel);

      if (item.citations?.length) {

        item.citations.forEach(source => {

          const entry = make("p", null, panel);

          const link = make(
            "a", source.title, entry
          );

          link.href = source.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";

        });

      } else {

        make(
          "p",
          "No individual citation assigned to this record.",
          panel
        );

      }

      make(
        "small",
        "Research record — not independently reviewed.",
        panel
      );


      const actions = row(panel);

      button(actions, "Open research", () => {
        openCategory(item.category);
      });

      button(actions, "Bookmark", () => {
        saveBookmark(item);
      });

      button(actions, "Add note", () => {
        createNote(item.title, item.text);
      });

      button(actions, "Read aloud", () => {
        speak(item.text);
      });

      button(actions, "Highlight", () => {
        const selected =
          window.getSelection()?.toString().trim();

        const text =
          selected && excerpt.textContent.includes(selected)
            ? selected
            : item.text;

        const colors = row(panel);

        ["Yellow", "Green", "Blue", "Pink"].forEach(color => {
          button(colors, color, () => {
            saveHighlight(item, text, color);
            colors.remove();
          });
        });
      });

      button(actions, "Create flashcard", () => {
        const editor = card(panel);

        const question = input(
          editor,
          "Write a study question"
        );

        const answer = make("textarea", null, editor);

        answer.value = item.text;
        answer.setAttribute("aria-label", "Flashcard answer");

        button(editor, "Save flashcard", () => {
          createFlashcard(question.value, answer.value);
          editor.remove();
        });
      });
    }

   let conversation = [];

function renderDiscover() {
  const panel = card(content);

  panel.style.padding = "clamp(20px, 5vw, 40px)";

  const title = make(
    "h2",
    "What would you like to investigate?",
    panel
  );

  title.style.textAlign = "center";
  title.style.fontSize = "1.65em";

  const subtitle = make(
    "p",
    "Explore Scripture. Discover evidence. Follow the sources.",
    panel
  );

  subtitle.style.textAlign = "center";

  const composer = make("div", null, panel);

  composer.style.cssText = `
    border: 1px solid #c9aa70;
    border-radius: 22px;
    padding: 15px;
    margin: 24px 0;
  `;

  const query = make("textarea", null, composer);

  query.placeholder =
    "What would you like to investigate?";

  query.setAttribute(
    "aria-label",
    "What would you like to investigate?"
  );

  query.style.cssText = `
    width: 100%;
    min-height: 100px;
    border: none;
    background: transparent;
    resize: vertical;
    outline: none;
  `;

  const actions = row(composer);

  button(actions, "🎙 Voice", () => {
    voiceSearch(query);
  });

  const submit = button(actions, "↑", () => {
    investigate(query.value);
  });

  submit.className = "dbn-primary";

  submit.style.cssText = `
    margin-left: auto;
    border-radius: 50%;
    width: 48px;
    height: 48px;
    font-size: 24px;
    padding: 0;
  `;

  query.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      investigate(query.value);
    }
  });

  const shortcuts = make("div", null, panel);

  shortcuts.className = "dbn-map";

  [
    ["📖 Explore Scripture", "Scripture & translations"],
    ["🏛 Historical evidence", "Historical context"],
    ["א Original languages", "Original languages"],
    ["📜 Ancient documents", "Ancient documents"]
  ].forEach(([label, category]) => {
    button(shortcuts, label, () => {
      openCategory(category);
    });
  });

  button(shortcuts, "◎ Research connections", () => {
    open("Connections");
  });

  button(shortcuts, "▤ My study workspace", () => {
    open("Notebook");
  });

  const footer = make(
    "small",
    "All 66 books · Source-based discovery",
    panel
  );

  footer.style.display = "block";
  footer.style.textAlign = "center";

  const integrity = make(
    "p",
    "Your research guide retrieves existing DesertBible material. It does not generate independent historical or theological conclusions.",
    panel
  );

  integrity.style.fontSize = ".8em";
  integrity.style.textAlign = "center";

  conversation.forEach(message => {
    const entry = card(content);

    make(
      "small",
      message.role === "user"
        ? "YOUR INVESTIGATION"
        : "RESEARCH NAVIGATOR",
      entry
    );
const answerText = make(
      "p",
      message.text,
      entry
    );

    answerText.style.whiteSpace = "pre-wrap";
    answerText.style.lineHeight = "1.8";
    answerText.style.overflowWrap = "anywhere";

    if (message.role === "assistant") {

      if (message.sources?.length) {

        make("h3", "Research sources", entry);

        message.sources.forEach(source => {

          const evidence = make("div", null, entry);

          evidence.style.cssText = `
            border: 1px solid #34352e;
            border-radius: 12px;
            padding: 16px;
            margin: 12px 0;
          `;

          make(
            "h4",
            `[${source.number}] ${source.title}`,
            evidence
          );

          make(
            "small",
            source.category || "Research evidence",
            evidence
          );

          if (source.date) {
            make("p", source.date, evidence);
          }

          if (source.description) {
            make("p", source.description, evidence);
          }

          if (source.limitations) {

            make("h4", "Evidence limitations", evidence);

            make(
              "p",
              source.limitations,
              evidence
            );

          }

          if (source.passages?.length) {

            make("h4", "Scripture references", evidence);

            source.passages.forEach(passage => {

              const reference = findReference(
                String(passage)
              );

              if (reference) {

                button(
                  evidence,
                  String(passage),
                  () => openScripture(reference)
                );

              } else {

                make("p", String(passage), evidence);

              }

            });

          }

          if (source.citations?.length) {

            make("h4", "Supporting sources", evidence);

            source.citations.forEach(citation => {

              try {

                const url = new URL(citation.url);

                if (url.protocol !== "https:") return;

                const line = make("p", null, evidence);

                const link = make(
                  "a",
                  citation.title || url.hostname,
                  line
                );

                link.href = url.href;
                link.target = "_blank";
                link.rel = "noopener noreferrer";

              } catch (_) {}

            });

          } else {

            make(
              "small",
              "No individual citation assigned.",
              evidence
            );

          }

          const category = getCategories().find(item =>
            item.title.toLowerCase() ===
            String(source.category || "").toLowerCase()
          );

          if (category) {

            button(
              evidence,
              "Explore research category",
              () => openCategory(category.title)
            );

          }

        });

        make(
          "small",
          "AI-generated research synthesis. Verify claims against the supporting sources. Retrieved records are not necessarily independently reviewed.",
          entry
        );

        button(
          entry,
          "Read answer aloud",
          () => speak(message.text)
        );

        button(
          entry,
          "Save answer to notebook",
          () => createNote(
            "AI research — " +
              message.text.slice(0, 60),
            message.text + "\n\nSources:\n" +
              message.sources.map(source =>
                `[${source.number}] ${source.title}\n` +
                (source.citations || []).map(citation =>
                  citation.title + ": " + citation.url
                ).join("\n")
              ).join("\n\n")
          )
        );

      }

    }

   
  });

  if (lastQuery) {
    const guide = card(content);

    make("small", "RESEARCH NAVIGATOR", guide);

    const reference =
      findReference(lastQuery) || lastReference;

    if (reference) {
      make(
        "h3",
        `Investigate ${reference.title}`,
        guide
      );

      make(
        "p",
        "Begin with the biblical passage itself, then examine the available research materials and their supporting sources.",
        guide
      );

      button(guide, "Open " + reference.title, () => {
        openScripture(reference);
      });

      button(guide, "Save passage", () => {
        saveBookmark({
          id: reference.title,
          title: reference.title,
          text: reference.title,
          reference,
          kind: "Scripture"
        });
      });
    }

    if (results.length) {
      make(
        "p",
        `I found ${results.length} matching research records in the existing research index. These are keyword matches, not independently verified answers. Examine the complete research records and citations before drawing conclusions.`,
        guide
      );

      const groups = new Map();

      results.forEach(item => {
        if (!groups.has(item.category)) {
          groups.set(item.category, []);
        }

        groups.get(item.category).push(item);
      });

      groups.forEach((items, category) => {
        const destination = card(content);

        make("h3", category, destination);

        make(
          "p",
          `${items.length} matching research records`,
          destination
        );

        button(destination, "Open research category", () => {
          openCategory(category);
        });
      });

      make("h3", "Retrieved research records", content);

      results.slice(0, visibleCount).forEach(item => {
        renderResult(item, content);
      });

      if (results.length > visibleCount) {
        button(content, "Explore more results", () => {
          visibleCount += 20;
          render();
        });
      }

      const followups = card(content);

      make(
        "h3",
        "Where would you like to investigate next?",
        followups
      );

      [...groups.keys()].slice(0, 6).forEach(category => {
        button(followups, category, () => {
          investigate(
            category + " " +
            (lastReference?.title || lastQuery)
          );
        });
      });

    } else {
      make(
        "p",
        "No matching research records are currently displayed. The research index may still be loading, or the requested material may not be indexed. I will not invent an answer to fill that gap.",
        guide
      );
    }

    button(content, "Start new investigation", () => {
      conversation = [];
      lastQuery = "";
      lastReference = null;
      results = [];
      searchSequence++;
      render();
    });
  }
}

let prototypeToken = "";
let aiRequestSequence = 0;

async function investigate(value) {

  const question = String(value || "").trim();

  if (!question) return;

  if (question.length > 1500) {
    say("Please keep your question under 1,500 characters.");
    return;
  }

  if (!prototypeToken) {

    prototypeToken = prompt(
      "Enter your DesertBible prototype access password:"
    ) || "";

    if (!prototypeToken) return;

  }

  const requestId = ++aiRequestSequence;

  const previousQuestion = [...conversation]
    .reverse()
    .find(message => message.role === "user");

  const contextualQuestion =
    previousQuestion &&
    /\b(it|this|that|those|they|he|she|there)\b/i.test(question)
      ? `Previous question: ${previousQuestion.text}\nFollow-up: ${question}`
      : question;

  conversation.push({
    role: "user",
    text: question
  });

  conversation = conversation.slice(-30);

  results = [];

  const pendingMessage = {
    role: "assistant",
    text: "Investigating Scripture and historical evidence..."
  };

  conversation.push(pendingMessage);

  const searchTask = search(question).catch(error => {
    console.error("Research search:", error);
  });

  const activeSearch = searchSequence;

  try {

    const response = await fetch(
      "https://desertbible-ai.yesitsd.workers.dev/",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${prototypeToken}`
        },

        body: JSON.stringify({
          question: contextualQuestion.slice(0, 1500)
        })

      }
    );

    const data = await response.json();

    if (response.status === 401) {
      prototypeToken = "";
      throw new Error(
        "Incorrect prototype password. Please try again."
      );
    }

    if (!response.ok) {
      throw new Error(
        data.error || "Research service unavailable."
      );
    }

    if (typeof data.answer !== "string") {
      throw new Error("No valid answer was returned.");
    }

    pendingMessage.text = data.answer;

    pendingMessage.sources =
      Array.isArray(data.sources)
        ? data.sources : [];

  } catch (error) {

    pendingMessage.text =
      "Research request unsuccessful: " + error.message;

    pendingMessage.sources = [];

  }

  await searchTask;

  if (
    requestId !== aiRequestSequence ||
    activeSearch !== searchSequence
  ) return;

  if (currentTab === "Discover" && !root.hidden) {
    render();
  }

}
    function renderConnections() {
      make("h3", "Research connections", content);

      make(
        "p",
        "Explore categories connected by matching search terms. These connections do not establish historical or theological relationships.",
        content
      );

      const center = card(content);

      make(
        "h3",
        lastReference?.title ||
        lastQuery ||
        "Explore Scripture",
        center
      );

      const groups = new Map();

      results.forEach(item => {
        groups.set(
          item.category,
          (groups.get(item.category) || 0) + 1
        );
      });

      const map = make("div", null, content);
      map.className = "dbn-map";

      [...groups.entries()]
        .sort((a, b) => b[1] - a[1])
        .forEach(([category, count]) => {
          button(
            map,
            `${category} · ${count} matches`,
            () => openCategory(category)
          );
        });

      if (!groups.size) {
        make(
          "p",
          "Search for a passage or subject to discover matching research.",
          content
        );
      }
    }

    function renderNotebook() {
      make("h3", "Personal research notebook", content);

      const controls = row(content);

      button(controls, "New note", () => createNote());

      button(controls, "Export notebook", () => {
        download(
          "DesertBible-Notebook.txt",
          store.notes.map(note =>
            `${note.title}\n${note.folder}\n${note.text}`
          ).join("\n\n----------------\n\n")
        );
      });

      const filter = input(content, "Find saved notes");

      const notesArea = make("div", null, content);

      function draw() {
        notesArea.replaceChildren();

        store.notes
          .filter(note =>
            normalize(note.title + " " + note.text)
              .includes(normalize(filter.value))
          )
          .forEach(note => {
            const panel = card(notesArea);

            const title = input(
              panel,
              "Note title",
              note.title
            );

            const text = make("textarea", null, panel);

            text.value = note.text;
            text.setAttribute("aria-label", "Study note");

            title.oninput = () => {
              note.title = title.value;
              persist();
            };

            text.oninput = () => {
              note.text = text.value;
              persist();
            };

            select(
              panel,
              store.folders,
              note.folder,
              value => {
                note.folder = value;
                persist();
              }
            );

            const actions = row(panel);

            button(actions, "Read aloud", () => {
              speak(note.text);
            });

            button(actions, "Delete", () => {
              if (!confirm("Delete this note?")) return;

              store.notes = store.notes.filter(
                item => item.id !== note.id
              );

              persist();
              draw();
            });
          });
      }

      filter.oninput = draw;
      draw();
    }

    function renderLibrary() {
      make("h3", "Personal research library", content);

      const controls = row(content);

      select(
        controls,
        store.folders,
        activeFolder,
        value => {
          activeFolder = value;
          render();
        }
      );

      button(controls, "New folder", () => {
        const name = prompt("Name your research folder");

        if (!name?.trim()) return;

        if (!store.folders.includes(name.trim())) {
          store.folders.push(name.trim());
        }

        activeFolder = name.trim();
        persist();
        render();
      });

      make("h3", "Bookmarks", content);

      store.bookmarks
        .filter(item => item.folder === activeFolder)
        .forEach(item => {
          const panel = card(content);

          make("h3", item.title, panel);
          make("p", item.text, panel);

          const actions = row(panel);

          button(actions, "Open", () => {
            if (item.reference) {
              openScripture(item.reference);
            } else {
              openCategory(item.category);
            }
          });

          button(actions, "Remove", () => {
            store.bookmarks = store.bookmarks.filter(
              saved => saved !== item
            );

            persist();
            render();
          });
        });

      make("h3", "Saved highlights", content);

      const colors = {
        Yellow: "#e9c85d",
        Green: "#8ed0a0",
        Blue: "#8bb8ed",
        Pink: "#e8a3c4"
      };

      store.highlights
        .filter(item => item.folder === activeFolder)
        .forEach(item => {
          const panel = card(content);

          make("h3", item.title, panel);

          const mark = make("mark", item.text, panel);

          mark.style.background =
            colors[item.color] || colors.Yellow;

          mark.style.color = "#10110f";

          const actions = row(panel);

          button(actions, "Open research", () => {
            openCategory(item.category);
          });

          button(actions, "Remove", () => {
            store.highlights = store.highlights.filter(
              saved => saved.id !== item.id
            );

            persist();
            render();
          });
        });
    }

    function renderLearning() {
      make("h3", "Learning and memorization", content);

      const reviewed = store.flashcards.reduce(
        (sum, item) => sum + item.reviewed,
        0
      );

      const correct = store.flashcards.reduce(
        (sum, item) => sum + item.correct,
        0
      );

      const summary = card(content);

      make(
        "p",
        `${store.flashcards.length} flashcards · ` +
        `${reviewed} reviews · ` +
        `${reviewed ? Math.round(correct / reviewed * 100) : 0}% self-rated recall`,
        summary
      );

      const editor = card(content);

      const question = input(editor, "Study question");

      const answer = make("textarea", null, editor);

      answer.placeholder = "Answer or Scripture to memorize";
      answer.setAttribute("aria-label", "Study answer");

      button(editor, "Create flashcard", () => {
        createFlashcard(question.value, answer.value);
        render();
      });

      store.flashcards.forEach(item => {
        const panel = card(content);

        make("h3", item.question, panel);

        const reveal = make("p", item.answer, panel);

        reveal.hidden = true;

        const actions = row(panel);

        button(actions, "Reveal answer", () => {
          reveal.hidden = !reveal.hidden;
        });

        button(actions, "Read answer aloud", () => {
          speak(item.answer);
        });

        button(actions, "Remembered", () => {
          item.reviewed++;
          item.correct++;
          persist();
          render();
        });

        button(actions, "Review again", () => {
          item.reviewed++;
          persist();
          render();
        });

        button(actions, "Remove", () => {
          store.flashcards = store.flashcards.filter(
            saved => saved.id !== item.id
          );

          persist();
          render();
        });
      });
    }

    function renderHistory() {
      make("h3", "Your research journey", content);

      const panel = card(content);

      make(
        "p",
        `${store.history.length} recent searches · ` +
        `${store.bookmarks.length} bookmarks · ` +
        `${store.notes.length} notes · ` +
        `${store.highlights.length} highlights`,
        panel
      );

      store.history.forEach(item => {
        const entry = card(content);

        make("h3", item.query, entry);

        make(
          "small",
          new Date(item.date).toLocaleString(),
          entry
        );

        button(entry, "Continue research", () => {
          search(item.query);
        });
      });

      button(content, "Clear search history", () => {
        if (!confirm("Clear your search history?")) return;

        store.history = [];
        persist();
        render();
      });
    }

    function renderSettings() {
      make("h3", "Accessibility and study preferences", content);

      const panel = card(content);

      make("p", "Appearance", panel);

      select(
        panel,
        ["dark", "light", "contrast"],
        store.theme,
        value => {
          store.theme = value;
          persist();
          applySettings();
        }
      );

      make("p", "Reading text size", panel);

      select(
        panel,
        ["15", "18", "20", "24", "28"],
        String(store.fontSize),
        value => {
          store.fontSize = Number(value);
          persist();
          applySettings();
        }
      );

      make("p", "Narration speed", panel);

      select(
        panel,
        ["0.7", "0.85", "1", "1.2", "1.5"],
        String(store.speed),
        value => {
          store.speed = Number(value);
          persist();
        }
      );

      button(panel, "Stop narration", () => {
        if ("speechSynthesis" in window) {
          speechSynthesis.cancel();
        }
      });

      const backup = card(content);

      make("h3", "Backup and restoration", backup);

      make(
        "p",
        "Your personal study data is stored in this browser. Export a backup to preserve it or transfer it to another device.",
        backup
      );

      button(backup, "Export complete backup", () => {
        download(
          "DesertBible-Backup.json",
          JSON.stringify(store, null, 2),
          "application/json"
        );
      });

      const restore = make("input", null, backup);

      restore.type = "file";
      restore.accept = ".json,application/json";
      restore.setAttribute("aria-label", "Restore study backup");

      restore.onchange = async () => {
        try {
          const file = restore.files[0];

          if (!file) return;

          if (file.size > 10000000) {
            throw new Error("Backup too large");
          }

          const data = JSON.parse(await file.text());

          const keys = [
            "notes",
            "bookmarks",
            "highlights",
            "flashcards",
            "history",
            "folders"
          ];

          if (
            !data ||
            !keys.every(key => Array.isArray(data[key]))
          ) {
            throw new Error("Invalid backup");
          }

          if (
            !data.folders.length ||
            !data.folders.every(
              value => typeof value === "string"
            )
          ) {
            throw new Error("Invalid folders");
          }

          if (
            !confirm(
              "Replace your current study data with this backup?"
            )
          ) {
            return;
          }

          store = {
            ...structuredClone(defaults),
            ...data
          };

          activeFolder = store.folders[0];

          persist();
          applySettings();
          render();

          say("Backup restored.");
        } catch {
          say("This backup could not be restored.");
        }
      };

      button(backup, "Print current workspace", () => {
        window.print();
      });

      const integrity = card(content);

      make("h3", "Research integrity", integrity);

      make(
        "p",
        "The Navigator retrieves existing material rather than generating theological or historical answers. Search matches are not evidence of accuracy. Consult the complete research workspace and its cited sources before drawing conclusions.",
        integrity
      );

      button(integrity, "Refresh research index", async () => {
        indexing = null;
        await buildIndex();
        say("Research index refreshed.");
      });
    }

    const tabs = [
      "Discover",
      "Connections",
      "Notebook",
      "Library",
      "Learning",
      "History",
      "Settings"
    ];

    function render() {
      navigation.replaceChildren();
      content.replaceChildren();

      tabs.forEach(tab => {
        const control = button(navigation, tab, () => {
          open(tab);
        });

        control.setAttribute(
          "aria-pressed",
          String(currentTab === tab)
        );

        if (currentTab === tab) {
          control.className = "dbn-primary";
        }
      });

      button(navigation, "Close", () => {
        root.hidden = true;
      });

      applySettings();

      switch (currentTab) {
        case "Discover":
          renderDiscover();
          break;

        case "Connections":
          renderConnections();
          break;

        case "Notebook":
          renderNotebook();
          break;

        case "Library":
          renderLibrary();
          break;

        case "Learning":
          renderLearning();
          break;

        case "History":
          renderHistory();
          break;

        case "Settings":
          renderSettings();
          break;
      }
    }

    function open(tab = "Discover") {
      currentTab = tab;
      root.hidden = false;
      render();

      root.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    // Replace the original category-filter search input.
    // Cloning removes its previous input event listener.

    const newSearch = oldSearch.cloneNode(true);

    newSearch.placeholder =
      "Explore Scripture and discover research...";

    newSearch.setAttribute(
      "aria-label",
      "Search DesertBible research"
    );

  oldSearch.replaceWith(newSearch);
toolbar.style.display = "none";

    newSearch.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        search(newSearch.value);
      }
    });

    button(toolbar, "Discover", () => {
      if (newSearch.value.trim()) {
        search(newSearch.value);
      } else {
        open();
      }
    });

    button(toolbar, "My Study Workspace", () => {
      open("Notebook");
    });

    document.getElementById("allButton")
      ?.addEventListener("click", () => {
        root.hidden = true;
      });

    document.querySelectorAll("nav button[data-view]")
      .forEach(element => {
        element.addEventListener("click", () => {
          root.hidden = true;
        });
      });

    window.DesertBibleNavigator = {
      open,
      search,
      refresh: () => {
        indexing = null;
        return buildIndex();
      }
    };

       applySettings();
    currentTab = "Discover";
    root.hidden = false;
    render();

    const reopen = button(
      document.querySelector(".nav-links"),
      "Research Navigator",
      () => open("Discover")
    );
  };

 if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

