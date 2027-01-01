(() => {
  "use strict";

  function initialize() {
    const sources = document.getElementById("sources");
    const database = window.DesertBibleDatabase;

    if (!sources || !database) return;

    const panel = document.createElement("section");
    panel.id = "dbIntegrityDashboard";
    panel.className = "panel";

    const directory = sources.querySelector(".db-source-list")?.parentElement;
    if (directory) {
      const drawer = document.createElement("details");
      drawer.className = "panel";
      const summary = document.createElement("summary");
      summary.textContent = "Source collections & evidence standards";
      drawer.append(summary);
      directory.before(drawer);
      drawer.append(directory);
    }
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

      const covenant = make("div", null, panel, "integrity-note");
      make("h3", "Our commitment to truth", covenant);
      make("p", "DesertBible is founded on Jesus Christ and committed to studying Scripture faithfully (John 14:6; Acts 17:11; 1 Thessalonians 5:21). We distinguish biblical testimony, Christian convictions, historical evidence and scholarly interpretation. We will acknowledge uncertainty and correct errors rather than overstate evidence.", covenant);
      const example = make("button","Inspect the Pilate inscription record →",panel);
      example.type = "button";
      example.onclick = () => window.DesertBibleNavigator.openResearchRecord("ARC-031");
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

      metric(grid, audit.scopedSourceCheckedRecords, "Records with a scoped source check");
      metric(grid, audit.generalResearchLeads, "General research links (occurrences)");
      make("p", "A scoped source check applies only to the stated claim or fact, not the entire record. General collection links are starting points, not claim-level citations.", panel);
      const coverageDetails = make("details",null,panel);
      make("summary","Citation and documentation statistics",coverageDetails);
      make("h3", "Citation coverage", coverageDetails);

      make(
        "p",
        `${percentage(
          audit.recordsWithCitations,
          audit.totalRecords
        )}% of indexed records contain citations.`,
        coverageDetails
      );

      progress(
        coverageDetails,
        audit.recordsWithCitations,
        audit.totalRecords
      );

      const note = make(
        "div", null, coverageDetails, "integrity-note"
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

      make("h3", "Documentation coverage", coverageDetails);

      const documentation = make(
        "div", null, coverageDetails, "integrity-grid"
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

      const reviewed = make("details", null, panel);
      make("summary", "Explore scoped source checks", reviewed);
      audit.records.filter(item=>item.checkedSources).forEach(item=>{
        const entry = make("article", null, reviewed, "integrity-category");
        make("strong", item.title + " · " + item.category, entry);
        make("p", item.sourceReview.scope, entry);
        make("small", item.id + " · " + item.sourceReview.checkedOn, entry);
        (database.get(item.id)?.citations || []).filter(c=>c.reviewStatus==="scope-checked").forEach(c=>{
          const link = make("a", c.title, entry); link.href=c.url; link.target="_blank"; link.rel="noopener noreferrer";
          link.style.display="block";
        });
      });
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

        const gaps = make(
        "details", null, panel
      );

      make(
        "summary",
        "Explore research coverage gaps",
        gaps
      );

      make(
        "p",
        "Identify records requiring additional documentation, citations and scholarly review.",
        gaps
      );

      const gapTypes = [
        {
          title: "Missing citations",
          key: "citations",
          description:
            "Records requiring supporting source references."
        },
        {
          title: "Missing provenance",
          key: "provenance",
          description:
            "Records requiring documentation of their historical or material origin."
        },
        {
          title: "Missing limitations",
          key: "limitations",
          description:
            "Records requiring clarification of what their evidence can and cannot establish."
        },
        {
          title: "Missing evidence classification",
          key: "evidenceType",
          description:
            "Records requiring identification of their evidence type."
        },
        {
          title: "Missing description",
          key: "description",
          description:
            "Records requiring a documented explanation."
        }
      ];

      const filter = make(
        "select", null, gaps
      );

      filter.setAttribute(
        "aria-label",
        "Filter research documentation gaps"
      );

      filter.style.cssText = `
        width: 100%;
        padding: 12px;
        margin: 12px 0;
        background: #191c18;
        color: #f2eee4;
        border: 1px solid #34392f;
        border-radius: 10px;
      `;

      gapTypes.forEach(type => {
        const count = audit.records.filter(
          record => record.checks[type.key] === false
        ).length;

        const option = make(
          "option",
          `${type.title} (${count})`,
          filter
        );

        option.value = type.key;
      });

      const results = make(
        "div", null, gaps
      );

      const pageSize = 20;
      let currentPage = 0;

      function renderGaps() {
        results.replaceChildren();

        const selected = gapTypes.find(
          type => type.key === filter.value
        );

        if (!selected) return;

        const missing = audit.records.filter(
          record =>
            record.checks[selected.key] === false
        );

        missing.sort((a, b) =>
          String(a.title || "").localeCompare(
            String(b.title || "")
          )
        );

        const pages = Math.max(
          1,
          Math.ceil(missing.length / pageSize)
        );

        currentPage = Math.min(
          currentPage, pages - 1
        );

        make(
          "h3",
          selected.title,
          results
        );

        make(
          "p",
          selected.description,
          results,
          "integrity-muted"
        );

        make(
          "p",
          `${missing.length.toLocaleString()} affected research records`,
          results
        );

        if (!missing.length) {
          make(
            "p",
            "No missing fields of this type were detected. This does not establish factual accuracy.",
            results,
            "integrity-note"
          );

          return;
        }

        const start = currentPage * pageSize;

        missing
          .slice(start, start + pageSize)
          .forEach(record => {
            const entry = make(
              "div",
              null,
              results,
              "integrity-category"
            );

            make(
              "strong",
              record.title || "Untitled record",
              entry
            );

            make(
              "p",
              (record.category || "Unclassified") + " · " + record.id,
              entry,
              "integrity-muted"
            );

            make(
              "p",
              `Missing documentation fields: ${
                record.missing.length
              }`,
              entry,
              "integrity-muted"
            );

            const detail = make(
              "details", null, entry
            );

            make(
              "summary",
              "View documentation requirements",
              detail
            );

            gapTypes
              .filter(type =>
                record.missing.includes(type.key)
              )
              .forEach(type => {
                make(
                  "p",
                  type.description,
                  detail
                );
              });

            make(
              "p",
              "Review status: Not independently reviewed",
              detail,
              "integrity-muted"
            );
          });

        const navigation = make(
          "div", null, results
        );

        navigation.style.cssText = `
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 20px;
        `;

        const previous = make(
          "button", "Previous", navigation
        );

        previous.type = "button";
        previous.disabled = currentPage === 0;

        previous.addEventListener("click", () => {
          currentPage--;
          renderGaps();
        });

        make(
          "span",
          `Page ${currentPage + 1} of ${pages}`,
          navigation
        );

        const next = make(
          "button", "Next", navigation
        );

        next.type = "button";
        next.disabled = currentPage >= pages - 1;

        next.addEventListener("click", () => {
          currentPage++;
          renderGaps();
        });
      }

      filter.addEventListener("change", () => {
        currentPage = 0;
        renderGaps();
      });

      renderGaps();

      make(
        "p",
        "Coverage gaps identify missing documentation within indexed records. They do not measure complete biblical coverage or determine whether a historical claim is true.",
        gaps,
        "integrity-note"
      );

      const guide = make(
        "details", null, panel
      );

      make(
        "summary",
        "How to evaluate biblical evidence",
        guide
      );

      example.before(guide);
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

    if (window.DesertBibleIndex) {
      make("p","Loading the research collection…",panel).setAttribute("role","status");
      window.DesertBibleIndex.initialize().then(report=>{
        render();
        if (report.some(item=>item.status!=="Indexed")) {
          panel.prepend(make("p","Some collections did not load. These totals cover only available records.",panel,"integrity-note"));
        }
      },()=>{
        panel.replaceChildren();
        make("p","The collection could not be loaded. Reload to check coverage.",panel);
      });
    } else render();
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
