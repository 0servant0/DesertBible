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
      collectionDetails: [],
      activeFolder: "General",
      lastResearch: null,
      journalActivity: {},
      theme: "dark",
      fontSize: 18,
      speed: 1
    };

    let store = structuredClone(defaults);

    try {
      const saved = JSON.parse(
        localStorage.getItem(storageKey)
      );

      if (saved && typeof saved === "object") store = { ...store, ...saved };
    } catch {}

    // Preserve legacy storage while filling fields introduced by later versions.
    for (const key of ["notes","bookmarks","highlights","flashcards","history","collectionDetails"]) {
      if (!Array.isArray(store[key])) store[key] = [];
    }
    if (!Array.isArray(store.folders)) store.folders = ["General"];
    store.folders = [...new Set(["General", ...store.folders.filter(name => typeof name === "string" && name.trim())])];
    for (const key of ["notes", "bookmarks", "highlights", "flashcards"]) {
      store[key] = store[key].filter(item => item && typeof item === "object").map(item =>
        store.folders.includes(item.folder) ? item : { ...item, folder: "General" });
    }
    let records = [];
    let results = [];
    let lastQuery = "";
    let lastReference = null;
    let lastVerseScope = null;
    let activeFolder = store.folders?.includes(store.activeFolder) ? store.activeFolder : "General";
    let currentTab = "Discover";
    let visibleCount = 6;
    let indexing = null;
    let discoveryHome = true;
    let searchPending = false;
    let searchFailure = false;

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
    heading.hidden = true;

    make("h2", "Research Navigator", heading);

    make(
      "p",
      "Discover the sources. Investigate the evidence. Build your understanding.",
      heading
    );

    const navigation = row(root);
    navigation.classList.add("db-workspace-navigation");
    navigation.setAttribute("role", "navigation");
    navigation.setAttribute("aria-label", "Research workspace navigation");
    const status = make("p", "", root);

    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    const content = make("div", null, root);
    content.className = "db-navigator-content";

    const say = text => {
      status.textContent = text;
    };

    function persist() {
      try {
        store.activeFolder = activeFolder;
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

    function openCategoryWorkspace(title) {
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
      document.getElementById("researchWorkspace")?.scrollIntoView({ block: "start" });
    }

    function openCategory(title) {
      resetJourneyFilters();
      researchState.category = title;
      researchState.query = "";
      researchState.citations = "all";
      researchState.trail = "";
      researchState.selected = "";
      researchState.limit = 18;
      researchState.jumpToResults = true;
      open("Research");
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

async function openScripture(reference, options = {}) {

  if (typeof reference === "string") {
    reference = findReference(reference);
  }

  if (!reference || !reference.book || !reference.chapter) {
    say("This Scripture reference is unavailable.");
    return;
  }

  const book = document.getElementById("bibleBook");
  const chapter = document.getElementById("bibleChapter");

  if (
    !book ||
    !chapter ||
    typeof populateChapterOptions !== "function" ||
    typeof loadBibleChapter !== "function" ||
    typeof showView !== "function"
  ) {
    say("The Scripture reader is unavailable.");
    return;
  }

  try {

    book.value = reference.book;

    if (book.value !== reference.book) {
      say("This biblical book is unavailable.");
      return;
    }

    if (reference.translation && typeof dbTranslationSelect !== "undefined") {
      const requested = Array.from(dbTranslationSelect.options).find(option => option.value === reference.translation);
      if (requested) dbTranslationSelect.value = requested.value;
    }
    populateChapterOptions();

    if (reference.translation && typeof dbTranslationSelect !== "undefined" &&
        dbTranslationSelect.value !== reference.translation) {
      root.hidden = true;
      showView("scripture");
      const status=document.getElementById("bibleStatus");
      if(status)status.textContent="The requested edition is unavailable for "+reference.book+". Choose an available edition and retry.";
      return;
    }

    chapter.value = String(reference.chapter);

    if (!chapter.value) {
      say("This chapter is unavailable.");
      return;
    }

    root.hidden = true;

    showView("scripture");

    const loaded = await loadBibleChapter();

    if (loaded === false) return;

    if (
      book.value !== reference.book ||
      chapter.value !== String(reference.chapter)
    ) {
      return;
    }

    const section = document.getElementById(
      `db-book-chapter-${reference.chapter}`
    );

    if (!section) {
      say("The requested chapter could not be loaded.");
      return;
    }

    if (reference.verse) {

      const target = [...section.querySelectorAll(".verse")]
        .find(element =>
          element.querySelector(".verse-num")
            ?.textContent.trim() ===
          `${reference.chapter}:${reference.verse}`
        );

      if (target) {

        target.scrollIntoView({
          behavior: "auto",
          block: "center"
        });

        if (options.openResearch !== false) target.click();

      } else {

        section.scrollIntoView({
          behavior: "auto",
          block: "start"
        });

        say("The chapter opened, but the requested verse was unavailable.");
      }

    } else {

      section.scrollIntoView({
        behavior: "auto",
        block: "start"
      });

    }

  } catch (error) {

    root.hidden = false;

    say(
      "Scripture could not be opened. Please try again."
    );

    console.error("Scripture navigation:", error);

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
      "what", "which", "where", "when", "who", "why", "do", "does", "did", "say", "says", "according",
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
      const counts = typeof bibleChapterCounts === "object" ? bibleChapterCounts : {};
      const range = parseResearchRange(query, counts);
      if (range) return recordRanges(item, counts).some(r => researchRangeOverlap(range,r)) ? 100 : 0;
      // Common artifact name used on the Discover screen.
      const canonical = normalize(query).replace(/\bpilate(?:'s)? stone\b/g, "pilate inscription");
      const words = tokens(canonical);
      if (!words.length) return 0;
      const title = new Set(researchWords(item.title));
      const passages = new Set(researchWords((item.passages || []).join(" ")));
      const text = new Set(researchWords(item.searchText));
      let score = 0, matched = 0, titleMatches = 0;
      for (const word of words) {
        if (title.has(word)||passages.has(word)||text.has(word)) matched++;
        if (title.has(word)) { score+=12; titleMatches++; }
        if (passages.has(word)) score+=8;
        if (text.has(word)) score+=3;
      }
      // Two-word searches should never return an unrelated single-token result.
      if (matched < (words.length <= 3 ? words.length : Math.ceil(words.length * 0.6))) return 0;
      // Complete topic matches outrank incidental single-field matches.
      return (score * matched / words.length) + (matched === words.length ? 40 : 0) + (titleMatches === words.length ? 80 : 0);
    }

    let searchSequence = 0;

    async function search(query, scope = null) {
      query = String(query || "").trim();

      if (!query) {
        open("Discover");
        return;
      }

      const sequence = ++searchSequence;

      lastQuery = query;
      lastVerseScope = scope;
      discoveryHome = false;
      searchPending = true;
      searchFailure = false;
      results = [];
      visibleCount = 6;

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
      window.scrollTo({ top: 0, behavior: "auto" });

      try {
        await buildIndex();
      } catch (error) {
        if (sequence !== searchSequence) return;
        searchPending = false;
        searchFailure = true;
        if (currentTab === "Discover" && !discoveryHome && !root.hidden) render();
        say("Research records could not be loaded. Please try again.");
        console.error("Research index:", error);
        return;
      }

      if (sequence !== searchSequence) return;
      searchPending = false;

      const contextualQuery =
        prototypeToken && !reference &&
        lastReference &&
        /\b(it|this|that|those|there)\b/i.test(query)
          ? `${query} ${lastReference.title}`
          : query;

      const refText=window.DesertBibleAnswers.referenceText(contextualQuery);
      const lookupQuery=parseResearchRange(refText,bibleChapterCounts)?refText:contextualQuery;
      results = scope ? scopedVerseRecords(records, scope, typeof bibleChapterCounts === "object" ? bibleChapterCounts : {}).map(item => ({...item, score:100})) : records
        .map(item => ({
          ...item,
          score: rank(item, lookupQuery)
        }))
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score);

      if (currentTab === "Discover" && !discoveryHome && !root.hidden) {
        render();
        say(`${results.length.toLocaleString()} matching research records. Matches are not verified conclusions.`);
      }
    }

    function saveBookmark(item) {
      if (store.bookmarks.some(saved => saved.id === item.id && saved.folder === activeFolder)) {
        say("Already saved in " + activeFolder + ".");
        return;
      }
      const previous = store.bookmarks;
      store.bookmarks = [{ ...item, folder: activeFolder, date: new Date().toISOString() }, ...previous];
      if (!persist()) { store.bookmarks = previous; return; }
      say("Saved to " + activeFolder + ".");
    }

    // Passage discoveries share the existing notebook storage and collections.
    function passageKey(reference) {
      return [reference.translation, reference.book, reference.chapter, reference.verse].join(":");
    }

    function savePassage(kind, reference, verseText, noteText = "") {
      if (!reference || !reference.book || !Number.isInteger(reference.chapter) ||
          !Number.isInteger(reference.verse) || !reference.translation || !verseText.trim()) {
        return { ok: false, message: "This passage is not available to save." };
      }
      const title = `${reference.book} ${reference.chapter}:${reference.verse} (${reference.translation})`;
      const key = passageKey(reference);
      const base = { title, category: "Scripture", reference: { ...reference }, folder: activeFolder,
        date: new Date().toISOString() };
      const list = kind === "note" ? "notes" : kind === "bookmark" ? "bookmarks" : kind === "highlight" ? "highlights" : null;
      if (!list) return { ok: false, message: "Unsupported study action." };
      if (kind === "note" && !noteText.trim()) return { ok: false, message: "Write a note first." };
      const old = store[list];
      const exists = kind !== "note" && old.some(item =>
        item.reference && passageKey(item.reference) === key && item.folder === activeFolder);
      if (exists) return { ok: true, message: `Already saved in ${activeFolder}.` };
      const item = { ...base, id: crypto.randomUUID(), text: kind === "note" ? noteText.trim() : verseText };
      if (kind === "note") item.verseText = verseText;
      if (kind === "highlight") item.color = "Yellow";
      store[list] = [item, ...old];
      if (!persist()) {
        store[list] = old;
        return { ok: false, message: "Could not save. Browser storage may be full or blocked." };
      }
      document.dispatchEvent(new Event("db-passage-discoveries-changed"));
      return { ok: true, message: `Saved to ${activeFolder} in My Studies.` };
    }

    function getPassageMarks() {
      return store.highlights.filter(item => item.reference?.translation)
        .map(item => passageKey(item.reference));
    }

    function createNote(title = "", text = "", source = {}) {
      if (studyUI.editor?.dirty && !confirm("Discard the unsaved note draft and start another?")) return;
      const previous = store.notes;
      const note = { id: crypto.randomUUID(), ...studySource(source), title, text,
        folder: activeFolder, date: new Date().toISOString(), noteType: source.noteType || "Observation" };
      // An empty note is a draft until explicitly saved.
      if (!title.trim() && !text.trim()) {
        studyUI.editor = { item: null, draft: note };
      } else {
        store.notes = [note, ...previous];
        if (!persist()) { store.notes = previous; say("Unable to save the note."); return; }
        studyUI.editor = { item: note, draft: { ...note } };
      }
      studyUI.folder = activeFolder;
      studyUI.type = "notes";
      studyUI.query = "";
      open("Notebook");
    }

    function saveHighlight(item, text, color) {
      if (!text.trim()) { say("Select or enter an excerpt to highlight."); return; }
      const previous = store.highlights;
      store.highlights = [{
        id: crypto.randomUUID(), ...studySource(item), title: item.title,
        category: item.category, recordId: item.recordId || item.id, text, color,
        folder: activeFolder, date: new Date().toISOString()
      }, ...previous];
      if (!persist()) { store.highlights = previous; return; }
      document.dispatchEvent(new Event("db-passage-discoveries-changed"));
      say("Highlight saved.");
    }

    function createFlashcard(question, answer, source = {}, folder = activeFolder) {
      if (!question.trim() || !answer.trim()) { say("Enter both a question and an answer."); return false; }
      const previous = store.flashcards;
      store.flashcards = [{
        id: crypto.randomUUID(), ...studySource(source), question: question.trim(), answer: answer.trim(),
        folder, date: new Date().toISOString(), reviewed: 0, correct: 0
      }, ...previous];
      if (!persist()) { store.flashcards = previous; return false; }
      say("Flashcard saved.");
      return true;
    }

function renderSourceClassification(source, parent) {
  make("p", source.reviewStatus === "scope-checked" ? `Specific source checked ${source.checkedOn}; not a full record review.` : source.linkKind === "general research lead" ? "General research lead — not a claim-level citation." : "Reference listed; not yet source-checked.", parent);
  if (source.sourceType && !["primary","secondary","tertiary"].includes(source.sourceType)) make("small", source.sourceType, parent);
  const types = {
    primary: {
      title: "Primary source",
      description:
        "Original evidence from the period or subject being investigated."
    },
    secondary: {
      title: "Secondary source",
      description:
        "Research or interpretation based on primary evidence."
    },
    tertiary: {
      title: "Tertiary source",
      description:
        "A reference work summarizing existing research."
    },
    unclassified: {
      title: "Classification pending",
      description:
        "This source has not yet been individually classified."
    }
  };

  const declaredType = String(
    source.sourceType || ""
  ).trim().toLowerCase();

  const type = Object.prototype.hasOwnProperty.call(
    types, declaredType
  )
    ? types[declaredType]
    : types.unclassified;

  const section = make("div", null, parent);

  section.style.cssText = `
    margin: 10px 0;
    padding: 12px;
    border: 1px solid #34392f;
    border-radius: 10px;
    background: rgba(201,170,112,0.04);
  `;

  const label = make(
    "strong", type.title, section
  );

  label.style.color = "#c9aa70";

  make("p", type.description, section);

  const metadata = [
    ["Author", source.author],
    ["Publication", source.publication],
    ["Publication date", source.date],
    ["Specific source location", source.locator],
    ["Institution", source.institution],
    ["Persistent identifier", source.doi]
  ];

  metadata.forEach(([name, value]) => {
    const text = String(value || "").trim();

    const line = make(
      "p",
      `${name}: ${text || "Not documented"}`,
      section
    );

    line.style.cssText = `
      font-size: 13px;
      color: #b0b3a8;
      margin: 6px 0;
    `;
  });

  const review = make(
    "details", null, section
  );

  make(
    "summary",
    "Evaluate this source",
    review
  );

  const questions = [
    "Who produced this source and when?",
    "Does it provide original evidence or interpret existing evidence?",
    "Can the specific passage, artifact or claim be located?",
    "Does the source directly support the associated claim?",
    "Are alternative interpretations acknowledged?",
    "Has the evidence been independently examined?"
  ];

  const list = make("ul", null, review);

  questions.forEach(question => {
    make("li", question, list);
  });

  make(
    "p",
    "Source classification describes the nature of evidence. It does not establish its accuracy, authenticity or reliability.",
    review
  );
}    
    function renderEvidenceIntegrity(item, parent) {
  const database = window.DesertBibleDatabase;
  const stored = database?.get(item.id);
  const record = stored || item;

  const panel = make("section", null, parent);

  panel.style.cssText = `
    padding: 16px;
    margin: 16px 0;
    background: rgba(201,170,112,0.045);
    border: 1px solid #34392f;
    border-radius: 14px;
  `;

  const heading = make(
    "small",
    "EVIDENCE TRANSPARENCY",
    panel
  );

  heading.style.cssText = `
    color: #c9aa70;
    letter-spacing: 1.5px;
    font-weight: 600;
  `;

  if (record.sourceReview?.status === "scope-checked") {
    make("h4", "Scope of source check", panel);
    make("p", record.sourceReview.scope, panel);
    make("small", `Checked ${record.sourceReview.checkedOn} · not independent peer review`, panel);
  } else make("p", "No claim-level source check recorded.", panel);
  const fields = [
    [
      "Evidence classification",
      record.evidenceType ||
        "Not yet classified"
    ],
    [
      "Research category",
      record.category ||
        "Category not specified"
    ],
    [
      "Review status",
      "Not independently reviewed"
    ],
    [
      "Database origin",
      stored
        ? "Matched to local research database"
        : "Not matched to local research database"
    ]
  ];

  fields.forEach(([label, value]) => {
    const section = make("div", null, panel);

    section.style.cssText = `
      padding: 12px 0;
      border-bottom: 1px solid #34392f;
    `;

    make("strong", label, section);
    make("p", String(value), section);
  });

  const citations = Array.isArray(record.citations)
    ? record.citations
    : [];

  const valid = citations.filter(source => {
    try {
      return Boolean(source.title) &&
        new URL(source.url).protocol === "https:";
    } catch (_) {
      return false;
    }
  });

  const checks = [
    [
      "Listed references",
      valid.length > 0
    ],
    [
      "Provenance documented",
      Boolean(String(record.provenance || "").trim())
    ],
    [
      "Evidence limitations documented",
      Boolean(String(record.limitations || "").trim())
    ],
    [
      "Evidence type documented",
      Boolean(String(record.evidenceType || "").trim())
    ]
  ];

  const details = make("details", null, panel);

  const summary = make(
    "summary",
    "Inspect documentation",
    details
  );

  summary.style.cssText = `
    cursor: pointer;
    color: #c9aa70;
    padding: 14px 0;
  `;

  checks.forEach(([label, present]) => {
    const line = make(
      "p",
      `${present ? "✓" : "○"} ${label}: ${
        present ? "Present" : "Not documented"
      }`,
      details
    );

    line.style.color = present
      ? "#a9c5a5"
      : "#d8b47c";
  });

  make(
    "p",
    `${valid.length} reference(s) listed.`,
    details
  );

  valid.forEach(source => {
    const entry = make("div", null, details);

    entry.style.cssText = `
      padding: 12px 0;
      border-bottom: 1px solid #34392f;
    `;

    const url = new URL(source.url);

    const link = make(
      "a",
      source.title,
      entry
    );

    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const domain = make(
      "small",
      url.hostname,
      entry
    );

    domain.style.cssText = `
      display: block;
      color: #b0b3a8;
      margin-top: 5px;
    `;
    renderSourceClassification(source, entry);
  });

  if (!valid.length) {
    make(
      "p",
      "No reference is currently assigned to this record.",
      details
    );
  }

  const explanation = make(
    "details",
    null,
    panel
  );

  const explanationSummary = make(
    "summary",
    "What does this evidence establish?",
    explanation
  );

  explanationSummary.style.cssText = `
    cursor: pointer;
    color: #c9aa70;
    padding: 14px 0;
  `;

  make(
    "strong",
    "Recorded significance",
    explanation
  );

  make(
    "p",
    record.significance ||
      "The significance of this evidence has not been documented separately.",
    explanation
  );

  make(
    "strong",
    "Recorded limitations",
    explanation
  );

  make(
    "p",
    record.limitations ||
      "Specific limitations have not yet been documented. This does not mean the evidence has no limitations.",
    explanation
  );

  make(
    "strong",
    "Research standard",
    explanation
  );

  make(
    "p",
    "The existence of an artifact, manuscript, person or historical location does not automatically establish every event associated with it. Evaluate each claim against its supporting sources.",
    explanation
  );

  const notice = make(
    "small",
    "Documentation presence does not establish historical accuracy or source reliability.",
    panel
  );

  notice.style.cssText = `
    display: block;
    color: #b0b3a8;
    line-height: 1.6;
    margin-top: 12px;
  `;
}

    function renderResult(item, parent) {
      const result = card(parent);
      result.classList.add("db-result-preview");
      result.dataset.record = item.id;
      make("small", item.category || item.kind || "Research record", result);
      make("h3", item.title, result);
      make("p", window.DesertBibleChronology.preview(item), result);
      make("small", (item.citations?.length || 0) + " listed citations · " +
        (item.sourceReview?.status === "scope-checked" ? "Source scope checked" : "Not independently reviewed"), result);
      const inspect = button(result,"Open record →",()=>openResearchRecord(item.id,item.category));
      inspect.setAttribute("aria-label","Open record "+item.title);
      const panel = make("details",null,result);
      make("summary","Full text, sources & study tools",panel);

      const excerpt = make("p", item.text, panel);
      renderEvidenceIntegrity(item, panel);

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

      button(actions, "Bookmark", () => {
        saveBookmark(item);
      });

      button(actions, "Add note", () => {
        createNote(item.title, item.text, { ...item, recordId: item.id, noteType: "Source excerpt" });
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
          if (createFlashcard(question.value, answer.value, { ...item, recordId: item.id })) editor.remove();
        });
      });
    }

const conversationStorageKey =
  "DesertBible.Conversation.v1";

const pendingResearchText =
  "Investigating Scripture and historical evidence...";

let conversation = [];
let chatDraft = "";
let chatScroll = 0;
let chatFollowLatest = false;

function restoreConversation() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(
        conversationStorageKey
      ) || "null"
    );

    if (!saved || typeof saved !== "object") {
      return;
    }

    if (Array.isArray(saved.messages)) {
      conversation = saved.messages
        .filter(message =>
          message &&
          ["user", "assistant"].includes(
            message.role
          ) &&
          typeof message.text === "string"
        )
        .slice(-30)
        .map(message => ({
          role: message.role,
          text:
            message.text === pendingResearchText
              ? "This investigation was interrupted. Submit your question again to continue."
              : message.text,
          sources: Array.isArray(message.sources)
            ? message.sources.filter(source =>
                source &&
                typeof source === "object"
              )
            : []
        }));
    }

    chatDraft =
      typeof saved.draft === "string"
        ? saved.draft.slice(0, 1500)
        : "";

  } catch (_) {
    conversation = [];
    chatDraft = "";
  }
}

function saveConversation() {
  try {
    localStorage.setItem(
      conversationStorageKey,
      JSON.stringify({
        version: 1,
        updatedAt: new Date().toISOString(),
        messages: conversation.slice(-30),
        draft: chatDraft
      })
    );

    return true;

  } catch (_) {
    say(
      "Conversation could not be saved on this device."
    );

    return false;
  }
}

restoreConversation();

window.addEventListener(
  "pagehide",
  saveConversation
);

document.addEventListener(
  "visibilitychange",
  () => {
    if (document.visibilityState === "hidden") {
      saveConversation();
    }
  }
);

const scripturePreviewCache = new Map();
const expandedEvidence = new Set();

