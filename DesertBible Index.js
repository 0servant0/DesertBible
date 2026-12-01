(() => {
  "use strict";

  const loaders = [
    ["Culture & daily life", openCultureDailyLife],
    ["Prophecy & fulfillment", openProphecyFulfillment],
    ["Visual exploration", openVisualExploration],
    ["Original languages", openOriginalLanguages],
    ["Archaeology", openArchaeology],
    ["Theology", openTheology],
    ["Manuscripts", openManuscripts],
    ["Places & geography", openPlacesGeography],
    ["Literary analysis", openLiteraryAnalysis],
    ["Historical context", openHistoricalContextResearch],
    ["Historical timeline", openHistoricalTimeline],
    ["Ancient documents", openAncientDocuments],
    ["Scholarly commentary", openScholarlyCommentary]
  ];

  let pending = null;
  const report = [];

  function initialize() {

    if (pending) return pending;

    pending = (async () => {

      if (!window.DesertBibleDatabase) {
        throw new Error("Research database unavailable.");
      }

      for (const [category, loader] of loaders) {

        const before =
          DesertBibleDatabase.statistics().totalRecords;

        try {

          await loader(null);

          const after =
            DesertBibleDatabase.statistics().totalRecords;

          report.push({
            category,
            status: after > before
              ? "Indexed"
              : "No new records",
            added: after - before
          });

        } catch (error) {

          report.push({
            category,
            status: "Failed",
            error: error.message
          });

          console.error(
            `DesertBible indexing: ${category}`,
            error
          );

        }

        await new Promise(resolve =>
          setTimeout(resolve, 0)
        );

      }

      console.table(report);

      window.dispatchEvent(
        new CustomEvent("desertbible:indexed", {
          detail: {
            report: [...report],
            statistics:
              DesertBibleDatabase.statistics()
          }
        })
      );

      return [...report];

    })();

    return pending;

  }

  window.DesertBibleIndex = Object.freeze({
    initialize,
    report: () => report.map(item => ({ ...item }))
  });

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
