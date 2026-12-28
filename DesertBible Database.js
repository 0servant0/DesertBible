(() => {
  "use strict";

  const records = new Map();

  function normalize(value) {
    return String(value ?? "")
      .normalize("NFKC")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function register(record) {
    if (!record || typeof record !== "object") {
      throw new Error("Invalid research record.");
    }

    const required = [
      "id",
      "title",
      "category",
      "description"
    ];

    required.forEach(field => {
      if (
        typeof record[field] !== "string" ||
        !record[field].trim()
      ) {
        throw new Error(
          `Missing research field: ${field}`
        );
      }
    });

    if (records.has(record.id)) {
      throw new Error(
        `Duplicate research ID: ${record.id}`
      );
    }

    record = window.DesertBibleEvidenceReview.annotate(record);
    const citations = Array.isArray(record.citations)
      ? record.citations.filter(source => {
          try {
            const url = new URL(source.url);
            return source.title &&
              url.protocol === "https:";
          } catch (_) {
            return false;
          }
        })
      : [];

    const entry = {
      id: record.id,
      title: record.title,
      category: record.category,
      description: record.description,
      date: record.date || "",
      provenance: record.provenance || "",
      significance: record.significance || "",
      limitations: record.limitations || "",
      evidenceType: record.evidenceType || "",
      passages: Array.isArray(record.passages)
        ? [...record.passages]
        : [],
      citations,
      sourceReview: record.sourceReview,
      reviewStatus: "not-independently-reviewed"
    };

    entry.searchText = normalize([
      entry.title,
      entry.category,
      entry.description,
      entry.date,
      entry.provenance,
      entry.significance,
      entry.limitations,
      ...entry.passages
    ].join(" "));

    records.set(entry.id, entry);

    return entry.id;
  }

  function get(id) {
    const record = records.get(id);

    return record
      ? JSON.parse(JSON.stringify(record))
      : null;
  }

  function all() {
    return Array.from(records.keys()).map(get);
  }

  function search(query, options = {}) {
    const text = normalize(query);

    if (!text) return [];

    const words = [...new Set(
      text.match(/[\p{L}\p{N}]+/gu) || []
    )];

    const stopWords = new Set([
      "the", "a", "an", "of", "is", "was",
      "are", "what", "who", "where", "when",
      "how", "and", "in", "to", "about",
      "tell", "me", "does", "did", "for"
    ]);

    const terms = words.filter(
      word => !stopWords.has(word)
    );

    if (!terms.length) return [];

    const limit = Math.max(
      1,
      Math.min(100, Number(options.limit) || 20)
    );

    const matches = [];

    records.forEach(record => {
      if (
        options.category &&
        normalize(record.category) !==
          normalize(options.category)
      ) return;

      let score = 0;

      const title = normalize(record.title);

      if (title.includes(text)) score += 30;
      if (record.searchText.includes(text)) {
        score += 15;
      }

      terms.forEach(term => {
        if (title.includes(term)) score += 8;

        if (
          record.passages.some(
            passage => normalize(passage).includes(term)
          )
        ) score += 5;

        if (record.searchText.includes(term)) {
          score += 2;
        }
      });

      if (score > 0) {
        matches.push({
          record: get(record.id),
          score
        });
      }
    });

    return matches
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  function statistics() {
    const categories = {};

    let citedRecords = 0;

    records.forEach(record => {
      categories[record.category] =
        (categories[record.category] || 0) + 1;

      if (record.citations.length) {
        citedRecords++;
      }
    });

    return {
      totalRecords: records.size,
      citedRecords,
      categories
    };
  }

 function assessRecord(record) {
    const citations = Array.isArray(record.citations)
      ? record.citations
      : [];

    const checks = {
      description: Boolean(record.description?.trim()),
      citations: citations.length > 0,
      provenance: Boolean(record.provenance?.trim()),
      limitations: Boolean(record.limitations?.trim()),
      evidenceType: Boolean(record.evidenceType?.trim())
    };

    const missing = Object.keys(checks)
      .filter(key => !checks[key]);

    return {
      id: record.id,
      title: record.title,
      category: record.category,
      citationCount: citations.length,
      sourceReview: record.sourceReview,
      checkedSources: citations.filter(c => c.reviewStatus === "scope-checked").length,
      generalLeads: citations.filter(c => c.linkKind === "general research lead").length,
      reviewStatus: "Not independently reviewed",
      documentationStatus: missing.length === 0
        ? "Documentation fields complete"
        : "Documentation incomplete",
      checks,
      missing,
      independentlyVerified: false
    };
  }

  function integrity(id) {
    const record = records.get(id);

    return record
      ? assessRecord(record)
      : null;
  }

  function audit() {
    const assessments = Array.from(
      records.values(),
      assessRecord
    );

    return {
      totalRecords: assessments.length,

      recordsWithCitations: assessments.filter(
        item => item.checks.citations
      ).length,

      recordsWithoutCitations: assessments.filter(
        item => !item.checks.citations
      ).length,

      recordsWithProvenance: assessments.filter(
        item => item.checks.provenance
      ).length,

      recordsWithLimitations: assessments.filter(
        item => item.checks.limitations
      ).length,

      documentedRecords: assessments.filter(
        item => item.missing.length === 0
      ).length,

      scopedSourceCheckedRecords: assessments.filter(item => item.checkedSources > 0).length,
      generalResearchLeads: assessments.reduce((sum,item) => sum + item.generalLeads, 0),
      independentlyVerifiedRecords: 0,

      records: assessments
    };
  }  

window.DesertBibleDatabase = Object.freeze({
    register,
    get,
    all,
    search,
    statistics,
    integrity,
    audit
  });
})();







 