function renderScriptureCard(passage, parent) {
  const reference = findReference(String(passage));

  const panel = make("div", null, parent);
  panel.className = "db-chat-scripture";

  make("small", "READ THE SCRIPTURE", panel);
  make("h4", String(passage), panel);

  if (!reference) return;

  const preview = make("div", null, panel);
  preview.className = "db-chat-preview";
  preview.hidden = true;

  let loading = false;

  const actions = row(panel);

  const toggle = button(actions, "Read passage", async () => {
    if (!preview.hidden) {
      preview.hidden = true;
      toggle.textContent = "Read passage";
      return;
    }

    preview.hidden = false;
    toggle.textContent = "Hide passage";

    if (loading || preview.dataset.loaded) return;

    loading = true;
    preview.textContent = "Opening Scripture…";

    try {
      const key = String(passage).trim();

      let data = scripturePreviewCache.get(key);

      if (!data) {
        const response = await fetch(
          `https://bible-api.com/${encodeURIComponent(key)}?translation=web`
        );

        if (!response.ok) {
          throw new Error("Passage unavailable.");
        }

        data = await response.json();

        if (!Array.isArray(data.verses) || !data.verses.length) {
          throw new Error("No Scripture returned.");
        }

        scripturePreviewCache.set(key, data);
      }

      preview.replaceChildren();

      make("small", data.reference || key, preview);

      data.verses.forEach(item => {
        const line = make("p", null, preview);

        const number = make(
          "sup",
          `${item.chapter}:${item.verse} `,
          line
        );

        number.style.color = "var(--dbn-gold)";

        line.appendChild(
          document.createTextNode(item.text.trim())
        );
      });

      make("small", "World English Bible", preview);

      preview.dataset.loaded = "true";

    } catch (error) {
      preview.textContent =
        "The passage could not be loaded. Try again or open the Scripture reader.";
    } finally {
      loading = false;
    }
  });

  button(actions, "Read in context ↗", () => {
    openScripture(reference);
  });

  button(actions, "Save passage", () => {
    saveBookmark({
      id: reference.title,
      title: String(passage),
      text: String(passage),
      reference,
      kind: "Scripture"
    });
  });
}

