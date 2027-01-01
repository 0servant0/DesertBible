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
    let readingPosition = null;
    let loadSequence = 0;
    let readerLoading = false;
    let resumeProtected = Boolean(settings.lastPassage);

    let origin=null;
    const returnButton=button(document.body,"",returnToPassage);
    returnButton.id="db-return-verse";
    returnButton.hidden=true;
    function updateReturn() {
      if(!origin || !research.hidden) {returnButton.hidden=true;return;}
      const rect=origin.node?.getClientRects()[0];
      returnButton.hidden=!!rect && rect.bottom>140 && rect.top<innerHeight-60;
    }
    function preserve(node,top) {
      if(!node?.getClientRects().length) return;
      const delta=node.getBoundingClientRect().top-top;
      if(Math.abs(delta)>1) window.scrollBy({top:delta,behavior:"instant"});
    }
    function closeResearch(restoreFocus = true) {
      const top=selectedVerse?.getBoundingClientRect().top;
      research.classList.remove("db-drawer-open");
      research.hidden=true;
      workspace.classList.add("db-research-closed");
      if(restoreFocus && selectedVerse?.isConnected && !scripture.classList.contains("hidden")) {
        preserve(selectedVerse,top);
        selectedVerse.focus({preventScroll:true});
      }
      selectedVerse?.setAttribute("aria-pressed","false");
      updateReturn();
    }
    async function returnToPassage() {
      if(!origin) return;
      const saved=origin;
      closeResearch(false);
      if(!saved.node?.isConnected || !saved.node.getClientRects().length) {
        await window.DesertBibleNavigator.openScripture(saved.ref,{openResearch:false});
      }
      if(origin!==saved) return;
      const r=saved.ref;
      const target=Array.from(verses.querySelectorAll(".verse[data-verse]")).find(node=>
        node.dataset.book===r.book && +node.dataset.chapter===+r.chapter && +node.dataset.verse===+r.verse);
      if(!target) {updateReturn();return;}
      preserve(target,saved.top>=120 && saved.top<innerHeight-46 ? saved.top : innerHeight*.4);
      target.focus({preventScroll:true});
      rememberPassage(r);
      origin=null;
      updateReturn();
    }
    window.dbHideVersePanel=()=>closeResearch(false);
    const read=button(researchHeader,"Return to verse",returnToPassage);
    window.addEventListener("scroll",updateReturn,{passive:true});
    window.addEventListener("resize",updateReturn);
    research.hidden = true;
    workspace.classList.add("db-research-closed");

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
            last.verse,
            { translation: last.translation, openResearch: false }
          );
        }
      }
    );

    const positionBar = make("div", null, reader, "db-reading-position");
    reader.insertBefore(positionBar, readerPanel);
    const positionText = make("strong", "Choose a passage", positionBar);
    const positionDetail = make("small", "", positionBar);
    const positionActions = make("div", null, positionBar, "db-reading-position-actions");
    const previousInline = button(positionActions, "←", () => moveChapter(-1));
    previousInline.setAttribute("aria-label", "Previous chapter");
    const nextInline = button(positionActions, "→", () => moveChapter(1));
    nextInline.setAttribute("aria-label", "Next chapter");
    button(positionActions, "Find", () => { passageInput.focus(); passageInput.scrollIntoView({ block: "center" }); });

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
      resume.textContent = settings.lastPassage
        ? "Resume " + formatReference(settings.lastPassage) : "Resume reading";

      save();
    }

    function clearResearch() {
      const existing =
        document.getElementById("verseResearch");

      if (existing) existing.remove();

      selectedVerse = null;
      empty.hidden = false;
      closeResearch(false);
    }

    function currentTranslation() {
      return typeof dbTranslationSelect !== "undefined" ? dbTranslationSelect.value : "WEB";
    }

    function formatReference(reference) {
      return reference.book + " " + reference.chapter + (reference.verse ? ":" + reference.verse : "");
    }

    function countFor(name) {
      return typeof dbChapterCount === "function" ? dbChapterCount(name) : bibleChapterCounts[name];
    }

    function rememberPassage(reference) {
      if (!reference || scripture.classList.contains("hidden") || !verses.getClientRects().length) return;
      const nextPosition = { ...reference, translation: currentTranslation() };
      readingPosition = nextPosition;
      positionText.textContent = formatReference(nextPosition);
      positionDetail.textContent = `${nextPosition.translation} · Chapter ${nextPosition.chapter} of ${countFor(nextPosition.book) || "?"}`;
      if (!resumeProtected && JSON.stringify(settings.lastPassage) !== JSON.stringify(nextPosition)) {
        settings.lastPassage = nextPosition;
        resume.disabled = false;
        resume.textContent = "Resume " + formatReference(nextPosition);
        save();
      }
      updateChapterButtons();
    }

    function updateChapterButtons() {
      const reference = readingPosition || currentBibleReference;
      const index = books.indexOf(reference.book);
      const number = Number(reference.chapter);
      previous.disabled = previousInline.disabled = loading || readerLoading || index < 0 || (index === 0 && number === 1);
      next.disabled = nextInline.disabled = loading || readerLoading || index < 0 ||
        (index === books.length - 1 && number >= countFor(reference.book));
      submit.disabled = loading || readerLoading;
    }

    function refreshReadingPosition() {
      if (loading || readerLoading || scripture.classList.contains("hidden") ||
          !verses.getClientRects().length ||
          (research.classList.contains("db-drawer-open") && window.innerWidth <= 1100)) return;
      const barBottom = positionBar.getBoundingClientRect().bottom;
      const line = Math.max(110, barBottom + 8);
      if (line >= window.innerHeight) return;
      // Scan chapters first; only inspect verses in the visible chapter.
      const section = Array.from(verses.querySelectorAll(".db-book-chapter")).find(node => {
        const rect = node.getBoundingClientRect();
        return rect.bottom > line && rect.top < window.innerHeight;
      });
      const verse = section && Array.from(section.querySelectorAll(".verse[data-verse]")).find(node =>
        node.getBoundingClientRect().bottom > line && node.getBoundingClientRect().top < window.innerHeight);
      if (verse) rememberPassage({
        book: verse.dataset.book, chapter: Number(verse.dataset.chapter), verse: Number(verse.dataset.verse)
      });
    }

    let positionTimer;
    function schedulePosition() {
      clearTimeout(positionTimer);
      positionTimer = setTimeout(refreshReadingPosition, 140);
    }

    function refreshMarks() {
      const marks = new Set(window.DesertBibleNavigator?.getPassageMarks?.() || []);
      const translation = currentTranslation();
      verses.querySelectorAll(".verse[data-verse]").forEach(verse => {
        const key = [translation, verse.dataset.book, verse.dataset.chapter, verse.dataset.verse].join(":");
        verse.classList.toggle("db-personal-highlight", marks.has(key));
      });
    }

    window.addEventListener("scroll", schedulePosition, { passive: true });
    for (const event of ["wheel", "touchmove"]) {
      scripture.addEventListener(event, () => { resumeProtected = false; }, { passive: true });
    }
    scripture.addEventListener("keydown", event => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "End", "Home"].includes(event.key)) resumeProtected = false;
    });
    function updateStickyOffset() {
      const header = document.querySelector("body > header");
      const navigation = header?.querySelector(".db-main-navigation");
      let offset = 0;
      for (const node of [header, navigation]) {
        if (!node) continue;
        const css = getComputedStyle(node);
        if (["fixed", "sticky"].includes(css.position) && css.top !== "auto") {
          offset = Math.max(offset, node.getBoundingClientRect().height + (parseFloat(css.top) || 0));
        }
      }
      workspace.style.setProperty("--db-reader-sticky-top", offset + "px");
      schedulePosition();
    }
    window.addEventListener("resize", updateStickyOffset);
    updateStickyOffset();
    if (typeof ResizeObserver === "function") {
      const header = document.querySelector("body > header");
      if (header) new ResizeObserver(updateStickyOffset).observe(header);
    }
    document.addEventListener("db-passage-discoveries-changed", refreshMarks);
    const readerObserver = new MutationObserver(() => { refreshMarks(); schedulePosition(); });
    readerObserver.observe(verses, { childList: true, subtree: true });

    async function navigate(
      bookName,
      chapterNumber,
      verseNumber = null,
      options = {}
    ) {
      if (loading) return;

      const count = bibleChapterCounts[bookName];

      if (!count ||
          !Number.isInteger(chapterNumber) ||
          chapterNumber < 1 ||
          (options.translation !== "LXX" && currentTranslation() !== "LXX" && chapterNumber > count)) {
        message.textContent =
          "Enter a valid Bible book and chapter.";
        return;
      }

      resumeProtected = false;
      loading = true;
      message.textContent = "";
      updateChapterButtons();

      try {
        book.value = bookName;
        if (options.translation && typeof dbTranslationSelect !== "undefined") {
          if (Array.from(dbTranslationSelect.options).some(option => option.value === options.translation)) dbTranslationSelect.value = options.translation;
        }
        populateChapterOptions();
        if ((options.translation && options.translation !== currentTranslation()) || chapterNumber > countFor(bookName)) {
          message.textContent = "This passage is unavailable in the selected translation.";
          return;
        }

        chapter.value = String(chapterNumber);

        const loaded = await loadBibleChapter();

        if (loaded === false || !verses.children.length ||
            currentBibleReference.book !== bookName ||
            currentBibleReference.chapter !== chapterNumber) {
          message.textContent =
            "The passage could not be loaded. Please retry.";
          return;
        }

        rememberPassage({ book: bookName, chapter: chapterNumber, verse: null });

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

            rememberPassage({ book: bookName, chapter: chapterNumber, verse: verseNumber });
            if (options.openResearch !== false) target.click();
          } else {
            message.textContent =
              "That verse was not returned for this chapter.";
          }
        } else {
          document.getElementById(`db-book-chapter-${chapterNumber}`)?.scrollIntoView({
            behavior: "auto",
            block: "start"
          });
        }
      } finally {
        loading = false;
        updateChapterButtons();
        schedulePosition();
      }
    }

    function moveChapter(direction) {
      const reference = readingPosition || currentBibleReference;
      let index = books.indexOf(reference.book);
      let number = Number(reference.chapter) + direction;

      if (number < 1) {
        index--;

        if (index < 0) return;

        number = countFor(books[index]) || bibleChapterCounts[books[index]];
      }

      if (number > (countFor(books[index]) || bibleChapterCounts[books[index]])) {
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

  const translation = currentTranslation();
  const savedReference = { ...reference, translation };
  make("cite", `${passage} · ${translation}`, section);
  window.DesertBibleContext.mount(section, reference, translation);

  const grid=panel.querySelector(".db-verse-paths");
  if(grid) section.append(grid);
  const actions = make(
    "div", null, section, "db-verse-action-grid"
  );

  const feedback = make(
    "p", "", section, "db-verse-feedback"
  );

  feedback.setAttribute("role", "status");
  feedback.setAttribute("aria-live", "polite");

  const text = verseText
    ? `${passage} (${translation})\n${verseText}`
    : passage;

  const url = new URL(window.location.href);

  url.hash = "";
  url.search = "";
  url.searchParams.set("book",reference.book);
  url.searchParams.set("chapter",String(reference.chapter));
  url.searchParams.set("verse",String(reference.verse));
  url.searchParams.set("translation",translation);

  async function copyText(value) {
    try {
      await navigator.clipboard.writeText(value);
      feedback.textContent = "Copied successfully.";
    } catch (_) {
      feedback.textContent =
        "Clipboard unavailable. Select and copy the verse manually.";
    }
  }

  function saveDiscovery(kind, note = "") {
    const response = window.DesertBibleNavigator?.savePassage?.(kind, savedReference, verseText, note);
    feedback.textContent = response?.message || "My Studies is unavailable.";
    return response?.ok;
  }

  button(actions, "Bookmark verse", () => saveDiscovery("bookmark"));
  button(actions, "Highlight verse", () => saveDiscovery("highlight"));

  const noteEditor = make("div", null, section, "db-passage-note");
  noteEditor.hidden = true;
  const note = make("textarea", null, noteEditor);
  note.placeholder = "What stands out? What do you want to investigate?";
  note.setAttribute("aria-label", "Your personal verse note");
  note.rows = 4;
  button(noteEditor, "Save note", () => {
    if (saveDiscovery("note", note.value)) {
      note.value = "";
      noteEditor.hidden = true;
      noteToggle.setAttribute("aria-expanded", "false");
      noteToggle.focus({ preventScroll: true });
    }
  });
  const noteToggle = button(actions, "Write a note", () => {
    noteEditor.hidden = !noteEditor.hidden;
    noteToggle.setAttribute("aria-expanded", String(!noteEditor.hidden));
    if (!noteEditor.hidden) note.focus();
  });
  noteToggle.setAttribute("aria-expanded", "false");

  const more = make("details",null,section,"db-more-verse");
  make("summary","Copy, share & more",more);
  const extras = make("div",null,more,"db-verse-action-grid");
  button(extras, "Copy verse", () => {
    copyText(text);
  });

  button(extras, "Share verse", async () => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: passage,
          text,
          url: url.href
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          await copyText(text+"\n"+url.href);
        }
      }
    } else {
      await copyText(text+"\n"+url.href);
    }
  });

  function journey(category=""){
    const api=window.DesertBibleNavigator;if(typeof api?.openPassageResearch!=="function"){feedback.textContent="Research unavailable.";return;}
    closeResearch();api.openPassageResearch(savedReference,category);
  }
  button(actions,"Explore passage research →",()=>journey()).classList.add("db-verse-journey");
  button(extras,"Ask Navigator",()=>{const api=window.DesertBibleNavigator;if(typeof api?.investigatePassage!=="function"){feedback.textContent="Navigator is unavailable.";return;}closeResearch();api.investigatePassage(savedReference,"this passage");});
  button(extras,"Open My Studies",()=>{const api=window.DesertBibleNavigator;if(!api?.open){feedback.textContent="My Studies is unavailable.";return;}closeResearch();api.open("Notebook");});
  button(extras,"Copy passage link",()=>copyText(url.href));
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

          const top=selectedVerse?.getBoundingClientRect().top ?? innerHeight*.4;
          origin={node:selectedVerse,ref:{...reference,translation:currentTranslation()},top};
          const verseLabel=formatReference(reference);
          read.textContent="Return · "+verseLabel;
          returnButton.textContent="← "+verseLabel;
          returnButton.setAttribute("aria-label","Return to "+verseLabel);
          returnButton.hidden=true;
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

          preserve(selectedVerse,top);
          research.scrollTop = 0;

          resumeProtected = false;
          rememberPassage(reference);
          requestAnimationFrame(() => {
            if (research.classList.contains("db-drawer-open") && selectedVerse?.isConnected) {
              researchHeader.querySelector("button")?.focus({ preventScroll: true });
            }
          });
        };
    }

    const originalLoad =
      window.loadBibleChapter;

    if (typeof originalLoad === "function") {
      window.loadBibleChapter =
        async function(...args) {
          if (!scripture.classList.contains("hidden")) resumeProtected = false;
          const sequence = ++loadSequence;
          readerLoading = true;
          readingPosition = null;
          clearResearch();
          updateChapterButtons();
          try {
            const result = await originalLoad.apply(this, args);
            if (sequence === loadSequence && result === true) {
              rememberPassage({ ...currentBibleReference, verse: null });
              refreshMarks();
            }
            return result;
          } finally {
            if (sequence === loadSequence) {
              readerLoading = false;
              updateChapterButtons();
              schedulePosition();
            }
          }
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
        if (event.key === "Escape" && !research.hidden && !scripture.classList.contains("hidden")) {
          closeResearch();
        }
      }
    );

    const visibilityObserver =
      new MutationObserver(() => {
        if (scripture.classList.contains("hidden")) {
          closeResearch(false);
        } else {
          schedulePosition();
          refreshMarks();
        }
      });

    visibilityObserver.observe(scripture, {
      attributes: true,
      attributeFilter: ["class"]
    });
    const navigatorRoot = document.getElementById("dbNavigator");
    if (navigatorRoot) new MutationObserver(() => {
      if (!navigatorRoot.hidden) closeResearch(false);
      else schedulePosition();
    }).observe(navigatorRoot, { attributes: true, attributeFilter: ["hidden"] });

    applySettings();
    updateChapterButtons();
    refreshMarks();
    schedulePosition();
    const shared = new URLSearchParams(window.location.search);
    const sharedBook=shared.get("book"), sharedChapter=Number(shared.get("chapter")), sharedVerse=Number(shared.get("verse")), sharedTranslation=shared.get("translation");
    if (sharedBook && books.includes(sharedBook) && Number.isInteger(sharedChapter) && sharedChapter>=1 && sharedChapter<=bibleChapterCounts[sharedBook] && Number.isInteger(sharedVerse) && sharedVerse>=1) {
      const ref={book:sharedBook,chapter:sharedChapter,verse:sharedVerse};
      if(["WEB","BSB","LXX"].includes(sharedTranslation)) ref.translation=sharedTranslation;
      if(ref.translation==="LXX" && typeof dbTranslationReady!=="undefined") dbTranslationReady.then(()=>window.DesertBibleNavigator?.openScripture(ref,{openResearch:true}));
      else window.DesertBibleNavigator?.openScripture(ref,{openResearch:true});
    }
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
