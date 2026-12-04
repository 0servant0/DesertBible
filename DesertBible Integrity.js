(() => {
  "use strict";

  function initialize() {
    const sources = document.getElementById("sources");
    const database = window.DesertBibleDatabase;

    if (!sources || !database) return;

    const panel = document.createElement("section");
    panel.id = "dbIntegrityDashboard";
    panel.className = "panel";

    sources.prepend(panel);

    const style = document.createElement("style");

    style.textContent = `
      #dbIntegrityDashboard {
        margin-bottom: 24px;
        padding: 24px;
        border: 1px solid #34392f;
        border-radius: 20px;
      }

      #dbIntegrityDashboard .integrity-label {
        color: #c9aa70;
        font-size: 11px;
        letter-spacing: 2px;
        text-transform: uppercase;
      }

      #dbIntegrityDashboard .integrity-grid {
        display: grid;
        grid-template-columns:
          repeat(auto-fit, minmax(135px, 1fr));
        gap: 12px;
        margin: 22px 0;
      }

      #dbIntegrityDashboard .integrity-stat {
        padding: 18px;
        background: #191c18;
        border: 1px solid #34392f;
        border-radius: 14px;
      }

      #dbIntegrityDashboard .integrity-number {
        display: block;
        color: #c9aa70;
        font-size: 30px;
        font-weight: 600;
        margin-bottom: 6px;
      }

      #dbIntegrityDashboard .integrity-track {
        height: 8px;
        background: #34392f;
        border-radius: 20px;
        overflow: hidden;
        margin: 12px 0 20px;
      }

      #dbIntegrityDashboard .integrity-fill {
        height: 100%;
        background: #c9aa70;
        border-radius: 20px;
      }

      #dbIntegrityDashboard .integrity-category {
        padding: 14px 0;
        border-bottom: 1px solid #34392f;
      }

      #dbIntegrityDashboard .integrity-note {
        padding: 16px;
        margin: 20px 0;
        border-left: 3px solid #c9aa70;
        background: #191c18;
        border-radius: 8px;
      }

      #dbIntegrityDashboard details {
        margin-top: 20px;
      }

      #dbIntegrityDashboard summary {
        cursor: pointer;
        padding: 12px 0;
        color: #c9aa70;
      }

      #dbIntegrityDashboard .integrity-muted {
        color: #b0b3a8;
        font-size: 13px;
        line-height: 1.6;
      }
    `;

    document.head.appendChild(style);

    function make(tag, text, parent, className) {
      const element = document.createElement(tag);

      if (text !== null) {
        element.textContent = text;
      }

      if (className) {
        element.className = className;
      }

      parent.appendChild(element);

      return element;
    }

    function percentage(part, total) {
      return total
        ? Math.round(part / total * 100)
        : 0;
    }

    function metric(parent, value, label) {
      const item = make(
        "div", null, parent, "integrity-stat"
      );

      make(
        "strong",
        Number(value).toLocaleString(),
        item,
        "integrity-number"
      );

      make(
        "span", label, item, "integrity-muted"
      );
    }

    function progress(parent, part, total) {
      const track = make(
        "div", null, parent, "integrity-track"
      );

      const fill = make(
        "div", null, track, "integrity-fill"
      );

      fill.style.width =
        percentage(part, total) + "%";

      track.setAttribute("role", "progressbar");
      track.setAttribute(
        "aria-label", "Citation coverage"
      );
      track.setAttribute("aria-valuemin", "0");
      track.setAttribute("aria-valuemax", "100");
      track.setAttribute(
        "aria-valuenow",
        String(percentage(part, total))
      );
    }

    function render() {
      panel.replaceChildren();

      make(
        "div",
        "Research transparency",
        panel,
        "integrity-label"
      );

      make(
        "h2",
        "Know Your Evidence",
        panel
      );

      make(
        "p",
        "Explore what is documented, what remains uncertain, and where further investigation is needed.",
        panel
      );

      if (typeof database.audit !== "function") {
        make(
          "p",
          "Research auditing is unavailable. The database integrity module must be enabled.",
          panel,
          "integrity-note"
        );

        return;
      }

      const audit = database.audit();

      const grid = make(
        "div", null, panel, "integrity-grid"
      );

      metric(
        grid,
        audit.totalRecords,
        "Indexed research records"
      );

      metric(
        grid,
        audit.recordsWithCitations,
        "Records with citations"
      );

      metric(
        grid,
        audit.recordsWithoutCitations,
        "Records without citations"
      );

      metric(
        grid,
        audit.independentlyVerifiedRecords,
        "Independently reviewed"
      );

      make("h3", "Citation coverage", panel);

      make(
        "p",
        `${percentage(
          audit.recordsWithCitations,
          audit.totalRecords
        )}% of indexed records contain citations.`,
        panel
      );

      progress(
        panel,
        audit.recordsWithCitations,
        audit.totalRecords
      );

      const note = make(
        "div", null, panel, "integrity-note"
      );

      make(
        "strong",
        "A citation is not proof of accuracy.",
        note
      );

      make(
        "p",
        "Citation coverage measures the presence of references, not their relevance, authenticity or ability to support a claim. Independent review is still required.",
        note
      );

      make("h3", "Documentation coverage", panel);

      const documentation = make(
        "div", null, panel, "integrity-grid"
      );

      metric(
        documentation,
        audit.recordsWithProvenance,
        "Provenance documented"
      );

      metric(
        documentation,
        audit.recordsWithLimitations,
        "Limitations documented"
      );

      metric(
        documentation,
        audit.documentedRecords,
        "All audited fields present"
      );

      const categories = new Map();

      audit.records.forEach(record => {
        const category = record.category;

        if (!categories.has(category)) {
          categories.set(category, {
            total: 0,
            cited: 0,
            incomplete: 0
          });
        }

        const entry = categories.get(category);

        entry.total++;

        if (record.checks.citations) {
          entry.cited++;
        }

        if (record.missing.length) {
          entry.incomplete++;
        }
      });

      const breakdown = make(
        "details", null, panel
      );

      make(
        "summary",
        "Explore coverage by research category",
        breakdown
      );

      [...categories.entries()]
        .sort((a, b) => a[0].localeCompare(b[0]))
        .forEach(([category, entry]) => {
          const section = make(
            "div",
            null,
            breakdown,
            "integrity-category"
          );

          make("strong", category, section);

          make(
            "p",
            `${entry.cited} of ${entry.total} records contain citations.`,
            section,
            "integrity-muted"
          );

          progress(
            section, entry.cited, entry.total
          );

          make(
            "p",
            `${entry.incomplete} records have incomplete documentation fields.`,
            section,
            "integrity-muted"
          );
        });

      const guide = make(
        "details", null, panel
      );

      make(
        "summary",
        "How to evaluate biblical evidence",
        guide
      );

      const principles = [
        [
          "Biblical testimony",
          "Identify what the biblical passage itself states."
        ],
        [
          "Primary historical sources",
          "Examine original inscriptions, manuscripts, artifacts and ancient accounts."
        ],
        [
          "Archaeological interpretation",
          "Distinguish physical discoveries from interpretations of their meaning."
        ],
        [
          "Scholarly analysis",
          "Compare scholarly arguments, methods, disagreements and limitations."
        ],
        [
          "Theological interpretation",
          "Distinguish doctrinal conclusions from independently established historical findings."
        ],
        [
          "Artificial intelligence",
          "Treat generated answers as research assistance rather than authoritative evidence."
        ]
      ];

      principles.forEach(([title, description]) => {
        make("h4", title, guide);
        make("p", description, guide);
      });

      const report = make(
        "details", null, panel
      );

      make(
        "summary",
        "Research indexing status",
        report
      );

      const loaders =
        window.DesertBibleIndex?.report() || [];

      if (!loaders.length) {
        make(
          "p",
          "Indexing results are not yet available.",
          report
        );
      }

      loaders.forEach(loader => {
        make(
          "p",
          `${loader.category}: ${loader.status}`,
          report
        );
      });

      make(
        "p",
        "Prototype disclosure: database coverage does not represent exhaustive research across every biblical passage.",
        panel,
        "integrity-muted"
      );
    }

    window.addEventListener(
      "desertbible:indexed",
      render
    );

    render();

    if (window.DesertBibleIndex) {
      window.DesertBibleIndex.initialize()
        .then(render)
        .catch(render);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initialize,
      { once: true }
    );
  } else {
    initialize();
  }
})();