function renderEvidenceCard(source, parent, key) {
  const details = make("details", null, parent);

  details.className = "db-chat-evidence";
  details.open = expandedEvidence.has(key);

  details.addEventListener("toggle", () => {
    if (details.open) {
      expandedEvidence.add(key);
    } else {
      expandedEvidence.delete(key);
    }
  });

  const summary = make("summary", null, details);

  make(
    "small",
    source.category || "Research evidence",
    summary
  );

  make(
    "strong",
    `[${source.number}] ${source.title}`,
    summary
  );

  const body = make("div", null, details);
  body.className = "db-chat-evidence-body";

  const record =
    window.DesertBibleDatabase?.get(source.id);
  if (!record) { make("p", "Source is not in the research library.", body); return details; }
  renderEvidenceIntegrity(record, body);

  [
    ["Historical date", record.date],
    ["Research record", record.description],
    ["Provenance", record.provenance],
    ["Historical significance", record.significance],
    ["Evidence limitations", record.limitations]
  ].forEach(([label, value]) => {
    if (!value) return;

    make("h4", label, body);
    make("p", String(value), body);
  });

  if (record.passages?.length) {
    make("h4", "Investigate the Scripture", body);

    record.passages.forEach(passage => {
      renderScriptureCard(passage, body);
    });
  }

  make("h4", "Source links and research leads", body);

  let validCitations = 0;

  (record.citations || []).forEach(citation => {
    try {
      const url = new URL(citation.url);

      if (url.protocol !== "https:") return;

      validCitations++;

      const link = make(
        "a",
        `${citation.title || url.hostname} ↗`,
        body
      );

      link.className = "db-chat-source-link";
      link.href = url.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      make("small", citation.reviewStatus === "scope-checked" ? "Specific source checked" : citation.linkKind === "general research lead" ? "General research lead" : "Reference not checked", body);

    } catch (_) {}
  });

  if (!validCitations) {
    make(
      "small",
      "No individual citation assigned to this record.",
      body
    );
  }

  const actions = row(body);

  button(actions, "Save research", () => {
    createNote(
      record.title,
      [
        record.description,
        record.significance,
        record.limitations,
        ...(record.citations || []).map(c =>
          `${c.title}: ${c.url}`
        )
      ].filter(Boolean).join("\n\n"),
      { ...record, recordId: record.id, noteType: "Source excerpt" }
    );
  });

  button(actions, "Bookmark", () => {
    saveBookmark({
      ...record,
      id: record.id || key,
      text: record.description || "",
      kind: record.category || "Research"
    });
  });

  const category = getCategories().find(item =>
    normalize(item.title) === normalize(record.category)
  );

  if (category) {
    button(actions, "Explore research library ↗", () => {
      openResearchRecord(record.id, category.title);
    });
  }

  make(
    "small",
    "Research record — not independently reviewed.",
    body
  );

  return details;
}

    function renderClaimReview(message, sources, parent) {
  if (message.role !== "assistant") return;

  const answer = String(message.text || "").trim();

  if (
    !answer ||
    /^(Investigating Scripture and historical evidence|Research request unsuccessful|This investigation was interrupted)/i.test(answer)
  ) return;

  sources = Array.isArray(sources)
    ? sources.filter(Boolean)
    : [];

  const database = window.DesertBibleDatabase;

  const statements = answer.match(
    /[^.!?\n]+(?:[.!?]+(?:\s*\[\d+\])*|$)/g
  ) || [answer];

  const claims = statements
    .map(statement => statement.trim())
    .filter(statement =>
      statement.replace(/\[\d+\]/g, "").trim().length >= 30
    );

  const section = make("details", null, parent);

  section.className = "db-claim-review";

  make("summary", "Investigate individual claims", section);

  const body = make("div", null, section);

  body.className = "db-claim-body";

  make(
    "small",
    "CRITICAL EVIDENCE REVIEW",
    body
  );

  make(
    "h3",
    "From information to understanding",
    body
  );

  make(
    "p",
    "Examine individual statements, compare supporting records and investigate whether the original evidence justifies each conclusion.",
    body
  );

  make(
    "p",
    "Statements are automatically extracted from the answer. Citation associations are provisional and require examination.",
    body
  );

  if (!claims.length) {
    make(
      "p",
      "No substantial statements were automatically identified.",
      body
    );
  }

  claims.forEach((claim, index) => {
    const numbers = [...new Set(
      Array.from(
        claim.matchAll(/\[(\d+)\]/g),
        match => Number(match[1])
      )
    )];

    const item = make("article", null, body);

    item.className = "db-claim-item";

    make(
      "small",
      `STATEMENT ${index + 1}`,
      item
    );

    make("blockquote", claim, item);

    const status = make(
      "div",
      numbers.length
        ? "Citation attached — support not established"
        : "No inline citation detected",
      item
    );

    status.className = "db-claim-status";

    numbers.forEach(number => {
      const matches = sources.filter(source =>
        Number(source.number) === number
      );

      if (matches.length !== 1) {
        make(
          "p",
          `Reference [${number}] is missing or ambiguous.`,
          item
        );
        return;
      }

      const source = matches[0];

      const record = source.id
        ? database?.get(source.id)
        : null;

      const evidence = make("details", null, item);

      evidence.className = "db-claim-evidence";

      make(
        "summary",
        `[${number}] ${record?.title || source.title || "Research source"}`,
        evidence
      );

      if (record) {
        [
          ["Research record", record.description],
          ["Evidence type", record.evidenceType],
          ["Dating", record.date],
          ["Provenance", record.provenance],
          ["Significance", record.significance],
          ["Limitations", record.limitations]
        ].forEach(([label, value]) => {
          if (!value) return;

          make("strong", label, evidence);
          make("p", String(value), evidence);
        });
      } else {
        make(
          "p",
          "No matching local database record was found.",
          evidence
        );
      }

      const citations = record?.citations ||
        source.citations || [];

      if (Array.isArray(citations)) {
        citations.forEach(citation => {
          try {
            const url = new URL(citation.url);

            if (url.protocol !== "https:") return;

            const link = make(
              "a",
              citation.title || "Open referenced source",
              evidence
            );

            link.href = url.href;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

          } catch (_) {}
        });
      }
    });

    const actions = make("div", null, item);

    actions.className = "db-claim-actions";

    button(actions, "Investigate this statement", () => {
      investigate(
        `Critically evaluate this statement: "${claim.slice(0, 650)}". Distinguish biblical testimony, primary historical evidence, scholarly interpretation and theological belief. Identify precise supporting sources, contradictory evidence and limitations. Do not invent citations or claim to have examined unavailable publications.`
      );
    });

    button(actions, "Examine alternative interpretations", () => {
      investigate(
        `Examine alternative interpretations of this statement: "${claim.slice(0, 650)}". Compare their evidence, scholarly support and weaknesses. Distinguish consensus from disputed or speculative conclusions.`
      );
    });
  });

  make(
    "p",
    "Research principle: evidence must support the specific claim, not merely relate to its subject.",
    body
  ).className = "db-claim-principle";
}


    function renderCitationIntegrity(message, sources, parent) {
  const answer = String(message.text || "");

  if (
    /^(Investigating Scripture and historical evidence|Research request unsuccessful|This investigation was interrupted)/i.test(answer)
  ) return;

  sources = Array.isArray(sources)
    ? sources.filter(Boolean)
    : [];

  const database = window.DesertBibleDatabase;

  const references = [...new Set(
    Array.from(
      answer.matchAll(/\[(\d+)\]/g),
      match => Number(match[1])
    )
  )];

  const assessments = sources.map(source => {
    const number = Number(source.number);

    const localRecord = source.id
      ? database?.get(source.id)
      : null;

    const record = localRecord || source;

    const citations = Array.isArray(record.citations)
      ? record.citations.filter(citation => {
          try {
            const url = new URL(citation.url);

            return (
              url.protocol === "https:" &&
              typeof citation.title === "string" &&
              citation.title.trim().length > 0
            );
          } catch (_) {
            return false;
          }
        })
      : [];

    const duplicate = sources.filter(
      item => Number(item.number) === number
    ).length > 1;

    const validNumber =
      Number.isSafeInteger(number) && number > 0;

    const cited =
      validNumber && references.includes(number);

    const hasProvenance =
      Boolean(String(record.provenance || "").trim());

    const hasLimitations =
      Boolean(String(record.limitations || "").trim());

    const documented = Boolean(
      localRecord &&
      citations.length &&
      hasProvenance &&
      hasLimitations
    );

    return {
      number,
      title: record.title || "Untitled research record",
      localRecord,
      citations,
      duplicate,
      validNumber,
      cited,
      hasProvenance,
      hasLimitations,
      documented
    };
  });

  const unresolved = references.filter(number =>
    assessments.filter(item =>
      item.number === number &&
      item.validNumber
    ).length !== 1
  );

  const matched = references.length - unresolved.length;

  const localCount = assessments.filter(
    item => item.localRecord
  ).length;

  const documentedCount = assessments.filter(
    item => item.documented
  ).length;

  const section = make("section", null, parent);

  section.className = "db-citation-integrity";

  make("small", "RESEARCH TRANSPARENCY", section);

  make("h3", "How is this answer supported?", section);

  make(
    "p",
    "Citation matching and documentation checks help you evaluate the answer. They do not establish historical accuracy.",
    section
  );

  const metrics = make("div", null, section);

  metrics.className = "db-integrity-metrics";

  [
    [
      `${matched}/${references.length}`,
      "Numbered references matched"
    ],
    [
      `${localCount}/${sources.length}`,
      "Local database matches"
    ],
    [
      `${documentedCount}/${sources.length}`,
      "Documentation checks passed"
    ]
  ].forEach(([value, label]) => {
    const metric = make("div", null, metrics);

    make("strong", value, metric);
    make("small", label, metric);
  });

  if (!references.length) {
    make(
      "p",
      "No numbered citations were detected in this answer. Its factual claims require independent investigation.",
      section
    ).className = "db-integrity-warning";
  }

  if (unresolved.length) {
    make(
      "p",
      "Missing or ambiguous references: " +
      unresolved.map(number => `[${number}]`).join(", "),
      section
    ).className = "db-integrity-warning";
  }

  if (assessments.length) {
    const report = make("details", null, section);

    report.className = "db-integrity-report";

    make("summary", "Inspect citation assessment", report);

    assessments.forEach(item => {
      const record = make("div", null, report);

      record.className = "db-integrity-record";

      make(
        "h4",
        `[${item.validNumber ? item.number : "?"}] ${item.title}`,
        record
      );

      const checks = [
        [
          "Unique citation number",
          item.validNumber && !item.duplicate
        ],
        [
          "Referenced in the answer",
          item.cited
        ],
        [
          "Matching local research record",
          Boolean(item.localRecord)
        ],
        [
          "Named HTTPS source link",
          item.citations.length > 0
        ],
        [
          "Provenance documented",
          item.hasProvenance
        ],
        [
          "Evidence limitations documented",
          item.hasLimitations
        ]
      ];

      checks.forEach(([label, passed]) => {
        const line = make(
          "div",
          `${passed ? "✓" : "○"} ${label}`,
          record
        );

        line.className = passed
          ? "db-integrity-pass"
          : "db-integrity-missing";
      });

      if (item.citations.length) {
        item.citations.forEach(citation => {
          const link = make(
            "a",
            citation.title + " ↗",
            record
          );

          link.href = new URL(citation.url).href;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.className = "db-integrity-source";
        });
      }

      make(
        "small",
        "Independent scholarly verification: not established.",
        record
      );
    });
  }

  const notice = make("div", null, section);

  notice.className = "db-integrity-notice";

  make("strong", "Research standard", notice);

  make(
    "p",
    "A citation can exist without supporting the associated claim. Examine the original publication, historical context, competing interpretations and evidence limitations before accepting a conclusion.",
    notice
  );
}

    function renderResearchPathways(
  message,
  sources,
  parent,
  question
) {
  const topic = String(question || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 220);

  if (!topic) return;

  sources = Array.isArray(sources)
    ? sources.filter(Boolean)
    : [];

  const pathways = [];

  const addPathway = (label, prompt) => {
    if (!pathways.some(item => item.label === label)) {
      pathways.push({ label, prompt });
    }
  };

  const source = sources.find(item =>
    item &&
    typeof item.title === "string" &&
    item.title.trim()
  );

  const combinedText = [
    topic,
    message.text,
    ...sources.map(item =>
      `${item.title || ""} ${item.category || ""}`
    )
  ].join(" ").toLowerCase();

  if (source) {
    const title = source.title
      .replace(/\s+/g, " ")
      .slice(0, 180);

    addPathway(
      "Investigate the original evidence",
      `Regarding ${title}, examine the original sources, provenance, dating, historical significance and limitations. Provide precise source references where available.`
    );
  }

  if (
    /hebrew|greek|aramaic|translation|lexicon|grammar|language/.test(
      combinedText
    )
  ) {
    addPathway(
      "Explore the original language",
      `Regarding "${topic}", examine relevant Hebrew, Aramaic or Greek terminology, grammar and contextual meanings. Distinguish established meanings from disputed interpretations.`
    );
  }

  if (
    /archaeolog|inscription|excavat|artifact|stele|tablet/.test(
      combinedText
    )
  ) {
    addPathway(
      "Examine archaeological evidence",
      `Regarding "${topic}", examine relevant archaeological discoveries, excavation context, dating methods and limitations.`
    );
  }

  if (
    /manuscript|scroll|textual|septuagint|masoretic|codex/.test(
      combinedText
    )
  ) {
    addPathway(
      "Compare ancient manuscripts",
      `Regarding "${topic}", identify relevant manuscript witnesses, textual variants, dating and scholarly interpretations.`
    );
  }

  if (
    /jesus|christ|gospel|resurrection|apostle|crucifixion/.test(
      combinedText
    )
  ) {
    addPathway(
      "Explore historical and theological perspectives",
      `Regarding "${topic}", distinguish historical evidence, biblical testimony and Christian theological interpretations. Explain their relationships and limitations.`
    );
  }

  addPathway(
    "Explore the historical timeline",
    `Regarding "${topic}", explain the relevant historical setting and chronology. Distinguish established dates from approximate or disputed dates.`
  );

  addPathway(
    "Connect related Scripture",
    `Regarding "${topic}", identify relevant biblical passages and explain their literary and historical relationships without forcing connections.`
  );

  addPathway(
    "Compare scholarly interpretations",
    `Regarding "${topic}", compare relevant scholarly interpretations fairly. Explain their supporting evidence, disagreements and limitations.`
  );

  addPathway(
    "What remains uncertain?",
    `Regarding "${topic}", distinguish established evidence, reasonable interpretations, disputed claims and unanswered questions.`
  );

  addPathway(
    "Verify the sources",
    `Regarding "${topic}", identify relevant primary sources and reliable scholarly publications. Provide precise references where possible and acknowledge unavailable or uncertain citations.`
  );

  const section = make("section", null, parent);

  section.className = "db-research-pathways";

  make(
    "small",
    "CONTINUE YOUR INVESTIGATION",
    section
  );

  make(
    "h3",
    "Where does your curiosity lead?",
    section
  );

  make(
    "p",
    "Explore another dimension of this question.",
    section
  );

  const grid = make("div", null, section);

  grid.className = "db-pathway-grid";

  pathways.forEach(pathway => {
    const action = make("button", null, grid);

    action.type = "button";
    action.className = "db-pathway-button";

    make("span", pathway.label, action);

    const arrow = make("span", "→", action);

    arrow.setAttribute("aria-hidden", "true");

    action.addEventListener("click", () => {
      investigate(pathway.prompt);
    });
  });

  make(
    "small",
    "Suggested research directions, not independently verified findings.",
    section
  ).className = "db-pathway-note";
}

    function renderHistoricalEvidence(index, parent) {
  const records = [
    {
      title: "The Gospel according to John",
      date: "First century AD",
      classification: "Biblical literary testimony",
      origin: "Early Christian tradition",
      language: "Koine Greek",
      reference: "John 18:28–19:16",
      establishes:
        "Records the Gospel account of Jesus appearing before Pontius Pilate and being handed over for crucifixion.",
      limitations:
        "The narrative must be examined within its literary and theological context. Its individual historical details require separate evaluation.",
      links: []
    },
    {
      title: "The Pilate Stone",
      date: "AD 26–36",
      classification: "Contemporary archaeological inscription",
      origin: "Caesarea Maritima",
      language: "Latin",
      material: "Hard limestone",
      discovery: "1961",
      collection: "Israel Museum, Jerusalem",
      catalog: "IAA 1961-529; AE 1963, 104",
      reference: "AE 1963, 104",
      inscription:
        "[---]s Tiberieum\n" +
        "[--- Po]ntius Pilatus\n" +
        "[praef]ectus Iudae[a]e\n" +
        "[ref]e[cit]",
      inscriptionNote:
        "One published reconstruction. Brackets indicate missing or restored letters. The reconstruction of the final line is uncertain.",
      establishes:
        "Provides contemporary inscriptional evidence for Pontius Pilate and identifies his official title as prefect of Judaea.",
      limitations:
        "The inscription does not mention Jesus or his trial. The original location and precise function of the structure associated with the Tiberieum remain debated.",
      links: [
        {
          title: "View original artifact — Israel Museum",
          url: "https://www.imj.org.il/en/node/6580989"
        },
        {
          title: "Examine artifact photography",
          url: "https://artsandculture.google.com/asset/SgGV0ad7K8m3BQ"
        },
        {
          title: "Latin inscription and scholarly bibliography",
          url: "https://droitromain.univ-grenoble-alpes.fr/Varia/Pontius_Pilatus_AE.htm"
        },
        {
          title: "Joan E. Taylor — Pontius Pilate and the Imperial Cult in Roman Judaea",
          url: "https://core.ac.uk/download/pdf/29195006.pdf"
        }
      ]
    },
    {
      title: "Jewish Antiquities",
      date: "Approximately AD 93–94",
      classification: "Ancient historical literature",
      origin: "Flavius Josephus",
      language: "Greek",
      reference: "Antiquities 18.55–62; Book 18, Chapter 3, Sections 1–2",
      establishes:
        "Josephus describes disputes involving Roman military standards and the use of sacred funds for a water supply project under Pilate.",
      limitations:
        "Josephus wrote decades after Pilate's administration. These passages provide historical context but do not describe the trial of Jesus. The following passage, Antiquities 18.63–64, contains wording whose authenticity is disputed.",
      links: [
        {
          title: "Read Josephus — University of Chicago",
          url: "https://penelope.uchicago.edu/Josephus/ant-18.html"
        },
        {
          title: "Compare Greek and English texts",
          url: "https://adfonteslibrary.org/work-st-josephus-antiquities-18"
        }
      ]
    },
    {
      title: "Annals of Imperial Rome",
      date: "Early second century AD",
      classification: "Ancient Roman historical literature",
      origin: "Cornelius Tacitus",
      language: "Latin",
      reference: "Annals 15.44",
      establishes:
        "Tacitus reports the execution of Christus under Pontius Pilate during the reign of Tiberius, in his account of Nero's persecution of Christians.",
      limitations:
        "Tacitus was not an eyewitness to Jesus' execution. His immediate source of information is unknown. He uses the title procurator, whereas the contemporary Pilate inscription identifies Pilate as prefect.",
      links: [
        {
          title: "Read Tacitus — Perseus Digital Library",
          url: "https://beta.perseus.tufts.edu/urn%3Acts%3AlatinLit%3Aphi1351.phi005.perseus-eng2%3A15.44/"
        }
      ]
    },
    {
      title: "Historical evidence synthesis",
      date: "Modern historical assessment",
      classification: "Comparative interpretation",
      origin: "Comparison of archaeological and literary sources",
      reference: "Pilate inscription; John 18–19; Josephus Antiquities 18; Tacitus Annals 15.44",
      establishes:
        "The sources collectively support Pilate's historical existence, his administration of Judaea and the historical association of Jesus' execution with his governorship.",
      limitations:
        "The sources differ in date, purpose and evidential scope. Their agreement on particular facts does not independently establish every Gospel detail or resolve theological questions.",
      links: [
        {
          title: "Review the archaeological evidence",
          url: "https://www.imj.org.il/en/node/6580989"
        },
        {
          title: "Review Josephus",
          url: "https://penelope.uchicago.edu/Josephus/ant-18.html"
        },
        {
          title: "Review Tacitus",
          url: "https://beta.perseus.tufts.edu/urn%3Acts%3AlatinLit%3Aphi1351.phi005.perseus-eng2%3A15.44/"
        }
      ]
    }
  ];

  const record = records[index];

  if (!record) return;

  const section = make("section", null, parent);

  section.className = "db-historical-evidence";

  make("small", "EXAMINE THE ORIGINAL EVIDENCE", section);

  make("h3", record.title, section);

  const metadata = make("dl", null, section);

  metadata.className = "db-evidence-metadata";

  [
    ["Date", record.date],
    ["Evidence classification", record.classification],
    ["Origin", record.origin],
    ["Original language", record.language],
    ["Material", record.material],
    ["Discovery", record.discovery],
    ["Current collection", record.collection],
    ["Catalog identifier", record.catalog],
    ["Source reference", record.reference]
  ].forEach(([label, value]) => {
    if (!value) return;

    const item = make("div", null, metadata);

    make("dt", label, item);
    make("dd", value, item);
  });

  if (record.inscription) {
    const inscription = make("div", null, section);

    inscription.className = "db-inscription-display";

    make("small", "LATIN INSCRIPTION", inscription);

    const text = make(
      "pre",
      record.inscription,
      inscription
    );

    text.setAttribute("lang", "la");

    make("p", record.inscriptionNote, inscription);
  }

  const assessment = make("div", null, section);

  assessment.className = "db-evidence-assessment";

  const supported = make("div", null, assessment);

  make("h4", "What this evidence supports", supported);

  make("p", record.establishes, supported);

  const limitations = make("div", null, assessment);

  make("h4", "What this evidence cannot establish", limitations);

  make("p", record.limitations, limitations);

  if (record.links.length) {
    const library = make("div", null, section);

    library.className = "db-evidence-library";

    make("h4", "Explore original sources", library);

    record.links.forEach(source => {
      const link = make(
        "a",
        source.title + " ↗",
        library
      );

      link.href = source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  }

  make(
    "p",
    "Evaluate each source according to its date, provenance, purpose, transmission and relationship to the historical claim.",
    section
  ).className = "db-evidence-research-note";
}

    function renderEvidenceChallenge(parent) {
  const questions = [
    {
      question:
        "What does the Pilate Stone directly establish?",
      options: [
        "Every detail of Jesus' trial",
        "Pilate's historical existence and official position",
        "The exact date of Jesus' crucifixion"
      ],
      correct: 1,
      explanation:
        "The inscription identifies Pontius Pilate as prefect of Judaea. It does not mention Jesus or establish the date of his crucifixion.",
      source: "Pilate inscription — AE 1963, 104."
    },
    {
      question:
        "Which source is contemporary with Pilate's administration?",
      options: [
        "Tacitus' Annals",
        "Josephus' Jewish Antiquities",
        "The Pilate Stone"
      ],
      correct: 2,
      explanation:
        "The inscription dates to Pilate's administration. Josephus and Tacitus wrote their surviving accounts decades later.",
      source:
        "Pilate inscription; Antiquities 18; Annals 15.44."
    },
    {
      question:
        "What does Tacitus report concerning Christus?",
      options: [
        "His execution under Pontius Pilate during Tiberius' reign",
        "An eyewitness account of his resurrection",
        "A complete transcript of his trial"
      ],
      correct: 0,
      explanation:
        "Tacitus reports the execution of Christus under Pontius Pilate. He does not provide an eyewitness account or a complete trial narrative.",
      source: "Tacitus, Annals 15.44."
    },
    {
      question:
        "Why are Josephus' accounts of Pilate important?",
      options: [
        "They reproduce the Gospel narratives word for word",
        "They provide historical context for Pilate's administration",
        "They establish every theological claim in Scripture"
      ],
      correct: 1,
      explanation:
        "Josephus describes incidents involving Pilate and the population of Judaea, helping researchers understand the political and religious setting.",
      source: "Josephus, Antiquities 18.55–62."
    },
    {
      question:
        "Which conclusion is best supported by the combined evidence?",
      options: [
        "Archaeology independently proves every Gospel detail",
        "Later historical accounts have no evidential value",
        "Multiple sources support specific historical facts, while other claims require further investigation"
      ],
      correct: 2,
      explanation:
        "Responsible historical research distinguishes corroborated facts from interpretations and claims that require additional evidence.",
      source:
        "Comparative assessment of the inscription, Josephus, Tacitus and the Gospel accounts."
    }
  ];

  const section = make("section", null, parent);

  section.className = "db-evidence-challenge";

  make("small", "THE INVESTIGATOR'S CHALLENGE", section);

  make("h2", "What does the evidence reveal?", section);

  make(
    "p",
    "Apply what you have discovered. Examine each question and determine which conclusion the evidence supports.",
    section
  );

  const content = make("div", null, section);

  let current = 0;
  let score = 0;

  function renderQuestion() {
    content.replaceChildren();

    if (current >= questions.length) {
      make("small", "INVESTIGATION COMPLETE", content);

      make(
        "h3",
        `${score} of ${questions.length} correct`,
        content
      );

      const result = score === questions.length
        ? "Excellent evidence assessment."
        : score >= 3
          ? "Good investigation. Review the evidence to strengthen your understanding."
          : "Revisit the source material and examine the limitations of each source.";

      make("p", result, content);

      make(
        "p",
        "Your score reflects this exercise, not a professional qualification or proof of historical expertise.",
        content
      );

      button(content, "Investigate again", () => {
        current = 0;
        score = 0;
        renderQuestion();
      });

      button(content, "Explore the evidence with AI", () => {
        investigate(
          "Compare the historical evidence concerning Pontius Pilate from the Caesarea inscription, Josephus, Tacitus and the Gospel accounts. Explain what each source supports and its limitations."
        );
      });

      return;
    }

    const question = questions[current];

    make(
      "small",
      `QUESTION ${current + 1} OF ${questions.length}`,
      content
    );

    const progress = make("progress", null, content);

    progress.max = questions.length;
    progress.value = current;

    progress.setAttribute(
      "aria-label",
      "Evidence challenge progress"
    );

    make("h3", question.question, content);

    const options = make("div", null, content);

    options.className = "db-challenge-options";

    const feedback = make("div", null, content);

    feedback.className = "db-challenge-feedback";

    feedback.setAttribute("aria-live", "polite");

    let answered = false;

    question.options.forEach((option, index) => {
      const choice = make("button", option, options);

      choice.type = "button";

      choice.addEventListener("click", () => {
        if (answered) return;

        answered = true;

        const correct = index === question.correct;

        if (correct) score++;

        options.querySelectorAll("button")
          .forEach((item, position) => {
            item.disabled = true;

            if (position === question.correct) {
              item.classList.add("db-answer-correct");
            } else if (position === index) {
              item.classList.add("db-answer-incorrect");
            }
          });

        make(
          "strong",
          correct ? "Correct" : "Review the evidence",
          feedback
        );

        make("p", question.explanation, feedback);

        make("small", question.source, feedback);

        progress.value = current + 1;

        button(
          feedback,
          current === questions.length - 1
            ? "View results"
            : "Next question",
          () => {
            current++;
            renderQuestion();
          }
        );
      });
    });
  }

  renderQuestion();
}

function renderInvestigationJourneys(parent) {
  const section = make("section", null, parent);

  section.className = "db-investigation-journeys";

  make("small", "THE DISCOVERY SERIES", section);

  make("h2", "Become an investigator", section);

  make(
    "p",
    "Explore the world behind Scripture. Examine the evidence, question interpretations and discover what history reveals.",
    section
  );

  const caseFile = make("details", null, section);

  caseFile.className = "db-investigation-case";

  const cover = make("summary", null, caseFile);

  cover.className = "db-case-cover";

  make("small", "CASE FILE 001 · ROMAN JUDAEA", cover);

  make("h3", "The Pontius Pilate Case", cover);

  make(
    "p",
    "What independent historical evidence exists for the Roman prefect who presided over the trial of Jesus?",
    cover
  );

  make("span", "Open investigation →", cover);

  const body = make("div", null, caseFile);

  body.className = "db-case-body";

  const stages = [
    {
      title: "The biblical account",
      type: "BIBLICAL TESTIMONY",
      description:
        "John 18:28–19:16 describes Jesus appearing before Pontius Pilate. Begin by examining the narrative and Pilate's role within it.",
      source: "John 18:28–19:16",
      reference: {
        book: "John",
        chapter: 18,
        verse: 28
      },
      question:
        "Examine John 18:28–19:16 and compare the Gospel accounts of Jesus before Pontius Pilate. Distinguish narrative details from historical interpretation."
    },
    {
      title: "An inscription in stone",
      type: "ARCHAEOLOGICAL EVIDENCE",
      description:
        "Discovered at Caesarea Maritima in 1961, the Pilate Stone preserves part of a Latin inscription identifying Pontius Pilate as prefect of Judaea.",
      source:
        "Pilate inscription, Caesarea Maritima; AE 1963, 104.",
      question:
        "Investigate the Pilate Stone, its discovery, surviving Latin inscription, proposed reconstruction, archaeological context and historical significance. Distinguish surviving letters from reconstructed text."
    },
    {
      title: "The Jewish historian",
      type: "ANCIENT LITERARY SOURCE",
      description:
        "Flavius Josephus describes incidents involving Pilate and the population of Judaea, providing historical context for his administration.",
      source:
        "Josephus, Antiquities of the Jews 18.55–62.",
      question:
        "Examine Josephus, Antiquities 18.55–62, concerning Pontius Pilate. Explain the events, historical context, author's perspective and limitations."
    },
    {
      title: "The Roman historian",
      type: "ANCIENT LITERARY SOURCE",
      description:
        "Tacitus reports that Christus suffered execution during the reign of Tiberius under Pontius Pilate. His account was written decades after the events.",
      source:
        "Tacitus, Annals 15.44.",
      question:
        "Examine Tacitus, Annals 15.44, including its historical context, terminology, manuscript transmission and the limits of its testimony concerning Jesus and Pontius Pilate."
    },
    {
      title: "Reach an evidence-based conclusion",
      type: "HISTORICAL SYNTHESIS",
      description:
        "The inscription supports Pilate's historical existence and official position. Ancient literary sources provide additional context. These sources do not independently establish every detail of the Gospel narratives.",
      source:
        "Compare the inscription, Josephus, Tacitus and the Gospel accounts.",
      question:
        "Compare the Pilate inscription, Josephus Antiquities 18.55–62, Tacitus Annals 15.44 and the Gospel accounts. Identify independently corroborated facts, source limitations, disputed interpretations and conclusions that exceed the evidence."
    }
  ];

  stages.forEach((stage, index) => {
    const entry = make("details", null, body);

    entry.className = "db-case-stage";

    const heading = make("summary", null, entry);

    make(
      "small",
      `EVIDENCE ${String(index + 1).padStart(2, "0")}`,
      heading
    );

    make("strong", stage.title, heading);

    const evidence = make("div", null, entry);

    evidence.className = "db-case-evidence";

    make("small", stage.type, evidence);

    make("p", stage.description, evidence);

    make("strong", "Source reference", evidence);

    make("p", stage.source, evidence);

    renderHistoricalEvidence(index, evidence);
    
    const actions = make("div", null, evidence);

    actions.className = "db-case-actions";

    if (stage.reference) {
      button(actions, "Read Scripture", () => {
        openScripture(stage.reference);
      });
    }

    button(actions, "Investigate evidence", () => {
      investigate(
        stage.question +
        " Provide precise source references. " +
        "Do not invent quotations or citations. " +
        "Distinguish evidence from interpretation."
      );
    });
  });

  make(
    "p",
    "Investigation standard: follow the evidence, examine original sources and distinguish historical conclusions from theological claims.",
    body
  ).className = "db-case-standard";
  renderEvidenceChallenge(body);
}
    
    // Discover reflects the user's actual saved work; it never invents evidence
    // or silently submits private notes to the invited AI service.
    function boardText(value, limit = 180) {
      const text = typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
      return text.length > limit ? text.slice(0, limit - 1).trimEnd() + "…" : text;
    }
    function boardRecent(items, predicate = () => true) {
      return (Array.isArray(items) ? items : []).filter(item => item && predicate(item))
        .slice().sort((a,b) => (Date.parse(b.updated || b.date) || 0) - (Date.parse(a.updated || a.date) || 0))[0] || null;
    }
    function boardModel(data) {
      const notes = Array.isArray(data.notes) ? data.notes : [];
      const note = boardRecent(notes, n => Boolean(boardText(n.title) || boardText(n.text)));
      const unresolved = boardRecent(notes, n => n.noteType === "Question" && !n.resolved && Boolean(boardText(n.title) || boardText(n.text)));
      const focus = unresolved || boardRecent(notes, n => !(n.noteType === "Question" && n.resolved) && Boolean(boardText(n.title) || boardText(n.text)));
      const saved = boardRecent([...(data.bookmarks || []).map(item => ({...item, boardKind:"Bookmark"})), ...(data.highlights || []).map(item => ({...item,boardKind:"Highlight"}))], n => Boolean(boardText(n.title) || boardText(n.text)));
      const recent = boardRecent(data.history, n => Boolean(boardText(n.query)));
      const visited = data.lastResearch?.id && boardText(data.lastResearch.title) ? data.lastResearch : null;
      const ref = focus?.reference;
      const reference = ref && typeof ref.book === "string" && Number.isInteger(ref.chapter) && ref.chapter > 0
        ? ref.book + " " + ref.chapter + (Number.isInteger(ref.verse) && ref.verse > 0 ? ":" + ref.verse : "") : "";
      const title = boardText(focus?.title,100);
      const excerpt = boardText(focus?.text,160);
      const topic = title && !/^untitled note$/i.test(title) ? title : excerpt;
      const observation = excerpt || topic;
      const ownQuestion = focus?.noteType === "Question" && [focus.title,focus.text].find(v => typeof v === "string" && /\?\s*$/.test(v.trim()));
      let question, term, origin;
      if (focus) {
        question = ownQuestion ? boardText(ownQuestion,300)
          : reference ? "What does " + reference + " reveal in its wider context, and how does it relate to " + (observation ? "your note “"+observation+"”" : "your observation") + "?"
          : "What passages or reliable sources could clarify your note" + (topic ? " “"+topic+"”" : "") + "?";
        term = reference || (ownQuestion ? boardText(ownQuestion,500) : topic) || "Scripture";
        origin = "Based on your saved note";
      } else if (recent) {
        term = boardText(recent.query,500);
        question = "What does the evidence establish about “" + boardText(term,150) + "”, and what is still uncertain?";
        origin = "Based on your recent search";
      } else if (saved) {
        term = boardText(saved.title || saved.text,150);
        question = "What can you learn by examining the context and sources for “" + boardText(term,120) + "”?";
        origin = "Based on your saved discovery";
      } else if (visited) {
        term = boardText(visited.title,150);
        question = "What does the source for “" + boardText(term,120) + "” establish, and what limitations should you keep in mind?";
        origin = "Based on your last research record";
      } else {
        term = "Pilate Stone";
        question = "What does the Pilate Stone tell us about Pontius Pilate — and what can it not establish?";
        origin = "A place to begin";
      }
      return {note,focus,saved,recent,visited,reference,question,term,origin};
    }
    function boardOpenNote(item) {
      if (studyUI.editor?.dirty && !confirm("Discard your unsaved draft and open this saved note?")) return;
      studyUI.editor = {item, draft:{...item}};
      studyUI.folder = item.folder || "General";
      studyUI.type = "notes";
      studyUI.query = "";
      studyUI.day = "";
      open("Notebook");
    }
    function boardAction(parent, label, action) {
      const control = button(parent,label,action);
      control.className = "db-board-action";
      return control;
    }
    function renderInvestigationBoard(welcome) {
      const model = boardModel(store);
      welcome.classList.add("db-investigation-world");
      const hero = make("section",null,welcome);
      hero.className = "db-discovery-hero db-board-hero";
      make("small","CONSUME THE WORD · EXPLORE HIS EVIDENCE",hero);
      make("h1","Follow the evidence.",hero);
      make("p","Start with a Bible verse or a question. Select a verse to explore its context, then save what you find in My Studies.",hero);
      const shortcuts = make("div",null,hero);
      shortcuts.className = "db-discovery-actions db-board-shortcuts";
      for (const [label,target,tab] of [["Read Scripture","scripture",null],["Research library","categories","Research"],["My studies","studies","Notebook"]]) {
        boardAction(shortcuts,label+" →",() => {
          const link = document.querySelector('.db-main-navigation [data-destination="'+target+'"]');
          if (link) link.click(); else if (tab) open(tab); else openScripture({book:"John",chapter:1});
        });
      }

      const board = make("section",null,welcome);
      board.className = "db-investigation-board";
      board.id = "db-investigation-board";
      board.setAttribute("aria-label","Personal investigation board");
      const heading = make("header",null,board);
      heading.className = "db-board-heading";
      const intro = make("div",null,heading);
      make("h2","Your investigation board",intro);
      make("p","Your connections, questions and discoveries stay on this device.",intro);
      boardAction(heading,"Open study journal",() => open("Notebook"));

      const stage = make("div",null,board);
      stage.className = "db-board-stage";
      const question = make("article",null,stage);
      question.className = "db-board-pin db-board-question";
      make("small",model.origin,question);
      make("h3",model.question,question);
      const actions = make("div",null,question);
      actions.className = "db-board-actions";
      boardAction(actions,"Find related sources →",() => {
        if (model.reference && model.focus?.reference) {
          openPassageResearch(model.focus.reference);
        } else {
          chatDraft = "";
          search(model.term);
        }
      }).classList.add("db-board-primary");
      if (model.focus) {
        boardAction(actions,"Open the note",() => boardOpenNote(model.focus));
        if (model.focus.recordId) boardAction(actions,"Open linked source",() => reopenSavedDiscovery(model.focus));
      }
      else if (!model.recent && !model.saved && !model.visited) boardAction(actions,"Read John 18:28",() => openScripture({book:"John",chapter:18,verse:28}));
      if (prototypeToken) boardAction(actions,"Ask Navigator",() => investigate(model.question,model.term));

      // These threads associate items only with the visitor's own study trail.
      const cards = make("div",null,stage);
      cards.className = "db-board-trail";
      const note = make("article",null,cards);
      note.className = "db-board-pin db-board-note";
      make("small","Latest note",note);
      make("h3",model.note ? boardText(model.note.title,100) || "Untitled note" : "Start with an observation",note);
      make("p",model.note ? boardText(model.note.text,170) || "Your saved journal page." : "What stands out in the passage? Record a thought or a question.",note);
      boardAction(note,model.note ? "Open note →" : "Write a note →",() => {
        if (model.note) boardOpenNote(model.note);
        else createNote();
      });

      const searchCard = make("article",null,cards);
      searchCard.className = "db-board-pin db-board-search";
      make("small","Recent investigation",searchCard);
      make("h3",model.recent ? boardText(model.recent.query,130) : "Explore the ancient world",searchCard);
      make("p",model.recent ? "Resume this search and examine the research records." : "Begin with a person, place, manuscript or biblical event.",searchCard);
      boardAction(searchCard,model.recent ? "Continue research →" : "Explore history →",() => model.recent ? search(model.recent.query) : open("Research"));
      if (conversation.length || lastQuery) boardAction(searchCard,"Resume current session",() => {
        discoveryHome = false;
        render();
        root.scrollIntoView({block:"start",behavior:"auto"});
      });

      const savedCard = make("article",null,cards);
      savedCard.className = "db-board-pin db-board-saved";
      if (!model.saved && !model.visited) {
        const art = make("div",null,savedCard);
        art.className = "db-board-case-image";
        art.setAttribute("role","img");
        art.setAttribute("aria-label","Illustrative reconstruction of a landscape in Roman Judea");
      }
      make("small",model.saved ? "Saved "+model.saved.boardKind.toLowerCase() : model.visited ? "Last research record" : "Featured investigation",savedCard);
      make("h3",model.saved ? boardText(model.saved.title,120) || "Saved discovery" : model.visited ? boardText(model.visited.title,120) : "The world of Jesus",savedCard);
      make("p",model.saved ? boardText(model.saved.text || model.saved.description,145) || "Return to the original source." : model.visited ? "Revisit the record and examine its citations." : "Follow the biblical accounts and historical context of Roman Judea.",savedCard);
      boardAction(savedCard,model.saved ? "Return to source →" : model.visited ? "Reopen record →" : "Explore John 18 →",() => model.saved ? reopenSavedDiscovery(model.saved) : model.visited ? openResearchRecord(model.visited.id,model.visited.category) : openPassageResearch({book:"John",chapter:18}));
      if (model.saved) boardAction(savedCard,"See all saved discoveries",() => open("Notebook"));
      const footer = make("div",null,board);
      footer.className = "db-board-footer";
      make("small","Personal study connections are prompts for investigation, not historical conclusions. Illustrations are artistic reconstructions.",footer);
      boardAction(footer,"Research history",() => open("History"));

      maybeRevealInvestigation();
    }
    function maybeRevealInvestigation() {
      if (document.documentElement.dataset.dbBoardRevealed) return;
      document.documentElement.dataset.dbBoardRevealed = "true";
      if (new URLSearchParams(location.search).has("book") || location.hash) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      try {
        if (sessionStorage.getItem("DesertBible.BoardReveal.v1")) return;
        sessionStorage.setItem("DesertBible.BoardReveal.v1","1");
      } catch {}
      const curtain = make("div",null,document.body);
      curtain.className = "db-board-reveal";
      curtain.setAttribute("aria-hidden","true");
      curtain.addEventListener("animationend",() => curtain.remove(),{once:true});
      setTimeout(() => curtain.remove(),1600);
    }


  function showSearchAnswer(parent,question) {
    const api=window.DesertBibleAnswers;
    const counts=bibleChapterCounts;
    const refText=api.referenceText(question);
    const range=parseResearchRange(refText,counts);
    const wantsMeaning=/^(?:explain |meaning of )| mean[?.!]*$/i.test(question);
    const info=api.answer(question,counts,records);
    const box=make("section",null,parent);
    box.className="db-direct";
    box.setAttribute("aria-label","Search overview");
    make("small","DESERTBIBLE · "+(info?.kind || (range?"World English Bible":"Scripture search")),box);
    make("h2",question,box);
    const cited=info?.id && records.find(r=>r.id===info.id && r.sourceReview?.status==="scope-checked");
    const valid=info && (!info.id || cited);
    if(valid) {
      make("p",info.text,box).className="db-conclusion";
      if(info.record) button(box,"Read the book notes →",()=>openResearchRecord(info.record.id));
      if(cited) {
        const details=make("details",null,box);
        make("summary","What the evidence establishes",details);
        make("p",cited.sourceReview.scope,details);
        for(const c of cited.citations.filter(c=>c.reviewStatus==="scope-checked")) source(c.title,c.url);
        if(info.url) source("Israel Antiquities Authority · Scrolls overview",info.url);
      }
    }
    function source(label,url) {
      const a=make("a",label+" ↗",box);
      a.href=url; a.target="_blank"; a.rel="noopener noreferrer";
    }
    if(valid && !info.refs?.length) {
      if(!info.record&&!cited) source("World English Bible · Protestant edition","https://ebible.org/engwebp/");
      return;
    }
    const state=make("p","Searching the World English Bible…",box);
    state.setAttribute("role","status");
    api.load(counts).then(index=>{
      if(!box.isConnected) return;
      const found=valid ? info.refs.map(label=>index.byRef.get(label)).filter(Boolean) :
        api.passages(index,question,range);
      if(!found.length) {
        state.textContent=range?"This passage has no matching text in this edition. Check the verse number or open the chapter.":
          "No direct answer or matching verse found. Try a shorter phrase or a passage reference.";
        if(range) button(box,"Open "+range.book+" "+range.chapter,()=>openScripture({book:range.book,chapter:range.chapter}));
        for(const example of ["Who was Pilate?","What is grace?","John 3:16"])
          button(box,example,()=>search(example));
        return;
      }
      const count=found.length+(found.length===1?" verse":" verses");
      const exact=found[0].words.includes(" "+api.clean(question)+" ");
      state.textContent=valid?"Supporting passages · World English Bible":
        range && wantsMeaning?"No direct explanation yet. Open a verse and select Literary Lens to explore its context.":
        range?count+" in this passage":
        exact?"Exact wording · "+count+" in the World English Bible":
        "No direct answer yet. "+count+" match"+(found.length===1?"es":"")+" your search terms. Read the context before drawing a conclusion.";
      let shown=0;
      const list=make("div",null,box);
      const more=button(box,"More verses",()=>append(true));
      function append(move) {
        const chunk=found.slice(shown,shown+ (move?6:3));
        let first;
        for(const verse of chunk) {
          const item=make("article",null,list);
          const link=button(item,verse.label+" ↗",()=>openScripture({book:verse.book,chapter:verse.chapter,verse:verse.verse,translation:"WEB"}));
          first ||= link;
          make("p",verse.text,item);
        }
        shown+=chunk.length;
        more.hidden=shown>=found.length;
        more.textContent="Show more verses ("+shown+" of "+found.length+")";
        if(move) first?.focus();
      }
      append(false);
      source("World English Bible · Protestant edition","https://ebible.org/engwebp/");
    }).catch(()=>{state.textContent="Scripture text is unavailable. Search again to retry.";});
  }

function renderDiscover() {
  const panel = make("section", null, content);
  panel.className = "db-chat-workspace";
  if (!prototypeToken) panel.classList.add("db-public-search");

  const header = make("div", null, panel);
  header.className = "db-chat-header";

  const branding = make("div", null, header);

  make("small", "DESERTBIBLE", branding);
  make("h3", prototypeToken ? "Bible chat" : "Research workspace", branding);
  button(header, "Discover home", () => open("Discover"));

  button(header, conversation.length ? "New study" : "Clear search", () => {
    if (conversation.length &&
        !confirm("Start a new investigation? Save any research you want to keep first.")) {
      return;
    }

    aiRequestSequence++;
    searchSequence++;

    conversation = [];
    results = [];
    discoveryHome = true;
    searchPending = false;
    searchFailure = false;
    lastQuery = "";
    lastReference = null;
    lastVerseScope = null;
    chatDraft = "";
    chatScroll = 0;
    chatFollowLatest = true;

    expandedEvidence.clear();

    saveConversation();

    render();
  });

  const thread = make("div", null, panel);

  thread.className = "db-chat-thread";
  thread.setAttribute("aria-label", "Research conversation");
  thread.tabIndex = 0;
  if (prototypeToken) thread.setAttribute("role", "log");

 thread.addEventListener("scroll", () => {
  if (!thread.isConnected) return;

  chatScroll = thread.scrollTop;
}, { passive: true });

  if (discoveryHome || (!conversation.length && !lastQuery)) {
    const welcome = make("div", null, content);
    welcome.className = "db-discovery-home";
    content.insertBefore(welcome, panel);
    panel.classList.add("db-home-search");
    renderInvestigationBoard(welcome);
  }
  conversation.forEach((message, index) => {
    const entry = make("article", null, thread);

    entry.className = message.role === "user"
      ? "db-chat-user"
      : "db-chat-assistant";

    make(
      "small",
      message.role === "user" ? "YOU" : "DESERTBIBLE",
      entry
    );

    const isAssistant = message.role === "assistant";
    const systemStatus = isAssistant && (message.text === pendingResearchText || message.text === "This investigation was interrupted. Submit your question again to continue." || message.text === "Research request unsuccessful. Please try again." || message.text === "Incorrect prototype password. Please try again.");
    if (isAssistant && !systemStatus) {
      const checked = window.DesertBibleEvidenceReview.ground(message.text, message.sources, id => window.DesertBibleDatabase?.get(id));
      if (!checked.ok) {
        make("p", searchPending ? "Checking research sources…" : checked.text, entry).className = "db-chat-answer";
        if (!searchPending) button(entry, "Open research library", () => open("Research"));
        return;
      }
      message = {...message, text:checked.text,sources:checked.sources};

    }
    const answer = make("p", null, entry);
    answer.className = "db-chat-answer";

    const sources = Array.isArray(message.sources)
      ? message.sources
      : [];

    const cards = new Map();

    // Convert numbered AI citations into study links.
    String(message.text || "")
      .split(/(\[\d+\])/g)
      .forEach(part => {
        const match = part.match(/^\[(\d+)\]$/);

        const source = match
          ? sources.find(item =>
              Number(item.number) === Number(match[1])
            )
          : null;

        if (!source) {
          answer.appendChild(document.createTextNode(part));
          return;
        }

        const citation = button(answer, part, () => {
          const target = cards.get(Number(source.number));

          if (target) {
            review.open = true;
            target.open = true;

            target.scrollIntoView({
              behavior: "auto",
              block: "nearest"
            });
          }
        });

        citation.className = "db-chat-citation";

        citation.setAttribute(
          "aria-label",
          `Examine source ${source.number}: ${source.title}`
        );
      });

    if (message.role !== "assistant") return;
    if (systemStatus && message.text !== pendingResearchText) return;

    const pending =
      message.text ===
      "Investigating Scripture and historical evidence...";

    if (pending) {
      entry.classList.add("db-chat-pending");
      return;
    }

    make("small", "AI draft · Claims have not been independently verified.", entry).className = "db-draft";
    const review = make("details", null, entry);
    review.className = "db-answer-review";
    make("summary", "Sources (" + sources.length + ") and study tools", review);
    sources.forEach(source => {
      make("strong", "[" + source.number + "] " + source.title, review);
      make("p", source.sourceReview.scope, review);
    });

    const passages = new Set();

    sources.forEach(source => {
      (source.passages || []).forEach(passage => {
        passages.add(String(passage));
      });
    });

    if (passages.size) {
      make("h3", "Investigate the Scripture", review);

      const scripture = make("div", null, review);
      scripture.className = "db-chat-study-grid";

      passages.forEach(passage => {
        renderScriptureCard(passage, scripture);
      });
    }

    if (sources.length) {
      make("h3", "Examine the evidence", review);

      const evidence = make("div", null, review);
      evidence.className = "db-chat-study-grid";

      sources.forEach(source => {
        const target = renderEvidenceCard(
          source,
          evidence,
          `${index}:${source.id || source.number}`
        );

        cards.set(Number(source.number), target);
      });
    }

   if (message.role === "assistant") {
  renderCitationIntegrity(message, sources, review);
  renderClaimReview(message, sources, review);
}

    if (
  message.role === "assistant" &&
  index === conversation.length - 1 &&
  !/^(Investigating Scripture and historical evidence|Research request unsuccessful|This investigation was interrupted)/i
    .test(message.text || "")
) {
  const precedingQuestion = conversation
    .slice(0, index)
    .reverse()
    .find(item => item.role === "user");

  if (precedingQuestion) {
    renderResearchPathways(
      message,
      sources,
      review,
      precedingQuestion.text
    );
  }
}

    const actions = row(entry);
    actions.classList.add("db-answer-actions");

    button(actions, "Read aloud", () => speak(message.text));

    button(actions, "Save answer", () => {
      createNote(
        "AI research — " + message.text.slice(0, 60),
        "AI research draft — not independently verified.\n\n" + message.text + "\n\nSources:\n" +
        sources.map(source =>
          `[${source.number}] ${source.title}\n` +
          (source.citations || []).map(c =>
            `${c.title}: ${c.url}`
          ).join("\n")
        ).join("\n\n"),
        { noteType: "AI answer (unverified)" }
      );
    });

    button(actions, "Copy answer", async () => {
      try {
        await navigator.clipboard.writeText("AI research draft — not independently verified.\n\n" + message.text);
        say("Answer copied.");
      } catch (_) {
        say("Copy unavailable. Select the text manually.");
      }
    });

  });

  if (!prototypeToken && lastQuery && !searchPending && !searchFailure && !lastVerseScope) {
    showSearchAnswer(thread,lastQuery);
  }

  // Preserve independent research search results.
  if (lastQuery) {
    const library = make("details", null, thread);
    library.className = "db-chat-evidence db-search-results";
    library.open = !prototypeToken || !conversation.length || !conversation.some(m => m.role === "assistant" && window.DesertBibleEvidenceReview.ground(m.text,m.sources,id => window.DesertBibleDatabase?.get(id)).ok);

    make(
      "summary",
      searchPending ? "Searching the research library…" :
        searchFailure ? "Research library unavailable" :
        `Research library · ${results.length} matching records`,
      library
    );

    const body = make("div", null, library);
    body.className = "db-chat-evidence-body";

    make("h2", `Results for “${lastQuery}”`, body);
    if (searchPending) make("p", "Loading the research index…", body);
    if (searchFailure) {
      make("p", "Research records could not be loaded.", body);
      button(body, "Try again", () => search(lastQuery, lastVerseScope));
    } else if (!searchPending && !results.length && lastVerseScope) {
      make("p", "No indexed records explicitly connect this passage and subject. This is a coverage gap, not a conclusion about Scripture.", body);
    } else if (!searchPending && !results.length && !findReference(lastQuery)) {
      make("p", "No additional research records matched this wording.", body);
    }

    const reference = findReference(lastQuery);
    if (lastVerseScope) {
      const scope = lastVerseScope;
      make("p", scope.question || "Passage-specific investigation", body).className = "db-verse-search-question";
      make("small", "Results use explicit Scripture ranges (including broader chapter context) and the selected subject. A listed connection is not independent verification.", body);
      (scope.references || []).forEach(ref => {
        const label = ref.book+" "+ref.chapter+(ref.verse?":"+ref.verse:"");
        button(body, "Read "+label+" in context", () => openScripture(ref,{openResearch:true}));
        button(body, "Explore all research for "+label, () => openPassageResearch(ref));
      });
      if (!prototypeToken && !searchPending) make("small","Public prototype: source search is available; generated answers require invited AI access.",body);
    } else if (reference && (prototypeToken || !parseResearchRange(window.DesertBibleAnswers.referenceText(lastQuery),bibleChapterCounts))) {
      renderScriptureCard(reference.title, body);
    }

    make(
      "small",
      lastVerseScope ? "Reference matches, not independently verified conclusions." : "Keyword matches, not independently verified conclusions.",
      body
    );

    results.slice(0, visibleCount).forEach(item => {
      const target=lastVerseScope?make("section",null,body):body;
      if(lastVerseScope) make("small",verseMatchLabel(item,lastVerseScope.references,typeof bibleChapterCounts==="object"?bibleChapterCounts:{}),target).className="db-verse-match-label";
      renderResult(item,target);
    });

    if (results.length > visibleCount) {
      button(body, "Explore more results", () => {
        const firstNew=visibleCount;
        visibleCount += 6;
        render();
        requestAnimationFrame(()=>content.querySelectorAll(".db-result-preview > button")[firstNew]?.focus());
      });
    }
  }

  const composer = make("div", null, panel);
  composer.className = "db-chat-composer";
  if (!prototypeToken && !panel.classList.contains("db-home-search")) {
    panel.insertBefore(composer, thread);
  }

  if (panel.classList.contains("db-home-search")) {
  const homepage = content.querySelector(
    ".db-discovery-home"
  );

  const heroSection = homepage?.querySelector(
    ".db-discovery-hero"
  );

  if (heroSection) {
    const searchSection = make(
      "section", null, homepage
    );

    searchSection.className = "db-home-research";

    heroSection.appendChild(searchSection);

    make(
      "h2",
      "What would you like to investigate?",
      searchSection
    );

    searchSection.appendChild(composer);
    const examples = make("div", null, searchSection);
    examples.className = "db-search-examples";
    for (const example of ["John 18:28", "Who was Pilate?", "Dead Sea Scrolls"]) {
      button(examples, example, () => investigate(example));
    }

    button(heroSection, "Your investigation board ↓", () => document.getElementById("db-investigation-board")?.scrollIntoView({block:"start"})).className = "db-opening-scroll";
    panel.hidden = true;
  }
}

  const query = make("textarea", null, composer);

  query.value = chatDraft || (!prototypeToken && !discoveryHome ? (lastVerseScope?.question || lastQuery) : "");

  query.placeholder = prototypeToken
    ? "Ask your research question…"
    : "Ask a Bible question, enter a phrase or try John 3:16";

  query.setAttribute("aria-label", prototypeToken ? "Ask DesertBible" : "Search Scripture and research");
  query.maxLength = 1500;
  const messaging = prototypeToken && !discoveryHome && !panel.hidden;
  query.rows = messaging ? 1 : 2;
  if (messaging) {
    composer.classList.add("db-message-bar");
    query.placeholder = "Message DesertBible…";
    const resize = () => {
      query.style.height = "auto";
      query.style.height = Math.min(130, query.scrollHeight + 2) + "px";
    };
    query.addEventListener("input", resize);
    requestAnimationFrame(resize);
  }
  if (prototypeToken) query.maxLength = 1500 - researchGuidance.length;

query.addEventListener("input", () => {
  chatDraft = query.value;
  saveConversation();
});

  const actions = row(composer);

  function submitQuestion() {
    const value = query.value.trim();

    if (!value) return;

    chatDraft = "";
    query.value = "";
    chatFollowLatest = true;

    if (lastVerseScope && value===lastVerseScope.question) investigate(value,lastQuery,lastVerseScope);
    else investigate(value);
  }

  const voice = button(actions, messaging ? "Voice" : "🎙 Voice", () => {
    const Recognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!Recognition) {
      say("Voice input is unavailable in this browser.");
      return;
    }

    try {
      const recognition = new Recognition();

      recognition.lang = "en-US";
      recognition.interimResults = false;

      recognition.onresult = event => {
        query.value =
          event.results[0][0].transcript.slice(0, 1500);

        chatDraft = query.value;
saveConversation();
query.focus();
      };

      recognition.onerror = () => {
        say("Voice input could not be completed.");
      };

      recognition.start();
    } catch (_) {
      say("Microphone access is unavailable.");
    }
  });

  voice.setAttribute("aria-label", "Dictate question");
  const submit = button(actions, messaging ? "↑" : prototypeToken ? "Ask Navigator ↑" : "Search research →", submitQuestion);
  submit.className = "db-chat-send db-research-submit";
  submit.setAttribute("aria-label", prototypeToken ? "Send research question" : "Search research");

  query.addEventListener("keydown", event => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.isComposing
    ) {
      event.preventDefault();
      submitQuestion();
    }
  });

  make(
    "small",
    prototypeToken
      ? "Private AI preview · Verify every claim. Conversations are saved on this device."
      : "Search all 66 books and the research library. Selected questions include sourced answers.",
    composer
  );
const moveToQuestion = chatFollowLatest;
chatFollowLatest = false;

requestAnimationFrame(() => {
  if (!thread.isConnected) return;

  const questions = thread.querySelectorAll(".db-chat-user");
  const latestQuestion = questions[questions.length - 1];

  thread.style.overflowAnchor = "none";

  if (latestQuestion) {
    const questionTop =
      latestQuestion.getBoundingClientRect().top -
      thread.getBoundingClientRect().top +
      thread.scrollTop - 16;

    const bottomSpace = Math.max(
      0,
      questionTop + thread.clientHeight - thread.scrollHeight
    );

    thread.style.paddingBottom = `${bottomSpace + 24}px`;

    if (moveToQuestion) {
      chatScroll = Math.max(0, questionTop);
    }
  }

  thread.scrollTop = chatScroll;
});

}

const researchGuidance = [
  "Be a warm, thoughtful Bible study partner. Answer in the reader's language.",
  "Lead with the answer in plain words. Match depth to the question. Use short paragraphs, no canned introductions.",
  "For follow-ups, build on the question without repeating the whole discussion.",
  "Give book, chapter and verse. Distinguish Scripture, Christian belief, history and disputed readings.",
  "Use relevant scope-checked records only within their limits. Cite every paragraph inline like [1].",
  "Admit gaps. Never invent quotes, consensus or sources. No URLs. Question: "
].join(" ");
let prototypeToken = "";
let aiRequestSequence = 0;

async function investigate(value, publicQuery = "", scope = null) {

  const question = String(value || "").trim();

  if (!question) return;

  if (question.length > 1500) {
    say("Please keep your question under 1,500 characters.");
    return;
  }

  // Public visitors use the real research index. Only invited testers
  // who explicitly enable the private preview in Settings reach the AI API.
  if (!prototypeToken) {
    return search(typeof publicQuery === "string" && publicQuery.trim() ? publicQuery : question, scope);
  }

  const guidance = researchGuidance;
  if (question.length + guidance.length > 1500) { say("Please shorten the question to leave room for research guidance."); return; }
  const requestId = ++aiRequestSequence;

const contextLimit = 1500;

// Keep the newest questions that fit. Never use previous AI prose as evidence.
const recentMessages = conversation.filter(message =>
  message?.role === "user" && typeof message.text === "string" && message.text.trim()
).slice(-10);
const contextEntries = [];
const current = guidance + question;
let contextualQuestion = current;
for (const message of recentMessages.slice().reverse()) {
  const excerpt = message.text.replace(/\s+/g, " ").trim().slice(0, 300);
  contextEntries.unshift(excerpt);
  const candidate = current + "\n\nEarlier questions for context only, oldest first:\n" + contextEntries.join("\n");
  if (candidate.length > contextLimit) break;
  contextualQuestion = candidate;
}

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
  
saveConversation();
  
 const isFollowUp =
  /^(and|but|what about|how about|why|how so|explain|elaborate|continue|tell me more)\b/i
    .test(question) ||
  /\b(it|this|that|those|these|they|them|he|she|there|the inscription|the manuscript|the artifact|the evidence)\b/i
    .test(question);

const previousTopic = recentMessages
  .slice()
  .reverse()
  .find(message =>
    message.role === "user" &&
    message.text.length >= 3
  );

const contextualSearch =
  isFollowUp && previousTopic
    ? `${question} ${previousTopic.text.slice(0, 300)}`
    : question;

const searchTask = search(publicQuery || contextualSearch, scope).catch(error => {
    console.error("Research search:", error);
  });

  const activeSearch = searchSequence;

  try {

    const response = await fetch(
      "https://desertbible-ai.yesitsd.workers.dev/",
      {
        method: "POST",
        signal: AbortSignal.timeout(30000),

        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${prototypeToken}`
        },

        body: JSON.stringify({
          question: contextualQuestion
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
        "Research service unavailable."
      );
    }

    if (typeof data.answer !== "string") {
      throw new Error("No valid answer was returned.");
    }

    await searchTask;
    const checked = window.DesertBibleEvidenceReview.ground(data.answer, data.sources, id => window.DesertBibleDatabase?.get(id));
    pendingMessage.text = checked.text;
    pendingMessage.sources = checked.sources;

  } catch (error) {

    pendingMessage.text =
      error.message === "Incorrect prototype password. Please try again." ? error.message : "Research request unsuccessful. Please try again.";

    pendingMessage.sources = [];

  }

  if (requestId === aiRequestSequence) {
  saveConversation();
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

    // Public Research Library: only records from the existing local index.
    const researchState = {
      query: "", category: "", citations: "all", trail: "",
      selected: "", limit: 18, returnScroll: 0, jumpToResults: false, era:"", passage:null, expandedEras:new Set(), collectionPeriod:"", collectionExpanded:new Set(), collectionLimits:new Map()
    };
    let researchRecords = null;
    const researchWordCache = new WeakMap();
    let researchPending = null;
    const researchTrails = [
      { id: "assyria", title: "The Assyrian crisis", question: "How do the biblical account and Assyrian records relate?", passage: "2 Kings 18", ids: ["HC-STUDY-2-Kings-18", "ARC-006", "ARC-007", "HT-030"] },
      { id: "manuscripts", title: "How Scripture was preserved", question: "What can surviving manuscripts tell us about transmission?", passage: "Isaiah 53", ids: ["MS-001", "MS-002", "MS-034", "AD-019"] },
      { id: "rome", title: "Jesus in the Roman world", question: "What do historical sources say, and what remains disputed?", passage: "John 19", ids: ["HC-STUDY-John-19", "ARC-031", "AD-062", "AD-064"] },
      { id: "exile", title: "From Babylon to Persia", question: "Investigate exile, imperial rule and the return.", passage: "2 Kings 25", ids: ["HC-STUDY-2-Kings-25", "ARC-020", "ARC-022", "HT-039"] }
    ];


    const historyEras = [
      {id:"origins",title:"Beginnings & covenant",period:"Undated narratives · dates disputed",art:0,from:1,to:12,description:"Genesis, the patriarchs, the Exodus and the journey toward Canaan."},
      {id:"kingdoms",title:"The rise of Israel & Judah",period:"Early Israel · monarchies",art:1,from:13,to:25,description:"Settlement traditions, kings, neighbouring kingdoms and inscriptions."},
      {id:"empires",title:"Prophets under empire",period:"Assyrian & Babylonian worlds",art:2,from:26,to:38,description:"The prophets, imperial campaigns, Jerusalem and exile."},
      {id:"return",title:"Return & the Second Temple",period:"Persian · Hellenistic worlds",art:3,from:39,to:52,description:"Restoration, empires, Temple history and the world before the Gospels."},
      {id:"jesus",title:"The world of Jesus",period:"Roman Judea · Gospel narratives",art:4,from:53,to:63,description:"The Gospels, the ministry of Jesus, his crucifixion and resurrection testimony."},
      {id:"church",title:"The early Christian world",period:"First & early second centuries CE",art:5,from:64,to:80,description:"The apostles, churches, circulation of writings and the Roman setting."},
      {id:"transmission",title:"Scripture & the early church",period:"Second–fourth centuries CE",art:5,from:81,to:87,description:"Early Christian testimony, manuscript transmission and councils."}
    ];
    const eraEvents = (era, items) => items.filter(item => {
      const match = /^HT-(\d+)$/.exec(item.id);
      return match && Number(match[1]) >= era.from && Number(match[1]) <= era.to;
    }).sort((a,b) => a.id.localeCompare(b.id));
    function eraForRecord(item,items,counts) {
      const ranges=recordRanges(item,counts);
      return historyEras.filter(era=>eraEvents(era,items).some(event=>event.id===item.id||recordRanges(event,counts).some(r=>ranges.some(a=>researchRangeOverlap(a,r)))));
    }
    function journeyArt(parent,era) {
      const art=make("div",null,parent); art.className="db-journey-art"; art.dataset.scene=String(era.art); art.setAttribute("aria-hidden","true"); return art;
    }
    function resetJourneyFilters() {
      recordTrail=[]; recordOrigin=null;
      Object.assign(researchState,{query:"",category:"",citations:"all",trail:"",era:"",selected:"",limit:18,passage:null,jumpToResults:false,verseTopic:null,verseScopeChapter:false,collectionPeriod:"",collectionExpanded:new Set(),collectionLimits:new Map()});
    }
    function openPassageResearch(reference,category="") {
      if(!reference?.book||!reference?.chapter)return;
      resetJourneyFilters(); researchState.passage={...reference};
      researchState.query=reference.book+" "+reference.chapter+(reference.verse?":"+reference.verse:"");
      researchState.category=category;open("Research");
    }
    const verseTopics = Object.freeze({
      "Historical context": ["Historical context","Historical timeline"],
      "Archaeology": ["Archaeology"],
      "Ancient documents": ["Ancient documents"],
      "Scholarly commentary": ["Scholarly commentary"],
      "Evidence assessment": ["Archaeology","Ancient documents","Manuscripts","Historical context","Historical timeline"],
      "Literary analysis": ["Literary analysis"],
      "Original languages": ["Original languages"],
      "Translation comparison": ["Original languages","Manuscripts"],
      "Cross-references": [],
      "Places & geography": ["Places & geography"],
      "Culture & daily life": ["Culture & daily life"],
      "Theology": ["Theology"],
      "Prophecy & fulfillment": ["Prophecy & fulfillment"],
      "Manuscripts": ["Manuscripts"],
      "Visual exploration": ["Visual exploration"]
    });
    function verseLabel(ref) { return ref.book+" "+ref.chapter+(ref.verse?":"+ref.verse:""); }
    function scopedVerseRecords(items, scope, counts) {
      const refs=(scope.references||[]).map(ref=>parseResearchRange(verseLabel(ref),counts)).filter(Boolean);
      const chapters=(scope.references||[]).map(ref=>parseResearchRange(ref.book+" "+ref.chapter,counts)).filter(Boolean);
      const categories=scope.categories||[];
      const matches=(ranges,record,strict=false)=>recordRanges(record,counts).some(r=>(!strict||r.verse!==null)&&ranges.some(q=>researchRangeOverlap(q,r)));
      return items.filter(record=>(!categories.length||categories.some(c=>normalize(c)===normalize(record.category)))&&matches(scope.chapter?chapters:refs,record,!scope.chapter&&(scope.references||[]).every(ref=>ref.verse)))
        .sort((a,b)=>Number(matches(refs,b,true))-Number(matches(refs,a,true))||Number(Boolean(b.citations?.length))-Number(Boolean(a.citations?.length))||a.title.localeCompare(b.title));
    }
    function verseMatchLabel(item, refs, counts) {
      const ranges=recordRanges(item,counts);
      for(const ref of refs||[]) {
        const requested=parseResearchRange(verseLabel(ref),counts);
        if(requested&&ranges.some(r=>r.verse!==null&&researchRangeOverlap(requested,r))) return "Verse-range connection · "+verseLabel(ref);
      }
      for(const ref of refs||[]) {
        const chapter=parseResearchRange(ref.book+" "+ref.chapter,counts);
        if(chapter&&ranges.some(r=>researchRangeOverlap(chapter,r))) return "Broader chapter context · "+ref.book+" "+ref.chapter+" (not verse-specific)";
      }
      return "No explicit passage connection";
    }
    function investigatePassage(reference, topic, question, otherReferences = []) {
      const refs=[{...reference},...otherReferences];
      const label=verseLabel(reference);
      const prompt=String(question||("Investigate "+topic+" in "+label+". Distinguish Scripture, interpretation, and documented evidence. Cite relevant sources and acknowledge gaps."));
      const scope={references:refs,categories:verseTopics[topic]||[],question:prompt,chapter:true};
      chatDraft="";
      open("Discover");
      return investigate(prompt,label,scope);
    }
    function openVerseTopic(reference,topic) {
      if (!reference?.book||!reference?.chapter) return;
      resetJourneyFilters();
      researchState.passage={...reference};
      researchState.query=verseLabel(reference);
      researchState.verseTopic=topic;
      const categories=verseTopics[topic]||[];
      researchState.category=categories.length===1?categories[0]:"";
      open("Research");
    }
    function renderJourneyTimeline(workspace,items,counts) {
      const timeline=make("section",null,workspace);timeline.className="db-history-journey";timeline.id="db-history-journey";
      make("h2","Walk through biblical history",timeline);
      make("p","From the opening biblical narratives to the early Christian world. Dates come from the underlying records; disputed or undated events remain labelled. Illustrations are artistic impressions, not archaeological evidence.",timeline);
      const nav=make("div",null,timeline);nav.className="db-era-nav";nav.setAttribute("aria-label","Jump to an era");
      const track=make("div",null,timeline);track.className="db-era-track";
      historyEras.forEach(era=>{
        const events=eraEvents(era,items);if(!events.length)return;
        button(nav,era.title,()=>{const target=document.getElementById("db-era-"+era.id);target?.scrollIntoView({block:"start"});target?.querySelector("summary")?.focus({preventScroll:true});});
        const details=make("details",null,track);details.id="db-era-"+era.id;details.className="db-era-card";details.open=researchState.expandedEras.has(era.id);
        details.addEventListener("toggle",()=>{if(details.open)researchState.expandedEras.add(era.id);else researchState.expandedEras.delete(era.id);});
        const summary=make("summary",null,details);journeyArt(summary,era);
        const intro=make("div",null,summary);intro.className="db-era-intro";
        make("small",era.period,intro);make("h3",era.title,intro);make("p",era.description,intro);
        make("span",events.length+" timeline records · Open era",intro).className="db-era-cta";
        const body=make("div",null,details);body.className="db-era-body";
        button(body,"Explore research connected to this era →",()=>{resetJourneyFilters();researchState.era=era.id;researchState.jumpToResults=true;render();}).className="dbn-primary";
        const list=make("div",null,body);list.className="db-era-events";
        events.forEach(item=>{const row=make("article",null,list);make("small",item.date||"Date not specified",row);make("h4",item.title,row);button(row,"Inspect event →",()=>openResearchRecord(item.id)).setAttribute("aria-label","Inspect "+item.title);});
      });
    }
    function renderPassageJourney(parent,items,counts) {
      const ref=researchState.passage,text=ref.book+" "+ref.chapter+(ref.verse?":"+ref.verse:"");
      const exact=parseResearchRange(text,counts),chapter=parseResearchRange(ref.book+" "+ref.chapter,counts);
      const connected=items.filter(item=>recordRanges(item,counts).some(r=>exact&&researchRangeOverlap(exact,r)));
      const broader=items.filter(item=>!connected.includes(item)&&recordRanges(item,counts).some(r=>chapter&&researchRangeOverlap(chapter,r)));
      const eras=historyEras.filter(era=>eraEvents(era,items).some(event=>recordRanges(event,counts).some(r=>chapter&&researchRangeOverlap(chapter,r))));
      const banner=make("header",null,parent);banner.className="db-passage-journey";if(eras.length)journeyArt(banner,eras[0]);
      const info=make("div",null,banner);info.className="db-passage-journey-copy";
      make("small","Your Scripture journey",info);make("h1",text,info);make("p",connected.length+" linked records · "+broader.length+" additional chapter connections",info);
      if (researchState.verseTopic) {
        make("h2",researchState.verseTopic,info);
        const scope={references:[ref],categories:verseTopics[researchState.verseTopic]||[]};
        const direct=scopedVerseRecords(items,scope,counts);
        const chapterMatches=scopedVerseRecords(items,{...scope,chapter:true},counts);
        make("p",direct.length ? direct.length+" records with overlapping Scripture references in this subject." : chapterMatches.length ? "No verse-specific match. Showing broader chapter connections, not direct evidence for this verse." : "No indexed connections for this subject.",info);
      }
      make("p",eras.length?"Timeline connections: "+eras.map(era=>era.title).join(" · "):"No explicit timeline-event connection is indexed for this chapter. Explore its textual research below.",info);
      const actions=make("div",null,info);actions.className="db-research-actions";
      button(actions,"← Return to Scripture",()=>openScripture(ref,{openResearch:true}));
      button(actions,"Ask Navigator about "+(researchState.verseTopic||"this passage"),()=>investigatePassage(ref,researchState.verseTopic||"this passage"));
      button(actions,"Study this passage",()=>{researchState.verseTopic=null;researchState.collectionPeriod="";researchState.collectionExpanded.clear();researchState.collectionLimits.clear();researchState.query=text;researchState.category="";researchState.limit=18;render();});
      button(actions,"Explore whole chapter",()=>{researchState.verseTopic=null;researchState.collectionPeriod="";researchState.collectionExpanded.clear();researchState.collectionLimits.clear();researchState.query=ref.book+" "+ref.chapter;researchState.category="";researchState.limit=18;render();});
      if(researchState.verseTopic && connected.length)button(actions,"Explore all linked subjects",()=>openPassageResearch(ref));
      button(actions,"All history",()=>{resetJourneyFilters();render();window.scrollTo({top:0,behavior:"auto"});});
      make("small","Connections reflect listed Scripture references, not proof of a historical claim. Artwork is illustrative.",info);
      const subjects=make("div",null,parent);subjects.className="db-journey-subjects";
      const groups=new Map();[...connected,...broader].forEach(item=>groups.set(item.category,(groups.get(item.category)||0)+1));
      [...groups].sort((a,b)=>b[1]-a[1]).forEach(([name,count])=>button(subjects,name+" · "+count+" chapter-linked",()=>{researchState.verseTopic=null;researchState.collectionPeriod="";researchState.collectionExpanded.clear();researchState.collectionLimits.clear();researchState.category=name;researchState.query=ref.book+" "+ref.chapter;researchState.limit=18;researchState.jumpToResults=true;render();}));
    }

    function researchWords(value) {
      return normalize(value).match(/[\p{L}\p{N}]+/gu) || [];
    }

    // Parse only explicit, unambiguous references. Broad prose, lists and
    // manuscript coverage descriptions are not silently converted to verses.
    function parseResearchRange(value, counts) {
      const text = String(value || "").trim().replace(/[–—]/g, "-");
      const m = text.match(/^(.+?)\s+(\d+)(?::(\d+))?(?:\s*-\s*(\d+)(?::(\d+))?)?$/);
      if (!m) return null;
      const key = normalize(m[1]) === "psalm" ? "psalms" : normalize(m[1]);
      const book = Object.keys(counts).find(name => normalize(name) === key ||
        (key === "psalms" && normalize(name) === "psalm"));
      if (!book) return null;
      const chapter = Number(m[2]);
      const verse = m[3] ? Number(m[3]) : null;
      let endChapter = chapter;
      let endVerse = verse || Infinity;
      if (m[4]) {
        if (m[5]) {
          endChapter = Number(m[4]);
          endVerse = Number(m[5]);
        } else if (verse) {
          endVerse = Number(m[4]);
        } else {
          endChapter = Number(m[4]);
        }
      }
      if (chapter < 1 || chapter > counts[book] || endChapter < chapter ||
          endChapter > counts[book] || (verse !== null && verse < 1) ||
          endVerse < 1 || (chapter === endChapter && endVerse < (verse || 1))) return null;
      return { book, chapter, verse, endChapter, endVerse };
    }

    function researchRangeOverlap(a, b) {
      if (a.book !== b.book) return false;
      const after = (c, v, d, w) => c > d || (c === d && v > w);
      return !after(a.chapter, a.verse || 1, b.endChapter, b.endVerse) &&
        !after(b.chapter, b.verse || 1, a.endChapter, a.endVerse);
    }

    function recordRanges(item, counts) {
      return (item.passages || []).flatMap(value => String(value).split(";"))
        .map(value => parseResearchRange(value, counts)).filter(Boolean);
    }

    function checkedVerseTopics(reference, items, counts) {
      const target = parseResearchRange(verseLabel(reference), counts);
      const topics = new Map();
      if (!target) return topics;
      for (const item of items) {
        if (item.sourceReview?.status !== "scope-checked" || !item.sourceReview.scope?.trim()) continue;
        const sources = item.citations.filter(c => c.reviewStatus === "scope-checked" &&
          c.linkKind === "specific source" && c.title && /^https:\/\//i.test(c.url));
        if (!sources.length) continue;
        const matches = item.passages.flatMap(p => p.split(";")).filter(p => {
          const range = parseResearchRange(p, counts);
          return range && researchRangeOverlap(target, range);
        });
        if (!matches.length) continue;
        const exact = matches.find(p => parseResearchRange(p, counts).verse !== null);
        for (const [topic, categories] of Object.entries(verseTopics)) {
          if (!categories.includes(item.category) || topic === "Translation comparison") continue;
          if (!topics.has(topic)) topics.set(topic, []);
          const entries = topics.get(topic);
          const scope = item.sourceReview.scope;
          if (entries.some(e => e.scope === scope && (e.exact || !exact))) continue;
          const previous = entries.findIndex(e => e.scope === scope);
          if (previous >= 0) entries.splice(previous, 1);
          const entry = {title:item.title, scope, sources, match:exact || matches[0], exact:!!exact};
          if (exact) entries.unshift(entry);
          else entries.push(entry);
        }
      }
      return topics;
    }

    function libraryMatches(items, filters, counts) {
      const query = filters.query.trim();
      const range = parseResearchRange(query, counts);
      const terms = [...new Set(researchWords(query).filter(word => !stopWords.has(word)))];
      return items.map(item => {
        if (filters.category && normalize(item.category) !== normalize(filters.category)) return null;
        if (filters.citations === "listed" && !item.citations?.length) return null;
        if (filters.citations === "missing" && item.citations?.length) return null;
        if (filters.trailIds && !filters.trailIds.includes(item.id)) return null;
        if (!query) return { item, score: filters.trailIds ? -filters.trailIds.indexOf(item.id) : (item.citations?.length ? 1 : 0) };
        if (range) {
          return recordRanges(item, counts).some(r => researchRangeOverlap(range, r))
            ? {item, score: 100} : null;
        }
        if (!terms.length) return null;
        let cached = researchWordCache.get(item);
        if (!cached) {
          cached = { title: new Set(researchWords(item.title)),
            words: new Set(researchWords([item.searchText, item.title, item.category].join(" "))) };
          researchWordCache.set(item, cached);
        }
        const { title, words } = cached;
        if (!terms.every(term => words.has(term))) return null;
        return {item, score: terms.reduce((score, term) => score + (title.has(term) ? 12 : 1), 0)
          + (normalize(item.title).includes(normalize(query)) ? 30 : 0)};
      }).filter(Boolean).sort((a, b) => b.score - a.score ||
        (query || !filters.trailIds ? a.item.title.localeCompare(b.item.title) : 0)).map(x => x.item);
    }

    let recordTrail = [];
    let recordOrigin = null;
    function openResearchRecord(id, category = "") {
      const article = content.querySelector(".db-research-article");
      if (!root.hidden && article && currentTab === "Research" && researchState.selected) {
        recordTrail.push({id:researchState.selected, scroll:window.scrollY});
        recordTrail = recordTrail.slice(-20);
      } else {
        recordTrail = [];
        recordOrigin = root.hidden ? (document.querySelector("#sources:not(.hidden)") ? {tab:"Sources",label:"Sources",scroll:window.scrollY} : null) :
          currentTab === "Discover" && !discoveryHome ? {tab:"Discover",label:"search results",id} :
          currentTab === "Notebook" && !studyUI.editor ? {tab:"Notebook",label:"My Studies",scroll:window.scrollY} : null;
      }
      researchState.selected = String(id || "");
      if (!id && category) return openCategory(category);
      if (!document.querySelector(".db-research-article")) researchState.returnScroll = currentTab === "Research" ? window.scrollY : 0;
      open("Research");
    }

    function reopenSavedDiscovery(item) {
      if (item.reference) return openScripture(item.reference);
      const id = item.recordId || item.id;
      if (item.recordId || (id && window.DesertBibleDatabase?.get(id))) return openResearchRecord(id, item.category);
      if (item.category) return openCategory(item.category);
      say("The original research record is unavailable.");
    }

    function saveResearchDiscovery(item, type, note = "") {
      const list = type === "bookmark" ? "bookmarks" : type === "note" ? "notes" : "highlights";
      const old = store[list];
      if (type === "bookmark" && old.some(saved => saved.id === item.id && saved.folder === activeFolder))
        return "Already saved in " + activeFolder + ".";
      if (type === "note" && !note.trim()) return "Write a note first.";
      const entry = {
        id: type === "bookmark" ? item.id : crypto.randomUUID(),
        ...studySource({ ...item, recordId: item.id }), title: item.title, category: item.category,
        text: type === "note" ? note.trim() : item.text || item.description,
        folder: activeFolder, date: new Date().toISOString()
      };
      if (type === "highlight") entry.color = "Yellow";
      if (type === "note") entry.noteType = "Observation";
      store[list] = [entry, ...old];
      if (!persist()) {
        store[list] = old;
        return "Unable to save. Browser storage may be full or blocked.";
      }
      return "Saved in " + activeFolder + ". Find it in My Studies.";
    }

    // Feedback is voluntary. Open a public issue draft without sending personal study data.
    function renderTesterFeedback(parent, item = null) {
      const panel = make("section", null, parent);
      panel.className = "db-research-source";
      make("h3", item ? "Suggest a research correction" : "Help improve DesertBible", panel);
      make("p", item ? "Found an inaccurate description, unsupported claim, or broken source link? Submit the exact claim and a reliable reference." : "Tell us what you tried, what worked, and what was confusing or inaccurate. Specific examples help us improve.", panel);
      const title = item ? "Research correction: " + item.id + " — " + item.title : "Prototype feedback";
      const body = item
        ? "Research record: " + item.id + "\nTitle: " + item.title + "\n\nClaim or link to review:\n\nSuggested correction and source:\n"
        : "What did you try to do?\n\nWhat happened?\n\nWhat would improve the experience?\n\nDevice/browser (optional):\n";
      const target = new URL("https://github.com/0servant0/DesertBible/issues/new");
      target.searchParams.set("title", title);
      target.searchParams.set("body", body);
      const link = make("a", item ? "Open correction form ↗" : "Open feedback form ↗", panel);
      link.href = target.href; link.target = "_blank"; link.rel = "noopener noreferrer";
      make("small", "Opens a public GitHub issue draft. Sign-in may be required. Do not include passwords, private notes or personal information.", panel);
    }

    function renderResearchRecord(item, parent, items) {
      if (store.lastResearch?.id !== item.id) {
        const previous = store.lastResearch;
        store.lastResearch = { id: item.id, title: item.title, category: item.category };
        if (!persist()) store.lastResearch = previous;
      }
      const previous = recordTrail.at(-1);
      const backLabel = previous ? "previous record" : recordOrigin?.label || "research";
      const back = button(parent, "← Back to " + backLabel, () => {
        if (previous) {
          recordTrail.pop();
          researchState.selected = previous.id;
          render();
          requestAnimationFrame(()=>window.scrollTo({top:previous.scroll,behavior:"instant"}));
          return;
        }
        if (recordOrigin) {
          const origin = recordOrigin;
          recordOrigin = null;
          researchState.selected = "";
          if (origin.tab === "Sources") {
            document.querySelector('.db-main-navigation [data-destination="sources"]').click();
            requestAnimationFrame(()=>window.scrollTo({top:origin.scroll,behavior:"instant"}));
            return;
          }
          currentTab = origin.tab;
          render();
          requestAnimationFrame(()=>{
            const result = [...content.querySelectorAll(".db-result-preview")].find(node=>node.dataset.record===origin.id);
            if (result) {
              result.scrollIntoView({block:"center"});
              result.querySelector("button")?.focus({preventScroll:true});
            } else window.scrollTo({top:origin.scroll||0,behavior:"instant"});
          });
          return;
        }
        researchState.selected = "";
        const offset = researchState.returnScroll;
        render();
        if (offset) requestAnimationFrame(() => window.scrollTo({ top: offset, behavior: "auto" }));
      });
      back.className = "db-research-back";
      const article = make("article", null, parent);
      article.className = "db-research-article";
      const eras=eraForRecord(item,items,typeof bibleChapterCounts==="object"?bibleChapterCounts:{});
      if(eras.length){const scene=make("div",null,article);scene.className="db-record-scene";journeyArt(scene,eras[0]);make("small","Timeline connections · "+eras.map(era=>era.title).join(" · ")+" · Artistic illustration",scene);}
      if(researchState.passage){const ref=researchState.passage;button(article,"← Return to "+ref.book+" "+ref.chapter+(ref.verse?":"+ref.verse:""),()=>openScripture(ref,{openResearch:true}));}
      make("small", item.category, article).className = "db-research-kicker";
      const title = make("h1", item.title, article);
      title.tabIndex = -1;
      const meta = make("div", null, article);
      meta.className = "db-research-meta";
      make("span", item.evidenceType || item.kind || "Research record", meta);
      make("span", (item.citations?.length || 0) + " listed citations", meta);
      make("span", item.sourceReview?.status === "scope-checked" ? "Scoped source check · not independently reviewed" : "Not independently reviewed", meta);
      const body = make("div", null, article);
      body.className = "db-research-body";
      if (item.sourceReview?.status === "scope-checked") {
        const review = make("section", null, body); review.className = "db-research-source";
        make("h2", "What the checked sources establish", review);
        make("p", item.sourceReview.scope, review);
        make("small", `Checked ${item.sourceReview.checkedOn} · scoped review, not independent verification of the entire record`, review);
      } else make("p", "This record has not been independently reviewed. Check the sources and limits below.", body);
      const chronology = window.DesertBibleChronology;
      const timing = chronology.classify(item);
      const periodInfo = chronology.periods.find(p => p.id === timing.period);
      const datePanel = make("details", null, body);
      datePanel.className = "db-record-dating";
      make("summary", "Date & historical setting", datePanel);
      make("small", periodInfo.label, datePanel);
      make("p", timing.date || "No historical date is supplied. This record is organized by subject.", datePanel);
      make("small", timing.kind + " · Period placement is an editorial guide, not proof of the date.", datePanel);
      if (timing.check) {
        const checked = make("div", null, datePanel); checked.className = "db-research-source";
        make("strong", "Chronology reference checked", checked);
        make("p", timing.check.scope, checked);
        const link = make("a", timing.check.title + " ↗", checked);
        link.href = timing.check.url; link.target = "_blank"; link.rel = "noopener noreferrer";
        make("small", "Checked " + timing.check.checkedOn + " · date and identification only, not every claim.", checked);
      }
      if (/Theology|Prophecy|Literary analysis|Scholarly commentary/.test(item.category)) {
        make("p", "Reading lens: this subject includes interpretation, commentary or literary analysis. A Scripture connection is not independent historical corroboration.", datePanel);
      }
      const overviewTitle = make("h2", "Overview", body);
      const overview = make("div", null, body); overview.className = "db-record-overview";
      chronology.sections(item.text || item.description).forEach(part => {
        const block=make("section",null,overview);
        if(part.heading)make("h3",part.heading,block);
        make("p",part.text,block).className="db-record-description";
      });

      datePanel.before(overviewTitle,overview);
      const toolkit=make("details",null,body);
      make("summary","Save, highlight or listen",toolkit);
      const tools = make("div", null, toolkit);
      tools.className = "db-research-actions";
      const feedback = make("p", "", body);
      feedback.setAttribute("role", "status");
      const collection = make("label", "Save to ", tools);
      const folder = make("select", null, collection);
      store.folders.forEach(name => {
        const option = make("option", name, folder);
        option.value = name;
      });
      folder.value = activeFolder;
      folder.onchange = () => { activeFolder = folder.value; };
      button(tools, "Bookmark", () => { feedback.textContent = saveResearchDiscovery(item, "bookmark"); });
      button(tools, "Highlight overview", () => { feedback.textContent = saveResearchDiscovery(item, "highlight"); });
      button(tools, "Read aloud", () => speak(item.text || item.description));
      const noteDetails = make("details", null, body);
      make("summary", "Write a personal study note", noteDetails);
      const note = make("textarea", null, noteDetails);
      note.setAttribute("aria-label", "Personal study note");
      note.placeholder = "What did you learn? What questions remain?";
      note.rows = 4;
      const noteFeedback = make("p", "", noteDetails);
      noteFeedback.setAttribute("role", "status");
      button(noteDetails, "Save note", () => {
        const result = saveResearchDiscovery(item, "note", note.value);
        noteFeedback.textContent = result;
        if (result.startsWith("Saved in")) note.value = "";
      });
      const fields = [["Origin & provenance", item.provenance],
        ["Why it matters", item.significance], ["What the evidence cannot establish", item.limitations]];
      fields.forEach(([label, value]) => {
        if (!value && label !== "What the evidence cannot establish") return;
        make("h2", label, body);
        make("p", value || "Specific limitations have not been documented. Do not infer that none exist.", body);
      });

      make("h2", "Sources & citations", body);
      make("p", "These links are supplied by the research record. Their presence does not establish that a source supports every claim.", body);
      (item.citations || []).forEach(source => {
        let url;
        try { url = new URL(source.url); } catch (_) { return; }
        if (url.protocol !== "https:") return;
        const sourceCard = make("div", null, body);
        sourceCard.className = "db-research-source";
        const link = make("a", source.title, sourceCard);
        link.href = url.href; link.target = "_blank"; link.rel = "noopener noreferrer";
        make("small", url.hostname + " · Opens in a new tab", sourceCard);
        make("small", source.reviewStatus === "scope-checked" ? "Specific source checked" : source.linkKind === "general research lead" ? "General research lead — not direct evidence" : "Reference not yet checked", sourceCard);
        if (source.sourceType) make("small", source.sourceType, sourceCard);
      });
      if (!item.citations?.length) make("p", "No individual citation is listed. Treat this as a starting point, not established evidence.", body);

      make("h2", "Scripture connections", body);
      const refs = make("div", null, body);
      refs.className = "db-research-actions";
      const counts = typeof bibleChapterCounts === "object" ? bibleChapterCounts : {};
      (item.passages || []).forEach(value => {
        String(value).split(";").forEach(segment => {
          const reference = parseResearchRange(segment, counts);
          if (reference) button(refs, segment.trim() + " ↗", () => openScripture(reference));
          else make("p", segment.trim(), refs);
        });
      });
      if (!item.passages?.length) make("p", "No specific Scripture connection is documented.", body);
      const ranges = recordRanges(item, counts);
      const related = items.filter(other => other.id !== item.id && other.category !== item.category &&
        recordRanges(other, counts).some(r => ranges.some(a => researchRangeOverlap(a, r))))
        .sort((a, b) => Number(Boolean(b.citations?.length)) - Number(Boolean(a.citations?.length))).slice(0, 6);
      if (related.length) {
        make("h2", "Continue investigating", body);
        make("p", "Records from other subjects with overlapping listed Scripture references. This is a textual connection, not proof of a historical relationship.", body);
        const list = make("div", null, body);
        list.className = "db-research-related";
        related.forEach(other => button(list, other.title + " · " + other.category, () => openResearchRecord(other.id)));
      }
      if (getCategories().some(category => normalize(category.title) === normalize(item.category))) {
        button(body, "Open " + item.category + " workspace", () => openCategoryWorkspace(item.category));
      }
      const end=make("footer",null,article);
      end.className="db-article-end";
      make("small","DesertBible · "+item.category+" · "+item.id,end);
      button(end,"↑ Back to article",()=>{title.focus({preventScroll:true});title.scrollIntoView({block:"center"});});
      button(end,back.textContent,()=>back.click());
      renderTesterFeedback(body, item);
      requestAnimationFrame(() => { if (title.isConnected) title.focus({ preventScroll: true }); });
    }

    function renderResearchLibrary() {
      const workspace = make("section", null, content);
      workspace.className = "db-research-library";
      if (!researchRecords) {
        const waiting = make("p", "Preparing the research index…", workspace);
        waiting.setAttribute("role", "status");
        if (!researchPending) researchPending = buildIndex().then(items => {
          if (!items.length) throw new Error("No research records loaded");
          researchRecords = items;
          return items;
        });
        researchPending.then(() => {
          researchPending = null;
          if (workspace.isConnected && currentTab === "Research") render();
        }).catch(() => {
          researchPending = null;
          if (!workspace.isConnected) return;
          waiting.textContent = "The research index could not be loaded.";
          button(workspace, "Try again", () => render());
          if(researchState.passage) button(workspace,"Investigate this passage in Navigator",()=>investigatePassage(researchState.passage,researchState.verseTopic||"this passage"));
          button(workspace, "Open category workspaces", () => {
            root.hidden = true;
            showView("categories");
          });
        });
        return;
      }
      const items = researchRecords;
      if (researchState.selected) {
        const item = items.find(record => record.id === researchState.selected);
        if (item) { renderResearchRecord(item, workspace, items); return; }
        researchState.selected = "";
        make("p", "The requested research record is no longer available in the index.", workspace);
      }
      const countsForJourney=typeof bibleChapterCounts==="object"?bibleChapterCounts:{};
      if (researchState.passage && researchState.verseTopic) {
        const scope={references:[researchState.passage],categories:verseTopics[researchState.verseTopic]||[]};
        const direct=scopedVerseRecords(items,scope,countsForJourney);
        const chapterMatches=scopedVerseRecords(items,{...scope,chapter:true},countsForJourney);
        if (!chapterMatches.length) {
          const ref=researchState.passage, topic=researchState.verseTopic;
          researchState.verseTopic=null;
          investigatePassage(ref,topic);
          return;
        }
        researchState.verseScopeChapter=!direct.length;
        researchState.query=direct.length?verseLabel(researchState.passage):researchState.passage.book+" "+researchState.passage.chapter;
      }
      if(researchState.passage)renderPassageJourney(workspace,items,countsForJourney);
      const header = make("div", null, workspace);
      header.className = "db-research-hero db-history-hero";header.hidden=Boolean(researchState.passage);
      make("small","Research Library",header).className="db-research-kicker";make("h1", "Journey through the world of Scripture", header);
      make("p","Search for a passage or person, or choose an era to explore events in order.",header);
      const cited = items.filter(item => item.citations?.length).length;
      const stats = make("div", null, header);
      stats.className = "db-research-stats";
      make("span", items.length.toLocaleString() + " indexed records", stats);
      make("span", cited.toLocaleString() + " with listed citations", stats);
      make("span", (items.length - cited).toLocaleString() + " without listed citations", stats);
      make("p", "Coverage varies by passage. Records have not been independently reviewed. Artwork is illustrative.", header).className = "db-research-disclaimer";
      button(header, "Search the collection ↓", () => {
        document.getElementById("db-research-results")?.scrollIntoView({ block: "start" });
        query.focus({ preventScroll: true });
      });

      button(header,"Walk through history ↓",()=>document.getElementById("db-history-journey")?.scrollIntoView({block:"start"}));
      if(!researchState.passage)renderJourneyTimeline(workspace,items,countsForJourney);
      const trails = make("section", null, workspace);trails.hidden=Boolean(researchState.passage);
      make("h2", "Follow an investigation", trails);
      const trailGrid = make("div", null, trails);
      trailGrid.className = "db-research-trails";
      researchTrails.forEach(trail => {
        const count = trail.ids.filter(id => items.some(item => item.id === id)).length;
        if (!count) return;
        const tile = make("article", null, trailGrid);
        make("small", trail.passage, tile);
        make("h3", trail.title, tile);
        make("p", trail.question, tile);
        const action = button(tile, "Explore " + count + " records →", () => {
          resetJourneyFilters();researchState.trail = trail.id;
          researchState.category = "";
          researchState.query = "";
          researchState.citations = "all";
          researchState.limit = 18;
          render();
          requestAnimationFrame(() => document.getElementById("db-research-results")?.scrollIntoView({ block: "start" }));
        });
        action.setAttribute("aria-label", "Explore " + trail.title + ", " + count + " records");
      });

      const searchArea = make("section", null, workspace);
      searchArea.className = "db-research-catalog";
      searchArea.id = "db-research-results";
      make("h2", "Explore the collection", searchArea);
      make("p", "Travel from the earliest dated records to modern discoveries, or explore subjects without a single assignable year. Date ranges are ordered by their earliest listed year; overlapping ranges do not imply precise sequence.", searchArea).className="db-chronology-intro";
      const chronology = window.DesertBibleChronology;
      const collectionGroups = chronology.group(items);
      const controls = make("div", null, searchArea);
      controls.className = "db-research-filters";
      const queryLabel = make("label", "Topic, artifact or Scripture", controls);
      const query = make("input", null, queryLabel);
      query.type = "search";
      query.placeholder = "e.g. Lachish or John 19:16";
      query.value = researchState.query;
      const categories = getCategories();
      const names = [...new Set([...categories.map(c => c.title), ...items.map(item => item.category)])].sort((a,b)=>a.localeCompare(b));
      const categoryLabel = make("label", "Research subject", controls);
      const category = make("select", null, categoryLabel);
      [["", "All subjects"], ...names.map(name => [name, name + " (" +
        items.filter(item => normalize(item.category) === normalize(name)).length + " indexed)"])]
        .forEach(([value, label]) => { const option = make("option", label, category); option.value = value; });
      category.value = researchState.category;
      const periodLabel = make("label", "Historical period", controls);
      const period = make("select", null, periodLabel);
      [["","All periods"],...collectionGroups.map(group=>[group.id,group.title+" ("+group.records.length+")"])].forEach(([value,label])=>{
        const option=make("option",label,period);option.value=value;
      });
      period.value = researchState.collectionPeriod;
      const citationLabel = make("label", "Citation status", controls);
      const citations = make("select", null, citationLabel);
      [["all","All records"],["listed","With listed citations"],["missing","Without listed citations"]].forEach(([value,label]) => {
        const option = make("option", label, citations); option.value = value;
      });
      citations.value = researchState.citations;
      button(controls, "Clear filters", () => {
        resetJourneyFilters();render();
      });
      const activeEra=historyEras.find(era=>era.id===researchState.era);let eraIds;
      if(activeEra){const events=eraEvents(activeEra,items),ranges=events.flatMap(event=>recordRanges(event,countsForJourney));eraIds=items.filter(item=>events.includes(item)||recordRanges(item,countsForJourney).some(a=>ranges.some(r=>researchRangeOverlap(a,r)))).map(item=>item.id);
      const bar=make("div",null,searchArea);bar.className="db-research-trail-active";make("strong",activeEra.title,bar);make("p","Timeline events and records connected by overlapping Scripture references; connections may come from other historical periods.",bar);button(bar,"Exit era",()=>{researchState.era="";render();});}
      const activeTrail = researchTrails.find(trail => trail.id === researchState.trail);
      if (activeTrail) {
        const trailHeader = make("div", null, searchArea);
        trailHeader.className = "db-research-trail-active";
        make("strong", activeTrail.title, trailHeader);
        button(trailHeader, "Read " + activeTrail.passage, () => openScripture(activeTrail.passage));
        button(trailHeader, "Exit investigation", () => { researchState.trail = ""; render(); });
      }
      const shortcuts = make("div", null, searchArea);
      const resultStatus = make("p", "", searchArea);
      resultStatus.setAttribute("role", "status");
      const list = make("div", null, searchArea);
      list.className = "db-chronology-list";

      function draw() {
        shortcuts.replaceChildren();
        if (researchState.category && !researchState.passage) {
          const match = categories.find(c => normalize(c.title) === normalize(researchState.category));
          if (match) {
            make("p", match.description, shortcuts);
            button(shortcuts, "Open specialized workspace →", () => openCategoryWorkspace(match.title));
          }
        }
        const counts = typeof bibleChapterCounts === "object" ? bibleChapterCounts : {};
        const filters = {...researchState, trailIds: activeTrail?.ids || eraIds};
        const scopedIds=researchState.verseTopic?new Set(scopedVerseRecords(items,{references:[researchState.passage],categories:verseTopics[researchState.verseTopic]||[],chapter:researchState.verseScopeChapter},counts).map(item=>item.id)):null;
        const filtered = libraryMatches(items, filters, counts).filter(item=>(!scopedIds||scopedIds.has(item.id))&&(!researchState.collectionPeriod||chronology.classify(item).period===researchState.collectionPeriod));
        const groups = chronology.group(filtered);
        resultStatus.textContent = filtered.length.toLocaleString() + " matching records · " + groups.length + " sections" +
          (parseResearchRange(researchState.query, counts) ? " · explicit Scripture-reference matches" : "");
        list.replaceChildren();
        const filtering=Boolean(researchState.query||researchState.category||researchState.collectionPeriod||researchState.citations!=="all"||activeEra||activeTrail||researchState.passage);
        function renderCard(item,info,grid){
          const tile=make("article",null,grid);tile.className="db-research-record db-chronology-card";
          make("small",item.category,tile).className="db-research-kicker";
          make("p",info.date||"No historical date assigned",tile).className="db-chronology-date";
          make("h3",item.title,tile);
          make("p",chronology.preview(item),tile);
          const metadata=make("div",null,tile);metadata.className="db-research-meta";
          make("span",item.citations?.length?item.citations.length+" listed citations":"No listed citations",metadata);
          make("span",info.check?"Date source checked":item.sourceReview?.status==="scope-checked"?"Scoped source check":"Not independently reviewed",metadata);
          if (researchState.passage)make("span",verseMatchLabel(item,[researchState.passage],counts),metadata);
          if(item.passages?.length)make("span",item.passages[0],metadata);
          const action=button(tile,"Inspect record →",()=>{researchState.collectionExpanded.add(info.period);openResearchRecord(item.id);});
          action.setAttribute("aria-label","Inspect "+item.title);
        }
        groups.forEach((group,index)=>{
          const panel=make("details",null,list);panel.className="db-chronology-era";panel.dataset.period=group.id;
          const summary=make("summary",null,panel);
          const art=journeyArt(summary,group);
          const caption=make("div",null,summary);caption.className="db-chronology-heading";
          make("small",group.label,caption);
          make("h3",group.title,caption);
          make("span",group.records.length+" records",caption);
          make("span","",summary).className="db-chronology-chevron";
          const contents=make("div",null,panel);contents.className="db-chronology-contents";
          make("p",group.description,contents);
          const slots=make("div",null,contents);slots.className="db-chronology-slots";
          let rendered=0,lastSubject="",grid=null;
          const thematic=group.id==="across"||group.id==="undated";
          const show=button(contents,"Show more records",()=>{researchState.collectionLimits.set(group.id,rendered+12);fill();});
          function fill(){
            const target=Math.min(group.records.length,researchState.collectionLimits.get(group.id)||6);
            while(rendered<target){
              const {item,info}=group.records[rendered++];
              if(!grid||(thematic&&lastSubject!==item.category)){
                if(thematic)make("h4",item.category,slots);
                grid=make("div",null,slots);grid.className="db-research-results-grid";
                lastSubject=item.category;
              }
              renderCard(item,info,grid);
            }
            show.hidden=rendered>=group.records.length;
            show.textContent="Show next "+Math.min(12,group.records.length-rendered)+" records · "+rendered+" of "+group.records.length+" shown";
          }
          panel.open=researchState.collectionExpanded.has(group.id)||(filtering&&!researchState.collectionExpanded.size)||(!filtering&&!researchState.collectionExpanded.size&&index===0);
          if(panel.open)fill();
          panel.addEventListener("toggle",()=>{if(!panel.isConnected)return;if(panel.open){researchState.collectionExpanded.add(group.id);fill();}else researchState.collectionExpanded.delete(group.id);});
        });
        if(!filtered.length){
          make("p","No indexed records match these filters. Clear a filter or broaden the search.",list);
          if(researchState.passage)button(list,"Investigate with Navigator",()=>investigatePassage(researchState.passage,researchState.verseTopic||researchState.category||"this passage"));
        }
      }
      function updateFilters() {
        if (researchState.query!==query.value||researchState.category!==category.value) researchState.verseTopic = null;
        researchState.query = query.value;
        researchState.category = category.value;
        researchState.citations = citations.value;
        researchState.collectionPeriod = period.value;
        researchState.collectionExpanded.clear();
        researchState.collectionLimits.clear();
        researchState.limit = 18;
        draw();
      }
      let timer;
      query.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(updateFilters, 150); });
      category.onchange = citations.onchange = period.onchange = () => { clearTimeout(timer); updateFilters(); };
      draw();
      if(researchState.passage)renderJourneyTimeline(workspace,items,countsForJourney);
      if (researchState.jumpToResults) {
        researchState.jumpToResults = false;
        requestAnimationFrame(() => { if (searchArea.isConnected) searchArea.scrollIntoView({ block: "start" }); });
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
        button(content,"Start a search",()=>open("Discover"));
      }
    }


    // Personal study workspace. Existing v2 data remains in the same storage key.
    const studyUI = { folder: "", type: "all", query: "", sort: "recent", editor: null, limit: 24, day: "" };
    const noteTypes = ["Observation", "Question", "Interpretation", "Reflection", "Source excerpt", "AI answer (unverified)"];
    const studyLists = ["notes", "bookmarks", "highlights", "flashcards"];

    function studySource(source = {}) {
      const result = {};
      for (const key of ["recordId", "category", "verseText", "origin"]) {
        if (typeof source[key] === "string") result[key] = source[key];
      }
      if (source.reference && typeof source.reference === "object") result.reference = { ...source.reference };
      if (Array.isArray(source.citations)) result.citations = source.citations.map(c => ({ title: c.title, url: c.url }));
      if (source.noteType === "AI answer (unverified)") result.origin = "AI answer — not independently verified";
      else if (source.noteType === "Source excerpt") result.origin = "Research excerpt — not independently reviewed";
      return result;
    }

    function commitStudyPatch(patch, nextFolder = activeFolder) {
      const previous = store;
      const oldFolder = activeFolder;
      store = { ...store, ...patch };
      activeFolder = nextFolder;
      if (!persist()) { store = previous; activeFolder = oldFolder; return false; }
      document.dispatchEvent(new Event("db-passage-discoveries-changed"));
      return true;
    }

    function getStudyEntries() {
      return ["notes", "bookmarks", "highlights"].flatMap(kind =>
        store[kind].map(item => ({ kind, item })));
    }

    function studyMatches(entries, state) {
      const words = normalize(state.query).split(/\s+/).filter(Boolean);
      const date = item => Date.parse(item.updated || item.date || "") || 0;
      return entries.filter(({ kind, item }) => {
        if (state.folder && item.folder !== state.folder) return false;
        if (state.day && ![item.date,item.updated].some(value=>value&&journalDay(value)===state.day)) return false;
        if (state.type === "questions" && !(kind === "notes" && item.noteType === "Question" && !item.resolved)) return false;
        if (!["all", "questions"].includes(state.type) && kind !== state.type) return false;
        const ref = item.reference || {};
        const haystack = normalize([item.title, item.text, item.folder, item.category, item.noteType,
          ref.book, ref.chapter, ref.verse, ref.translation].join(" "));
        return words.every(word => haystack.includes(word));
      }).sort((a,b) => Number(Boolean(b.item.pinned)) - Number(Boolean(a.item.pinned)) ||
        (state.sort === "title" ? String(a.item.title || "").localeCompare(String(b.item.title || "")) :
          state.sort === "oldest" ? date(a.item) - date(b.item) : date(b.item) - date(a.item)));
    }

    function dueStudyCards(now = Date.now()) {
      return store.flashcards.filter(item => !Number.isFinite(Date.parse(item.nextReview)) || Date.parse(item.nextReview) <= now);
    }

    function rateStudyCard(item, remembered, now = Date.now()) {
      const interval = remembered ? Math.min(30, Math.max(1, (Number(item.interval) || 0) * 2)) : 0;
      const next = { ...item, reviewed: (Number(item.reviewed) || 0) + 1,
        correct: (Number(item.correct) || 0) + Number(remembered), interval,
        nextReview: new Date(now + (remembered ? interval * 86400000 : 600000)).toISOString(), lastReviewed: new Date(now).toISOString() };
      return commitStudyPatch({ flashcards: store.flashcards.map(card => card === item ? next : card), journalActivity: journalActivityPatch("review",now) });
    }


    // Journal activity is local, derived from real actions, and included in backup.
    function journalDay(date = new Date()) {
      if (date === null || date === "") return "";
      const d = new Date(date);
      if (!Number.isFinite(d.getTime())) return "";
      return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
    }
    function cleanJournalActivity(value) {
      if(!value || typeof value!=="object" || Array.isArray(value)) return {};
      const entries=Object.entries(value).filter(([key,v])=>/^\d{4}-\d{2}-\d{2}$/.test(key)&&v&&typeof v==="object"&&!Array.isArray(v)).sort(([a],[b])=>b.localeCompare(a)).slice(0,366);
      return Object.fromEntries(entries.map(([key,v])=>[key,{write:v.write===true,review:v.review===true,quiz:v.quiz===true,match:v.match===true}]));
    }
    function journalActivityPatch(kind, now=Date.now()) {
      const log=cleanJournalActivity(store.journalActivity),day=journalDay(now);
      log[day]={...log[day],[kind]:true};
      return cleanJournalActivity(log);
    }
    function journalDayState(day) {
      const logged=cleanJournalActivity(store.journalActivity)[day]||{};
      const entries=getStudyEntries().filter(({item})=>[item.date,item.updated].some(value=>value&&journalDay(value)===day));
      return {write:logged.write||entries.some(({kind})=>kind==="notes"),review:logged.review||store.flashcards.some(card=>card.lastReviewed&&journalDay(card.lastReviewed)===day),
        quiz:Boolean(logged.quiz||logged.match),entries:entries.length};
    }
    const journalPrompts=[
      ["Notice the details","What stands out in today's Scripture? What does the passage actually say?"],
      ["A question worth asking","Write one question you want to investigate, and what evidence would help answer it."],
      ["Faith in daily life","How might today's reading shape your actions? Distinguish your reflection from the meaning of the text."],
      ["Follow the evidence","What source did you discover, and what does it establish or leave uncertain?"],
      ["Connect the passages","Which other Scripture comes to mind? Write down the connection and examine its context."],
      ["A moment of gratitude","What are you grateful for today, and which passage encouraged you?"],
      ["Look back and grow","What have you learned recently? What do you still want to understand?"]
    ];
    function newJournalNote(prompt=null) {
      const folder=studyUI.folder||activeFolder;
      studyUI.editor={item:null,draft:{id:crypto.randomUUID(),title:prompt?prompt[0]:"",text:"",noteType:prompt?"Reflection":"Observation",folder,...(prompt?{journalPrompt:prompt[1]}:{})}};
      render();window.scrollTo({top:0,behavior:"auto"});
    }
    function journalPromptFor(date=new Date()) {
      return journalPrompts[date.getDay()];
    }
    function renderJournalHome(workspace) {
      const today=journalDay(),state=journalDayState(today),prompt=journalPromptFor();
      const grid=make("div",null,workspace);grid.className="ms-journal-desk";
      const page=make("section",null,grid);page.className="ms-journal-page";
      make("small",new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"}),page);
      make("h2","A little time with the Word",page);
      make("h3",prompt[0],page);make("p",prompt[1],page);
      button(page,"Write today's reflection →",()=>newJournalNote(prompt)).className="ms-journal-write";
      const steps=make("div",null,page);steps.className="ms-journal-habits";
      [["Write a note",state.write,()=>newJournalNote()],["Review a flashcard",state.review,()=>open("Learning")],["Play a study quiz",state.quiz,()=>open("Learning")]].forEach(([label,done,action])=>{
        const b=button(steps,(done?"✓ ":"○ ")+label,action);b.dataset.done=String(Boolean(done));b.setAttribute("aria-label",label+(done?", completed today":", not completed today"));
      });
      const calendar=make("section",null,grid);calendar.className="ms-journal-week ms-card";
      make("h2","Your week",calendar);make("p","Each marked day is a real study activity.",calendar);
      const days=make("div",null,calendar);days.className="ms-week-days";
      for(let i=6;i>=0;i--){
        const d=new Date();d.setDate(d.getDate()-i);const key=journalDay(d),activity=journalDayState(key);
        const active=Boolean(activity.write||activity.review||activity.quiz||activity.entries);
        const b=button(days,"",()=>{studyUI.day=studyUI.day===key?"":key;studyUI.type="all";studyUI.folder="";studyUI.query="";studyUI.limit=24;render();requestAnimationFrame(()=>document.getElementById("ms-saved-pages")?.scrollIntoView({block:"start"}));});
        b.dataset.active=String(active);b.dataset.today=String(i===0);b.setAttribute("aria-pressed",String(studyUI.day===key));
        b.setAttribute("aria-label",d.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"})+(active?", activity recorded":", no activity recorded")+", filter saved studies");
        make("small",d.toLocaleDateString(undefined,{weekday:"short"}),b);make("strong",String(d.getDate()),b);make("span",active?"✦":"·",b).setAttribute("aria-hidden","true");
      }
      make("p",[state.write,state.review,state.quiz].filter(Boolean).length+" of 3 study activities completed today",calendar);
      const progress=make("progress",null,calendar);progress.max=3;progress.value=[state.write,state.review,state.quiz].filter(Boolean).length;progress.setAttribute("aria-label","Today's study activities");
      const actions=make("div",null,calendar);actions.className="ms-actions";
      button(actions,dueStudyCards().length+" flashcards due",()=>open("Learning")).className="dbn-primary";
      button(actions,"Play & review →",()=>open("Learning"));
    }
    const journalQuiz=[
      {q:"When you read a verse, what is a good first step?",a:["Read its surrounding passage","Assume the first interpretation is correct","Ignore literary context"],correct:0,why:"The surrounding passage helps you understand who is speaking, what is happening, and how the verse functions."},
      {q:"A research record lists a source. What should you do before relying on the claim?",a:["Treat its presence as proof","Check what the source actually supports","Ignore the source if it is old"],correct:1,why:"A citation is a starting point. Investigate the source, its scope, and its limitations."},
      {q:"Two translations use different English words. What is a useful next step?",a:["Assume one is always wrong","Combine both words into a new meaning","Compare context and original-language usage"],correct:2,why:"Translation choices require attention to grammar, context and usage, not just matching English words."},
      {q:"How should you record a personal spiritual reflection?",a:["Label it as reflection or interpretation","Treat it as independent historical evidence","Remove the passage it came from"],correct:0,why:"A personal reflection can be meaningful without being an established historical or textual claim."},
      {q:"An archaeological find has limited evidence. What is the careful conclusion?",a:["It proves every detail of a related narrative","It tells us nothing at all","State what it supports and what it does not"],correct:2,why:"A find's evidential scope depends on its provenance and context. Avoid claiming more than it supports."},
      {q:"What is active recall?",a:["Rereading without testing yourself","Trying to retrieve an answer before revealing it","Memorizing only a card's appearance"],correct:1,why:"Try to retrieve the idea first, then compare it with your saved answer and review it again if needed."}
    ];
    function renderJournalQuiz(parent) {
      const box=make("section",null,parent);box.className="ms-card ms-quiz";box.id="ms-quiz";
      make("h2","Little research challenge",box);make("p","Three questions about reading and investigating Scripture thoughtfully.",box);
      const stage=make("div",null,box);let cursor=0,score=0;
      const offset=(new Date().getDay()*3)%journalQuiz.length;
      const questions=Array.from({length:3},(_,i)=>journalQuiz[(offset+i)%journalQuiz.length]);
      function draw(){
        stage.replaceChildren();
        if(cursor===questions.length){
          make("h3",score+" of "+questions.length+" correct",stage);
          make("p","Review your understanding and try again whenever you like. This is practice, not a measure of faith or scholarship.",stage);
          const saved=commitStudyPatch({journalActivity:journalActivityPatch("quiz")});
          make("p",saved?"Today's challenge is recorded.":"Activity could not be saved.",stage).setAttribute("role","status");
          button(stage,"Play again",()=>{cursor=score=0;draw();});return;
        }
        const q=questions[cursor];make("small","Question "+(cursor+1)+" of "+questions.length,stage);make("h3",q.q,stage).tabIndex=-1;
        const options=make("div",null,stage);options.className="ms-quiz-options";
        const feedback=make("p","",stage);feedback.setAttribute("role","status");
        const next=button(stage,"Next question →",()=>{cursor++;draw();stage.querySelector("h3")?.focus({preventScroll:true});});next.hidden=true;
        q.a.forEach((answer,i)=>button(options,answer,()=>{
          if(!next.hidden)return;
          if(i===q.correct)score++;
          [...options.children].forEach((b,j)=>{b.disabled=true;b.dataset.result=j===q.correct?"correct":j===i?"incorrect":"";});
          feedback.textContent=(i===q.correct?"Nice work! ":"Not quite. ")+q.why;next.hidden=false;next.focus();
        }));
      }
      button(stage,"Start challenge",draw).className="dbn-primary";
    }
    // Answer matching uses only distinct user-authored cards; no generated facts.
    function matchDeck(cards) {
      const answers=new Set(),questions=new Set();
      return cards.filter(c=>{
        const q=normalize(c.question),a=normalize(c.answer);
        if(!q||!a||answers.has(a)||questions.has(q))return false;
        answers.add(a);questions.add(q);return true;
      });
    }
    function renderJournalMatch(parent) {
      const box=make("section",null,parent);box.className="ms-card ms-match";
      make("h2","Match your memories",box);make("p","Match your own flashcard questions with their saved answers. Personal answers are not independently verified.",box);
      const stage=make("div",null,box),deck=matchDeck(store.flashcards);
      if(deck.length<3){make("p","Create three cards with different questions and answers to unlock this activity.",stage);button(stage,"Create a flashcard",()=>document.getElementById("ms-flashcard-manager")?.scrollIntoView({block:"start"}));return;}
      function shuffle(array){const result=[...array];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
      function start(){
        stage.replaceChildren();const selected=shuffle(deck).slice(0,3),answers=shuffle(selected);
        let choice=null,solved=new Set();
        const status=make("p","Choose a question, then its answer.",stage);status.setAttribute("role","status");
        const columns=make("div",null,stage);columns.className="ms-match-columns";
        const left=make("div",null,columns),right=make("div",null,columns);make("strong","Questions",left);make("strong","Answers",right);
        const qs=new Map(),as=new Map();
        selected.forEach(card=>{const b=button(left,card.question,()=>{choice=card;qs.forEach((btn,c)=>btn.setAttribute("aria-pressed",String(c===card)));status.textContent="Now choose its matching answer.";});b.setAttribute("aria-pressed","false");qs.set(card,b);});
        answers.forEach(card=>{const b=button(right,card.answer,()=>{
          if(!choice){status.textContent="Choose a question first.";return;}
          if(choice!==card){status.textContent="Not a match. Try another answer.";return;}
          solved.add(card);qs.get(card).disabled=true;qs.get(card).dataset.result="correct";qs.get(card).setAttribute("aria-pressed","false");b.disabled=true;b.dataset.result="correct";choice=null;
          status.textContent=solved.size+" of 3 matched!";
          if(solved.size===3){const ok=commitStudyPatch({journalActivity:journalActivityPatch("match")});status.textContent="All three matched! "+(ok?"Today's activity is saved.":"Activity could not be saved.");button(stage,"Play another round",start);}
        });as.set(card,b);});
      }
      button(stage,"Start matching",start).className="dbn-primary";
    }

    function updateCollection(oldName, newName, question = "") {
      const name = String(newName || "").trim();
      if (!name || name.length > 80 || normalize(name) === "all collections") return "Choose a collection name of 1–80 characters.";
      if (oldName === "General" && name !== "General") return "General cannot be renamed.";
      if (store.folders.some(folder => folder !== oldName && normalize(folder) === normalize(name))) return "A collection with that name already exists.";
      if (oldName && !store.folders.includes(oldName)) return "This collection no longer exists.";
      const details = (store.collectionDetails || []).filter(item => item.name !== oldName && item.name !== name);
      details.push({ name, question: String(question || "").trim().slice(0, 1000) });
      const patch = { folders: oldName ? store.folders.map(folder => folder === oldName ? name : folder) : [...store.folders, name],
        collectionDetails: details };
      if (oldName && oldName !== name) studyLists.forEach(list => {
        patch[list] = store[list].map(item => item.folder === oldName ? { ...item, folder: name } : item);
      });
      if (!commitStudyPatch(patch, name)) return "Could not save this collection.";
      return "";
    }

    function removeCollection(name) {
      if (name === "General" || !store.folders.includes(name)) return false;
      const patch = { folders: store.folders.filter(folder => folder !== name),
        collectionDetails: (store.collectionDetails || []).filter(item => item.name !== name) };
      // Preserve every discovery, even if General already contains a copy.
      studyLists.forEach(list => { patch[list] = store[list].map(item => item.folder === name ? { ...item, folder: "General" } : item); });
      return commitStudyPatch(patch, activeFolder === name ? "General" : activeFolder);
    }

    function studyReadingPosition() {
      try {
        const value = JSON.parse(localStorage.getItem("DesertBible.Study.v1") || "{}").lastPassage;
        if (value && typeof value.book === "string" && Number.isInteger(value.chapter) && value.chapter > 0) return value;
      } catch (_) {}
      return null;
    }

    function referenceLabel(ref) {
      return ref.book + " " + ref.chapter + (ref.verse ? ":" + ref.verse : "") + (ref.translation ? " · " + ref.translation : "");
    }

    function exportStudyText(folder = "") {
      const lines = ["DesertBible — Study notebook", folder || "All collections", "Personal notes and saved material; research claims are not automatically verified.", ""];
      getStudyEntries().filter(({item}) => !folder || item.folder === folder).forEach(({kind,item}) => {
        lines.push((kind === "notes" ? item.noteType || "Note" : kind === "bookmarks" ? "Bookmark" : "Highlight") + ": " + (item.title || "Untitled"),
          "Collection: " + (item.folder || "General"));
        if (item.origin) lines.push(item.origin);
        if (item.reference) lines.push("Scripture: " + referenceLabel(item.reference));
        if (item.verseText) lines.push("Saved verse: " + item.verseText);
        lines.push(item.text || item.description || "");
        const record = item.recordId ? window.DesertBibleDatabase?.get(item.recordId) : window.DesertBibleDatabase?.get(item.id);
        if (item.recordId || record) lines.push("Research record ID: " + (item.recordId || record.id));
        const citations = item.citations?.length ? item.citations : record?.citations || [];
        citations.forEach(source => lines.push("Listed source: " + source.title + " — " + source.url));
        lines.push("", "----------------", "");
      });
      return lines.join("\n");
    }

    function renderStudyReview(parent) {
      const review = make("section", null, parent);
      review.className = "ms-card ms-review";
      const status = make("p", "", review);
      status.setAttribute("role", "status");
      const area = make("div", null, review);
      let session = 0, practiceAll=false, practiced=new Set();
      function draw() {
        area.replaceChildren();
        const due = practiceAll?store.flashcards.filter(card=>!practiced.has(card.id)):dueStudyCards();
        make("h2", practiceAll?"Practice your deck":"Recall practice", area);
        if (!due.length) {
          make("p", session ? session + " reviewed. You're caught up for now." :
            "No flashcards are due. Create one from your notes or saved discoveries.", area);
          if(store.flashcards.length)button(area,practiceAll?"Practice again":"Practice any card",()=>{practiceAll=true;practiced=new Set();session=0;draw();});
          if (currentTab !== "Learning") button(area, "Manage flashcards", () => open("Learning"));
          return;
        }
        make("p", due.length + (practiceAll?" remaining · Extra practice does not change due dates · ":" due · ") + session + " reviewed this session", area);
        const item = due[0];
        const face=make("div",null,area);face.className="ms-flash-face";make("small","Recall before revealing",face);
        const question = make("h3", item.question, face);question.tabIndex=-1;
        question.className = "ms-review-question";
        const answer = make("p", item.answer, face);
        answer.hidden = true;
        answer.className = "ms-review-answer";
        const controls = make("div", null, area);
        controls.className = "ms-actions";
        const recall = button(controls, "Reveal answer", () => {
          answer.hidden = false;face.classList.add("ms-flash-revealed");
          recall.hidden = true;
          again.hidden = remembered.hidden = false;
          again.focus();
        });
        function rate(value) {
          if (practiceAll) {if(!commitStudyPatch({journalActivity:journalActivityPatch("review")})){status.textContent="Could not save practice.";return;}practiced.add(item.id);status.textContent=value?"Remembered!":"Keep practicing this card.";} else {if(!rateStudyCard(item,value)){status.textContent="Could not save review. Try again.";return;}status.textContent=value?"Scheduled for a later review.":"Scheduled again in ten minutes.";}
          session++;
          draw();area.querySelector(".ms-review-question")?.focus({preventScroll:true});
        }
        const again = button(controls, "Review again", () => rate(false));
        const remembered = button(controls, "I remembered", () => rate(true));
        again.hidden = remembered.hidden = true;
        if (item.reference || item.recordId) button(area, "Inspect original source", () => reopenSavedDiscovery(item));
      }
      draw();
    }

    function renderFlashcardEditor(parent, source = {}, folder = activeFolder, onSaved = () => {}) {
      const box = make("div", null, parent);
      box.className = "ms-card ms-flashcard-editor";
      make("h3", "Create a recall card", box);
      const q = input(box, "Question");
      const label = make("label", "Answer", box);
      const a = make("textarea", null, label);
      a.setAttribute("aria-label", "Recall answer");
      a.rows = 4;
      a.value = source.text || source.verseText || "";
      const status = make("p", "", box);
      status.setAttribute("role", "status");
      button(box, "Save flashcard", () => {
        if (!q.value.trim() || !a.value.trim()) { status.textContent = "Enter a question and an answer."; return; }
        if (createFlashcard(q.value, a.value, source, folder)) { box.remove(); onSaved(); }
        else status.textContent = "Could not save the flashcard.";
      });
      button(box, "Cancel", () => box.remove());
      q.focus();
      return box;
    }

    function renderStudyEditor(workspace) {
      const state = studyUI.editor;
      const draft = state.draft;
      if (!noteTypes.includes(draft.noteType)) draft.noteType = "Observation";
      const panel = make("article", null, workspace); panel.className = "ms-card ms-editor";
      make("small",new Date(draft.date||Date.now()).toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric",year:"numeric"}),panel).className="ms-note-date";
      make("h2", state.item ? "Edit journal page" : "A new journal page", panel);
      if(draft.journalPrompt)make("p",draft.journalPrompt,panel).className="ms-writing-prompt";
      if (draft.origin) make("p", draft.origin, panel).className = "ms-origin";
      if (draft.reference) make("p", referenceLabel(draft.reference), panel).className = "ms-origin";
      if (draft.verseText) make("blockquote", draft.verseText, panel);
      if (draft.reference || draft.recordId) button(panel, "Open original source", () => reopenSavedDiscovery(draft));
      const titleLabel = make("label", "Title", panel);
      const title = make("input", null, titleLabel);
      title.value = draft.title || "";
      const controls = make("div", null, panel); controls.className = "ms-toolbar";
      const typeLabel = make("label", "Note type", controls);
      select(typeLabel, noteTypes, draft.noteType || "Observation", value => { draft.noteType = value; questionState.hidden = value !== "Question"; dirty(); });
      const folderLabel = make("label", "Collection", controls);
      if (!store.folders.includes(draft.folder)) draft.folder = "General";
      select(folderLabel, store.folders, draft.folder, value => { draft.folder = value; dirty(); });
      const textLabel = make("label", "Your study", panel);
      const text = make("textarea", null, textLabel);
      text.value = draft.text || "";
      text.rows = 11;
      text.placeholder = "What does the passage say? What supports your interpretation? What remains uncertain?";
      const counter=make("small","",panel);counter.className="ms-word-count";
      function updateCounter(){counter.textContent=(text.value.trim()?text.value.trim().split(/\s+/).length:0)+" words";}
      updateCounter();
      const feedback = make("p", state.item ? "Saved version available." : "Draft — save to keep this note.", panel);
      feedback.setAttribute("role", "status");
      function dirty() { state.dirty = true; feedback.textContent = "Unsaved changes."; }
      title.oninput = () => { draft.title = title.value; dirty(); };
      text.oninput = () => { draft.text = text.value; updateCounter(); dirty(); };
      const actions = make("div", null, panel); actions.className = "ms-actions";
      function saveNote() {
        if (!(draft.title || "").trim() && !(draft.text || "").trim()) { feedback.textContent = "Write a title or note first."; return; }
        const now = new Date().toISOString();
        const next = { ...draft, title: String(draft.title || "").trim() || "Untitled note", text: draft.text || "",
          date: draft.date || now, updated: now };
        const original = state.item;
        const notes = original ? store.notes.map(item => item === original ? next : item) : [next, ...store.notes];
        if (original && !store.notes.includes(original)) { feedback.textContent = "This note was changed elsewhere. Return to your studies and reopen it."; return; }
        if (!commitStudyPatch({ notes, journalActivity:journalActivityPatch("write") }, next.folder)) { feedback.textContent = "Unable to save. Your draft is still here."; return; }
        state.item = next; Object.assign(draft, next); state.dirty = false;
        feedback.textContent = "✓ Journal page saved to " + next.folder + ".";
        feedback.classList.add("ms-save-success");
        title.value = next.title;
      }
      button(actions, "Save note", saveNote).className = "dbn-primary";
      button(actions, "Back to studies", () => {
        if (state.dirty && !confirm("Discard unsaved changes?")) return;
        studyUI.editor = null; render();
      });
      if (state.item) button(actions, "Read aloud", () => speak(text.value));
      button(actions,"Create flashcard from note",()=>{if(!state.item||state.dirty){feedback.textContent="Save the journal page first.";return;}if(!panel.querySelector(".ms-flashcard-editor"))renderFlashcardEditor(panel,state.item,state.item.folder,()=>{feedback.textContent="Flashcard saved. Find it in the learning room.";});});
      const questionState = make("label", "Question resolved", panel);
      questionState.className = "ms-question-state";
      questionState.hidden = draft.noteType !== "Question";
      const check = make("input", null, questionState); check.type = "checkbox"; check.checked = Boolean(draft.resolved);
      check.onchange = () => { draft.resolved = check.checked; dirty(); };
      panel.addEventListener("keydown", event => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
          event.preventDefault(); saveNote();
        }
      });
      requestAnimationFrame(() => { if (title.isConnected) title.focus({ preventScroll: true }); });
    }

    function renderNotebook() {
      const workspace = make("section", null, content);
      workspace.id = "dbMyStudies";
      if (studyUI.editor) { renderStudyEditor(workspace); return; }
      const header = make("header", null, workspace); header.className = "ms-hero";
      make("small","Your private study journal",header).className="ms-hero-kicker";
      make("h1", "My Studies", header);
      make("p", "Write a note, return to a saved passage, or review your flashcards.", header);
      const heroActions = make("div", null, header); heroActions.className = "ms-actions";
      button(heroActions, "+ New note", () => newJournalNote()).className = "dbn-primary";
      button(heroActions, "Explore research", () => open("Research"));
      button(heroActions, dueStudyCards().length ? "Review " + dueStudyCards().length + " due cards" : "Manage flashcards", () => open("Learning"));
      const metrics = make("div", null, workspace); metrics.className = "ms-stats ms-opening-metrics"; metrics.id = "ms-study-overview";
      button(header, "Your study journal ↓", () => metrics.scrollIntoView({block:"start"})).className = "db-opening-scroll";
      [["notes", "Notes", store.notes.length], ["bookmarks", "Bookmarks", store.bookmarks.length],
        ["highlights", "Highlights", store.highlights.length], ["questions", "Open questions", store.notes.filter(item => item.noteType === "Question" && !item.resolved).length]]
        .forEach(([type, label, count]) => {
          const b = button(metrics, "", () => { studyUI.type = type; studyUI.folder = ""; studyUI.query = ""; studyUI.day=""; studyUI.limit = 24; render();requestAnimationFrame(()=>document.getElementById("ms-saved-pages")?.scrollIntoView({block:"start"})); });
          make("strong", String(count), b); make("span", label, b);
        });

      renderJournalHome(workspace);
      const resume = make("div", null, workspace); resume.className = "ms-resume";
      const reading = studyReadingPosition();
      if (reading) {
        const tile = make("article", null, resume); tile.className = "ms-card";
        make("h2", "Continue reading", tile);
        make("p", referenceLabel(reading), tile);
        button(tile, "Resume Scripture →", () => openScripture(reading, { openResearch: false }));
      }
      if (store.lastResearch?.id) {
        const tile = make("article", null, resume); tile.className = "ms-card";
        make("h2", "Last research record", tile); make("p", store.lastResearch.title, tile);
        button(tile, "Return to research →", () => openResearchRecord(store.lastResearch.id, store.lastResearch.category));
      }
      if (store.history[0]?.query) {
        const tile = make("article", null, resume); tile.className = "ms-card";
        make("h2", "Recent investigation", tile); make("p", store.history[0].query, tile);
        button(tile, "Continue investigation →", () => search(store.history[0].query));
      }
      if (!resume.children.length) resume.hidden = true;

      const layout = make("div", null, workspace); layout.className = "ms-layout";
      const sidebar = make("aside", null, layout); sidebar.className = "ms-card ms-collections";
      make("h2", "Collections", sidebar);
      const collectionNav = make("div", null, sidebar); collectionNav.className = "ms-collection-list";
      function selectFolder(name) {
        if (name && !commitStudyPatch({}, name)) return;
        studyUI.folder = name; studyUI.limit = 24; render();
      }
      const all = button(collectionNav, "All collections", () => selectFolder(""));
      all.setAttribute("aria-pressed", String(!studyUI.folder));
      store.folders.forEach(name => {
        const count = getStudyEntries().filter(entry => entry.item.folder === name).length;
        const b = button(collectionNav, "", () => selectFolder(name));
        make("span", name, b); make("small", String(count), b);
        b.setAttribute("aria-pressed", String(studyUI.folder === name));
      });
      const collectionEditor = make("details", null, sidebar);
      make("summary", "+ New collection", collectionEditor);
      const name = input(collectionEditor, "Collection name");
      const question = make("textarea", null, collectionEditor);
      question.placeholder = "Optional: what are you investigating?";
      question.setAttribute("aria-label", "Research question");
      question.rows = 3;
      const message = make("p", "", collectionEditor); message.setAttribute("role", "status");
      button(collectionEditor, "Create collection", () => {
        const error = updateCollection("", name.value, question.value);
        if (error) { message.textContent = error; return; }
        studyUI.folder = activeFolder; studyUI.type = "all"; studyUI.query = ""; render();
      });
      make("p", "New discoveries save to " + activeFolder + ".", sidebar).className = "ms-muted";

      const main = make("section", null, layout); main.className = "ms-card ms-main";main.id="ms-saved-pages";
      make("h2", studyUI.folder || "Your journal pages", main);
      if(studyUI.day)button(main,"Date: "+studyUI.day+" · Clear date",()=>{studyUI.day="";render();});
      if (studyUI.folder) {
        const detail = (store.collectionDetails || []).find(item => item.name === studyUI.folder);
        if (detail?.question) make("p", detail.question, main).className = "ms-question";
        const edit = make("details", null, main);
        make("summary", "Collection settings", edit);
        const nameLabel = make("label", "Collection name", edit);
        const name = make("input", null, nameLabel); name.value = studyUI.folder; name.disabled = studyUI.folder === "General";
        const questionLabel = make("label", "Research question", edit);
        const question = make("textarea", null, questionLabel); question.value = detail?.question || ""; question.rows = 3;
        const msg = make("p", "", edit); msg.setAttribute("role", "status");
        button(edit, "Save collection", () => {
          const error = updateCollection(studyUI.folder, name.value, question.value);
          if (error) { msg.textContent = error; return; }
          studyUI.folder = activeFolder; render();
        });
        if (studyUI.folder !== "General") button(edit, "Remove collection", () => {
          if (!confirm("Remove this collection? All saved items will move to General.")) return;
          if (removeCollection(studyUI.folder)) { studyUI.folder = ""; render(); }
          else msg.textContent = "Could not remove the collection.";
        });
      }
      const filters = make("div", null, main); filters.className = "ms-filter-tabs";
      const viewTypes = [["all","All"],["notes","Notes"],["bookmarks","Bookmarks"],["highlights","Highlights"],["questions","Open questions"]];
      viewTypes.forEach(([value,label]) => {
        const b = button(filters, label, () => { studyUI.type = value; studyUI.limit = 24; render(); });
        b.setAttribute("aria-pressed", String(studyUI.type === value));
      });
      const toolbar = make("div", null, main); toolbar.className = "ms-toolbar";
      const searchLabel = make("label", "Search your studies", toolbar);
      const filter = make("input", null, searchLabel); filter.type = "search"; filter.value = studyUI.query; filter.placeholder = "Title, passage, topic…";
      const sortLabel = make("label", "Sort by", toolbar);
      const sort = make("select", null, sortLabel);
      [["recent","Recently updated"],["oldest","Oldest first"],["title","Title"]].forEach(([value,label]) => {
        const option = make("option", label, sort); option.value = value;
      }); sort.value = studyUI.sort;
      const feedback = make("p", "", main); feedback.setAttribute("role", "status");
      const results = make("div", null, main); results.className = "ms-results";
      const more = button(main, "Show more", () => { studyUI.limit += 24; draw(); });
      function draw() {
        const entries = studyMatches(getStudyEntries(), studyUI);
        feedback.textContent = entries.length + " saved " + (entries.length === 1 ? "item" : "items");
        results.replaceChildren();
        entries.slice(0, studyUI.limit).forEach(({kind,item}) => {
          const tile = make("article", null, results); tile.className = "ms-entry";
          const label = kind === "notes" ? item.noteType || "Note" : kind === "bookmarks" ? "Bookmark" : "Highlight";
          const meta = make("div", null, tile); meta.className = "ms-entry-meta";
          make("span", label, meta); make("span", item.folder || "General", meta);
          tile.dataset.kind=kind;const dated=new Date(item.updated||item.date);if(Number.isFinite(dated.getTime()))make("time",dated.toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"}),meta);
          if (item.pinned) make("span", "Pinned", meta);
          if (item.noteType === "Question") make("span", item.resolved ? "Resolved" : "Open question", meta);
          if (item.origin) make("span", item.origin, meta);
          make("h3", item.title || "Untitled note", tile);
          const preview = String(item.text || item.description || "");
          const p = make("p", preview.slice(0, 220) + (preview.length > 220 ? "…" : ""), tile);
          if (kind === "highlights") {
            p.className = "ms-highlight";
            p.dataset.color = ["Yellow","Green","Blue","Pink"].includes(item.color) ? item.color : "Yellow";
          }
          if (item.reference) make("small", referenceLabel(item.reference), tile);
          const actions = make("div", null, tile); actions.className = "ms-actions";
          const sourceAvailable = Boolean(item.reference || item.recordId || item.category || (kind === "bookmarks" && window.DesertBibleDatabase?.get(item.id)));
          if (kind === "notes") button(actions, "Open note", () => { studyUI.editor = { item, draft: {...item} }; render(); });
          else {
            const expand = make("details", null, tile); make("summary", "Read saved text", expand);
            make("p", preview, expand);
          }
          if (sourceAvailable) button(actions, "Original source →", () => reopenSavedDiscovery(item));
          button(actions, item.pinned ? "Unpin" : "Pin", () => {
            if (commitStudyPatch({ [kind]: store[kind].map(saved => saved === item ? {...item, pinned: !item.pinned} : saved) })) draw();
          });
          const manage = make("details", null, tile); make("summary", "More actions", manage);
          const folderLabel = make("label", "Move to collection", manage);
          select(folderLabel, store.folders, item.folder || "General", value => {
            if (commitStudyPatch({[kind]:store[kind].map(saved => saved === item ? {...item, folder:value} : saved)})) render();
          });
          if (kind === "notes" && item.noteType === "Question") button(manage, item.resolved ? "Reopen question" : "Mark resolved", () => {
            if (commitStudyPatch({notes:store.notes.map(saved => saved === item ? {...item,resolved:!item.resolved,updated:new Date().toISOString()} : saved)})) draw();
          });
          button(manage, "Create flashcard", () => {
            const old = manage.querySelector(".ms-flashcard-editor"); if (old) { old.remove(); return; }
            const source = kind === "notes" ? item : { ...item, recordId: item.recordId || (!item.reference ? item.id : undefined) };
            renderFlashcardEditor(manage, source, item.folder || activeFolder, () => { feedback.textContent = "Flashcard saved."; });
          });
          button(manage, "Delete saved item", () => {
            if (!confirm("Delete this saved item?")) return;
            if (commitStudyPatch({[kind]:store[kind].filter(saved => saved !== item)})) render();
          });
        });
        if (!entries.length) {
          const empty = make("div", null, results); empty.className = "ms-empty";
          make("h3", "A fresh page awaits", empty);
          make("p", "Write a reflection, save a passage or clear your filters.", empty);
          button(empty,"+ Write a journal page",()=>newJournalNote()).className="dbn-primary";
          button(empty, "Clear filters", () => { studyUI.type = "all"; studyUI.query = ""; studyUI.folder = ""; studyUI.day="";render(); });
        }
        more.hidden = entries.length <= studyUI.limit;
      }
      filter.oninput = () => { studyUI.query = filter.value; studyUI.limit = 24; draw(); };
      sort.onchange = () => { studyUI.sort = sort.value; draw(); };
      draw();

      // Review activities live in the dedicated learning room.
      const backup = make("section", null, workspace); backup.className = "ms-card";
      make("h2", "Your data", backup);
      make("p", "Stored in this browser, not synced to an account. Export a backup before clearing browser data or moving devices.", backup);
      const backupActions = make("div", null, backup); backupActions.className = "ms-actions";
      button(backupActions, studyUI.folder ? "Export this collection" : "Export study notes & discoveries", () =>
        download("DesertBible-Studies.txt", exportStudyText(studyUI.folder)));
      button(backupActions, "Back up all studies", () => download("DesertBible-Backup.json", JSON.stringify(store, null, 2), "application/json"));
      button(backupActions, "Restore backup", () => {
        open("Settings");
        requestAnimationFrame(() => document.getElementById("db-study-backup-settings")?.scrollIntoView({block:"start"}));
      });
    }

    function renderLibrary() {
      // Legacy entry point now lands on the unified collection view.
      studyUI.type = "all"; studyUI.editor = null;
      renderNotebook();
    }

    function renderLearning() {
      const workspace = make("section", null, content); workspace.id = "dbMyStudies";
      const header = make("header", null, workspace); header.className = "ms-hero";
      make("small","Learning room",header).className="ms-hero-kicker";
      make("h1", "Remember what you discover", header);
      make("p", store.flashcards.length + " flashcards · " + dueStudyCards().length + " due", header);
      button(header, "← My Studies", () => open("Notebook"));
      renderStudyReview(workspace);
      const games=make("div",null,workspace);games.className="ms-game-grid";renderJournalQuiz(games);renderJournalMatch(games);
      const manager = make("section", null, workspace); manager.className = "ms-card";manager.id="ms-flashcard-manager";
      make("h2", "Your flashcard deck", manager);
      button(manager, "+ Create flashcard", () => {
        if (!manager.querySelector(".ms-flashcard-editor")) renderFlashcardEditor(manager, {}, activeFolder, render);
      });
      store.flashcards.forEach(item => {
        const panel = make("article", null, manager); panel.className = "ms-entry";
        make("h3", item.question, panel);
        make("small", (item.folder || "General") + " · " + (Number.isFinite(Date.parse(item.nextReview)) ? "Next review: " + new Date(item.nextReview).toLocaleString() : "Due now"), panel);
        const details = make("details", null, panel); make("summary", "Show answer", details); make("p", item.answer, details);
        if (item.reference || item.recordId) button(panel, "Original source", () => reopenSavedDiscovery(item));
        button(panel, "Remove flashcard", () => {
          if (confirm("Remove this flashcard?") && commitStudyPatch({flashcards:store.flashcards.filter(saved => saved !== item)})) render();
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

      if (!store.history.length) {
        make("p","Your recent searches will appear here.",panel);
        button(panel,"Start a search",()=>open("Discover"));
        return;
      }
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


    function validateStudyBackup(data) {
      if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Invalid backup");
      const lists = ["notes", "bookmarks", "highlights", "flashcards", "history", "folders"];
      if (!lists.every(key => Array.isArray(data[key]))) throw new Error("Missing study lists");
      const isObject = item => item && typeof item === "object" && !Array.isArray(item);
      const optionalString = value => value === undefined || value === null || typeof value === "string";
      if (!data.folders.every(value => typeof value === "string" && value.trim() && value.length <= 200)) throw new Error("Invalid collection");
      const folders = [...new Set(["General", ...data.folders])];
      const next = { ...structuredClone(defaults), folders };
      for (const kind of ["notes", "bookmarks", "highlights", "flashcards"]) {
        next[kind] = data[kind].map(item => {
          if (!isObject(item) || typeof item.id !== "string" || !item.id ||
              !optionalString(item.title) || !optionalString(item.text) || !optionalString(item.folder) ||
              !optionalString(item.date) || !optionalString(item.updated) || !optionalString(item.recordId) ||
              !optionalString(item.noteType) || !optionalString(item.origin)) throw new Error("Invalid saved item");
          if (kind === "flashcards" && (typeof item.question !== "string" || typeof item.answer !== "string")) throw new Error("Invalid flashcard");
          if (item.reference && (!isObject(item.reference) || typeof item.reference.book !== "string" ||
              !Number.isInteger(item.reference.chapter) || item.reference.chapter < 1 ||
              (item.reference.verse != null && (!Number.isInteger(item.reference.verse) || item.reference.verse < 1)) ||
              !optionalString(item.reference.translation))) throw new Error("Invalid Scripture reference");
          if (item.citations && (!Array.isArray(item.citations) || !item.citations.every(c => isObject(c) && typeof c.title === "string" && typeof c.url === "string"))) throw new Error("Invalid citations");
          const clean = { ...item, folder: folders.includes(item.folder) ? item.folder : "General" };
          if (kind === "flashcards") {
            clean.reviewed = Math.max(0, Number.isFinite(Number(item.reviewed)) ? Number(item.reviewed) : 0);
            clean.correct = Math.min(clean.reviewed, Math.max(0, Number.isFinite(Number(item.correct)) ? Number(item.correct) : 0));
            clean.interval = Math.max(0, Math.min(30, Number(item.interval) || 0));
          }
          return clean;
        });
      }
      if (!data.history.every(item => isObject(item) && typeof item.query === "string" && optionalString(item.date))) throw new Error("Invalid search history");
      next.history = data.history;
      next.journalActivity=cleanJournalActivity(data.journalActivity);
      next.collectionDetails = Array.isArray(data.collectionDetails) ? data.collectionDetails.filter(item =>
        isObject(item) && folders.includes(item.name) && typeof item.question === "string")
        .map(item => ({name:item.name,question:item.question})) : [];
      next.activeFolder = folders.includes(data.activeFolder) ? data.activeFolder : "General";
      if (isObject(data.lastResearch) && typeof data.lastResearch.id === "string" && typeof data.lastResearch.title === "string") next.lastResearch = { id: data.lastResearch.id, title: data.lastResearch.title, category: typeof data.lastResearch.category === "string" ? data.lastResearch.category : "" };
      if (["dark", "light", "contrast"].includes(data.theme)) next.theme = data.theme;
      if ([15,18,20,24,28].includes(Number(data.fontSize))) next.fontSize = Number(data.fontSize);
      if ([.7,.85,1,1.2,1.5].includes(Number(data.speed))) next.speed = Number(data.speed);
      return next;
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

      panel.querySelectorAll("select").forEach(control=>{
        const label=control.previousElementSibling?.textContent;
        if (label) control.setAttribute("aria-label",label);
      });
      const preview = card(content);
      make("h3", "AI Research Assistant — coming soon", preview);
      make("p", "The public prototype searches existing research. Invited testers can enable the private AI preview for this session.", preview);
      make("p", "Private AI questions and relevant previous questions are sent to the research service. Do not enter personal or confidential information. Public research searches do not use the AI service.", preview);
      const testerAccess = make("details", null, preview);
      make("summary", "Invited tester access", testerAccess);
      const password = make("input", null, testerAccess);
      password.type = "password";
      password.autocomplete = "off";
      password.placeholder = "Prototype access password";
      password.setAttribute("aria-label", "Prototype access password");
      const previewStatus = make("p", prototypeToken ? "Private preview enabled for this session." : "The password is verified by the service when a question is submitted.", testerAccess);
      previewStatus.setAttribute("role", "status");
      button(testerAccess, "Enable private preview", () => {
        const token = password.value.trim();
        if (!token) { previewStatus.textContent = "Enter your invited tester password."; return; }
        prototypeToken = token;
        password.value = "";
        open("Discover");
      });
      if (prototypeToken) button(testerAccess, "Disable private preview", () => {
        prototypeToken = "";
        password.value = "";
        render();
      });

      renderTesterFeedback(content);
      const backup = card(content);
      backup.id = "db-study-backup-settings";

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

          const next = validateStudyBackup(data);
          if (!confirm("Replace your current study data with this backup? Export your existing studies first if you want to keep them.")) return;
          if (!commitStudyPatch(next, next.activeFolder)) {
            say("Backup could not be saved. Current studies were preserved.");
            return;
          }
          studyUI.editor = null;
          studyUI.folder = "";
          studyUI.type = "all";
          studyUI.query = "";studyUI.day="";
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
        "Public search retrieves existing research material. The optional private AI preview may generate explanations; its answers and search matches are not verified evidence. Consult the complete research workspace and its cited sources before drawing conclusions.",
        integrity
      );

      button(integrity, "Refresh research index", async () => {
        indexing = null;
        await buildIndex();
        say("Research index refreshed.");
      });
    }

    // Use rendered sections so the menu follows the current page and its filters.
    function renderSectionMenu() {
      const sections = [...content.querySelectorAll("h1,h2,.db-record-dating > summary,#ms-saved-pages")]
        .filter(node=>!node.closest("[hidden], .db-chat-thread, .db-fullscreen-hero") &&
          (!node.closest("details") || node.matches("summary")) && node.getClientRects().length);
      if (currentTab==="Settings") sections.push(...content.querySelectorAll("h3"));
      const names = new Set();
      function menu(label) {
        const select = make("select",null,navigation);
        select.setAttribute("aria-label",label);
        make("option",label,select).value="";
        return select;
      }
      if (sections.length>1) {
        const jump=menu("On this page");
        sections.forEach((node,i)=>{
          const label = node.id==="ms-saved-pages"?"Saved pages":node.id==="db-study-backup-settings"?"Backup and restoration":node.textContent.trim();
          if (!label || names.has(label) || node.closest("#ms-saved-pages") && !node.id) return;
          names.add(label);
          make("option",label,jump).value=String(i);
        });
        jump.onchange=()=>{
          if (!jump.value) return;
          const target=sections[Number(jump.value)];
          jump.value="";
          if (target.matches("summary")) target.parentNode.open=true;
          if (!target.matches("summary")) target.tabIndex=-1;
          target.focus({preventScroll:true});
          target.scrollIntoView({block:"start",behavior:"instant"});
        };
      }
      const study=menu("Study tools");
      for (const [tab,label] of [["Connections","Search connections"],["Learning","Flashcards"],["History","Search history"]]) {
        make("option",label,study).value=tab;
      }
      study.onchange=()=>{if(study.value) open(study.value);};
      navigation.hidden = !!studyUI.editor && currentTab==="Notebook";
    }

    // A full-bleed opening is reserved for the three landing pages. Record
    // details, note editors, search results and learning tools stay compact.
    function syncOpeningNavigation() {
      const hero = !root.hidden && root.querySelector(".db-fullscreen-hero");
      const bar = document.querySelector("body > header");
      if (!hero || !bar) {
        document.body.classList.remove("db-opening-nav-solid");
        return;
      }
      const height = bar.offsetHeight || 72;
      document.documentElement.style.setProperty("--db-opening-nav-height", height+"px");
      document.body.classList.toggle("db-opening-nav-solid", hero.getBoundingClientRect().bottom <= height + 40);
    }

    // Keep the desktop opening untouched. Move the original interactive
    // composer (not a copy) below the image on small screens, preserving drafts.
    const mobileOpening = window.matchMedia("(max-width: 720px)");
    function arrangeMobileOpening() {
      const hero = content.querySelector(".db-fullscreen-hero");
      if (!hero) return;
      const mobile = mobileOpening.matches;
      if (hero.classList.contains("db-board-hero")) {
        const home = hero.parentElement;
        const search = home.querySelector(".db-home-research");
        const boardLink = hero.querySelector(".db-opening-scroll:not(.db-mobile-search-link)");
        const mobileLink = hero.querySelector(".db-mobile-search-link");
        if (mobile && search && boardLink) {
          if (search.parentElement === hero) hero.after(search);
          if (!mobileLink) {
            const link = button(hero, "Start an investigation ↓", () => {
              search.scrollIntoView({block:"start"});
            });
            link.className = "db-opening-scroll db-mobile-search-link";
          }
        } else if (!mobile && search && boardLink) {
          if (search.parentElement !== hero) hero.insertBefore(search, boardLink);
          mobileLink?.remove();
        }
      }
      if (hero.classList.contains("db-history-hero")) {
        const workspace = hero.parentElement;
        const existing = workspace.querySelector(".db-mobile-research-context");
        if (mobile && !existing) {
          const stats = hero.querySelector(".db-research-stats");
          const disclaimer = hero.querySelector(".db-research-disclaimer");
          if (stats && disclaimer) {
            const context = make("section", null, workspace);
            context.className = "db-mobile-research-context";
            hero.after(context);
            context.append(stats, disclaimer);
          }
        } else if (!mobile && existing) {
          const action = hero.querySelector(":scope > button");
          for (const node of [...existing.children]) hero.insertBefore(node, action);
          existing.remove();
        }
      }
    }
    mobileOpening.addEventListener("change", arrangeMobileOpening);

    // Decorative background motion must not move the actual reading controls.
    // Every new visit autoplays. A visitor's manual Pause is kept only
    // while navigating this visit, never carried into a fresh page load.
    // Honor an explicit device Reduce Motion preference with a visible Play option.
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let motionPaused = motionPreference.matches;
    let livingArt = null;
    let activeMotionHero = null;
    let activeMotionToggle = null;
    function syncHeroMotion() {
      if (!activeMotionHero) return;
      activeMotionHero.classList.toggle("db-motion-paused", motionPaused);
      if (activeMotionToggle) {
        activeMotionToggle.textContent = motionPaused ? "▶" : "Ⅱ";
        const label = motionPaused ? "Play background animation" : "Pause background animation";
        activeMotionToggle.setAttribute("aria-label", label);
        activeMotionToggle.title = label;
      }
      livingArt?.setPlaying(!motionPaused);
    }
    motionPreference.addEventListener("change", event => {
      if (event.matches) {
        motionPaused = true;
        syncHeroMotion();
      }
    });
    function mountHeroMotion(hero) {
      livingArt?.destroy();
      livingArt = null;
      activeMotionHero = hero;
      activeMotionToggle = null;
      if (!hero) return;
      const scene = make("div", null, hero);
      scene.className = "db-live-scene";
      scene.setAttribute("aria-hidden", "true");
      make("span", null, scene).className = "db-live-edge";
      livingArt = window.DesertBibleLiveArt?.mount(scene, hero) || null;
      const holder = make("div", null, hero);
      holder.className = "db-live-control";
      activeMotionToggle = button(holder, "", () => {
        motionPaused = !motionPaused;
        syncHeroMotion();
      });
      activeMotionToggle.className = "db-live-toggle";
      syncHeroMotion();
    }

    function arrangeFullscreenOpening() {
      const hero = content.querySelector(".db-board-hero, .db-history-hero:not([hidden]), #dbMyStudies > .ms-hero");
      const active = Boolean(hero && (currentTab === "Discover" || currentTab === "Research" || currentTab === "Notebook"));
      root.classList.toggle("db-immersive-opening", active);
      if (active) {
        hero.classList.add("db-fullscreen-hero");
        // Main site navigation stays visible over the image. Workspace
        // controls and live status remain available right below the image.
        hero.after(navigation, status);
        arrangeMobileOpening();
      }
      mountHeroMotion(active ? hero : null);
      requestAnimationFrame(syncOpeningNavigation);
    }
    window.addEventListener("scroll", syncOpeningNavigation, {passive:true});
    window.addEventListener("resize", syncOpeningNavigation, {passive:true});

    function render() {
      // Reattach these nodes before clearing the previously rendered workspace.
      root.insertBefore(navigation, content);
      root.insertBefore(status, content);
      root.dataset.workspace = currentTab;
      navigation.replaceChildren();
      content.replaceChildren();

      const isDiscoveryHome =
  currentTab === "Discover" &&
  (discoveryHome || (!conversation.length && !lastQuery));

root.classList.toggle(
  "db-discover-mode",
  isDiscoveryHome
);
root.classList.toggle("db-research-mode", currentTab === "Research");
root.classList.toggle("db-studies-mode", ["Notebook", "Library", "Learning"].includes(currentTab));

      // The primary site navigation already exposes Discover, My Studies
      // and Settings. Keep tool tabs within workspaces, not on the home screen.
      navigation.hidden = false;
      applySettings();

      switch (currentTab) {
        case "Discover":
          renderDiscover();
          break;

        case "Research":
          renderResearchLibrary();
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
      arrangeFullscreenOpening();
      renderSectionMenu();
    }

    function open(tab = "Discover") {
      currentTab = tab === "Library" ? "Notebook" : tab;
      if (tab === "Discover") discoveryHome = true;
      root.hidden = false;
      render();
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    function openLanding(tab = "Discover") {
      // Main navigation opens the landing, while deep links continue to use
      // open() and preserve their exact research record or passage scope.
      if (tab === "Research") resetJourneyFilters();
      if (tab === "Notebook" && !studyUI.editor?.dirty) studyUI.editor = null;
      open(tab);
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
      openScripture,
      openResearchRecord,
      openPassageResearch,
      openVerseTopic,
      checkedVerseTopics,
      investigatePassage,
      openCategory,
      savePassage,
      getPassageMarks,
      investigate,
      open,
      openLanding,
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

