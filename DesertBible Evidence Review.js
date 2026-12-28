/* Scoped source checks, not independent peer review. See RESEARCH-INTEGRITY.md. */
(() => {
  "use strict";
  const patches = {
  "ARC-031": {
    "scope": "The inscription names Pilate and identifies his prefectural office; the museum's catalog dates it to 26–36 CE. Its English heading says procurator, but the reconstructed inscription gives prefect. It supplies no account of Jesus' trial.",
    "sources": [
      [
        "Israel Museum — Pilate inscription, IAA 1961-529",
        "https://www.imj.org.il/en/node/6580989",
        "Museum object catalog; inscription transcription"
      ]
    ]
  },
  "AD-067": {
    "scope": "The inscription names Pilate and identifies his prefectural office; the museum's catalog dates it to 26–36 CE. Its English heading says procurator, but the reconstructed inscription gives prefect. It supplies no account of Jesus' trial.",
    "sources": [
      [
        "Israel Museum — Pilate inscription, IAA 1961-529",
        "https://www.imj.org.il/en/node/6580989",
        "Museum object catalog; inscription transcription"
      ]
    ]
  },
  "HC-EVIDENCE-20": {
    "scope": "The inscription names Pilate and identifies his prefectural office; the museum's catalog dates it to 26–36 CE. Its English heading says procurator, but the reconstructed inscription gives prefect. It supplies no account of Jesus' trial.",
    "sources": [
      [
        "Israel Museum — Pilate inscription, IAA 1961-529",
        "https://www.imj.org.il/en/node/6580989",
        "Museum object catalog; inscription transcription"
      ]
    ]
  },
  "VE032": {
    "scope": "The inscription names Pilate and identifies his prefectural office; the museum's catalog dates it to 26–36 CE. Its English heading says procurator, but the reconstructed inscription gives prefect. It supplies no account of Jesus' trial.",
    "sources": [
      [
        "Israel Museum — Pilate inscription, IAA 1961-529",
        "https://www.imj.org.il/en/node/6580989",
        "Museum object catalog; inscription transcription"
      ]
    ]
  },
  "AD-064": {
    "scope": "Annals 15.44 reports the execution of Christus during Tiberius's reign under Pilate, and Christians in Rome. It is a later literary witness, not an eyewitness report; the passage does not identify Tacitus's information sources.",
    "sources": [
      [
        "Tufts University, Perseus — Tacitus, Annals 15.44 (Church and Brodribb translation)",
        "https://beta.perseus.tufts.edu/urn%3Acts%3AlatinLit%3Aphi1351.phi005.perseus-eng2%3A15.44/",
        "Ancient literary source, English translation"
      ]
    ]
  },
  "HC-EVIDENCE-24": {
    "scope": "Annals 15.44 reports the execution of Christus during Tiberius's reign under Pilate, and Christians in Rome. It is a later literary witness, not an eyewitness report; the passage does not identify Tacitus's information sources.",
    "sources": [
      [
        "Tufts University, Perseus — Tacitus, Annals 15.44 (Church and Brodribb translation)",
        "https://beta.perseus.tufts.edu/urn%3Acts%3AlatinLit%3Aphi1351.phi005.perseus-eng2%3A15.44/",
        "Ancient literary source, English translation"
      ]
    ]
  },
  "AD-062": {
    "scope": "The transmitted text of Antiquities 18.63–64 refers to Jesus and Pilate; 20.200 refers to James in relation to Jesus. The wording and authenticity of the first passage are disputed. These passages cannot be cited as uncontested independent proof of the resurrection.",
    "sources": [
      [
        "Josephus, Antiquities 18.63–64 — Whiston translation",
        "https://lexundria.com/j_aj/18.63-18.64/wst",
        "Ancient literary source, English translation"
      ],
      [
        "Josephus, Antiquities 20.200 — Whiston translation",
        "https://lexundria.com/j_aj/20.200/wst",
        "Ancient literary source, English translation"
      ],
      [
        "Alice Whealey — The Testimonium Flavianum (2015), chapter summary",
        "https://onlinelibrary.wiley.com/doi/10.1002/9781118325162.ch22",
        "Scholarship; public summary only"
      ]
    ]
  },
  "MS-001": {
    "scope": "The Israel Museum's object description identifies 1QIsaᵃ as a pre-Christian Hebrew manuscript containing all 66 chapters of Isaiah. The manuscript is a witness to textual transmission, not proof that every reading is identical or that a particular theological interpretation is correct.",
    "sources": [
      [
        "Israel Museum — Great Isaiah Scroll, digitized object description",
        "https://artsandculture.google.com/asset/NAEMzlf5AD5yOQ?hl=en",
        "Museum object description"
      ]
    ]
  },
  "ARC-028": {
    "scope": "The Israel Museum's object description identifies 1QIsaᵃ as a pre-Christian Hebrew manuscript containing all 66 chapters of Isaiah. The manuscript is a witness to textual transmission, not proof that every reading is identical or that a particular theological interpretation is correct.",
    "sources": [
      [
        "Israel Museum — Great Isaiah Scroll, digitized object description",
        "https://artsandculture.google.com/asset/NAEMzlf5AD5yOQ?hl=en",
        "Museum object description"
      ]
    ]
  },
  "VE041": {
    "scope": "The Israel Museum's object description identifies 1QIsaᵃ as a pre-Christian Hebrew manuscript containing all 66 chapters of Isaiah. The manuscript is a witness to textual transmission, not proof that every reading is identical or that a particular theological interpretation is correct.",
    "sources": [
      [
        "Israel Museum — Great Isaiah Scroll, digitized object description",
        "https://artsandculture.google.com/asset/NAEMzlf5AD5yOQ?hl=en",
        "Museum object description"
      ]
    ]
  },
  "AD-005": {
    "scope": "The Israel Museum's object description identifies 1QIsaᵃ as a pre-Christian Hebrew manuscript containing all 66 chapters of Isaiah. The manuscript is a witness to textual transmission, not proof that every reading is identical or that a particular theological interpretation is correct.",
    "sources": [
      [
        "Israel Museum — Great Isaiah Scroll, digitized object description",
        "https://artsandculture.google.com/asset/NAEMzlf5AD5yOQ?hl=en",
        "Museum object description"
      ]
    ]
  },
  "PF-EVIDENCE-great-isaiah-scroll-1qisaa": {
    "scope": "The Israel Museum's object description identifies 1QIsaᵃ as a pre-Christian Hebrew manuscript containing all 66 chapters of Isaiah. The manuscript is a witness to textual transmission, not proof that every reading is identical or that a particular theological interpretation is correct.",
    "sources": [
      [
        "Israel Museum — Great Isaiah Scroll, digitized object description",
        "https://artsandculture.google.com/asset/NAEMzlf5AD5yOQ?hl=en",
        "Museum object description"
      ]
    ]
  },
  "MS-034": {
    "scope": "The multi-institution Codex Sinaiticus project dates the manuscript to the fourth century and identifies its complete Greek New Testament and surviving Septuagint material, including annotations by correctors. This does not identify every original reading.",
    "sources": [
      [
        "Codex Sinaiticus Project — About the codex",
        "https://codexsinaiticus.org/en/codex/",
        "Manuscript project description"
      ],
      [
        "Codex Sinaiticus Project — Dating",
        "https://codexsinaiticus.org/en/codex/date.aspx",
        "Manuscript dating explanation"
      ]
    ]
  },
  "VE045": {
    "scope": "The multi-institution Codex Sinaiticus project dates the manuscript to the fourth century and identifies its complete Greek New Testament and surviving Septuagint material, including annotations by correctors. This does not identify every original reading.",
    "sources": [
      [
        "Codex Sinaiticus Project — About the codex",
        "https://codexsinaiticus.org/en/codex/",
        "Manuscript project description"
      ],
      [
        "Codex Sinaiticus Project — Dating",
        "https://codexsinaiticus.org/en/codex/date.aspx",
        "Manuscript dating explanation"
      ]
    ]
  },
  "HT-085": {
    "scope": "The multi-institution Codex Sinaiticus project dates the manuscript to the fourth century and identifies its complete Greek New Testament and surviving Septuagint material, including annotations by correctors. This does not identify every original reading.",
    "sources": [
      [
        "Codex Sinaiticus Project — About the codex",
        "https://codexsinaiticus.org/en/codex/",
        "Manuscript project description"
      ],
      [
        "Codex Sinaiticus Project — Dating",
        "https://codexsinaiticus.org/en/codex/date.aspx",
        "Manuscript dating explanation"
      ]
    ]
  },
  "AD-019": {
    "scope": "The multi-institution Codex Sinaiticus project dates the manuscript to the fourth century and identifies its complete Greek New Testament and surviving Septuagint material, including annotations by correctors. This does not identify every original reading.",
    "sources": [
      [
        "Codex Sinaiticus Project — About the codex",
        "https://codexsinaiticus.org/en/codex/",
        "Manuscript project description"
      ],
      [
        "Codex Sinaiticus Project — Dating",
        "https://codexsinaiticus.org/en/codex/date.aspx",
        "Manuscript dating explanation"
      ]
    ]
  },
  "ARC-022": {
    "scope": "Oxford's object entry identifies BM 90920 as a Babylonian foundation cylinder describing Cyrus's conquest of Babylon in 539 BCE. The published translation describes restoration in Babylonian terms; it does not name Jerusalem or reproduce Ezra's decree.",
    "sources": [
      [
        "University of Oxford Cabinet — Cyrus Cylinder, BM 90920",
        "https://www.cabinet.ox.ac.uk/node/2361",
        "Object description and bibliography"
      ],
      [
        "Livius — Cyrus Cylinder, translation",
        "https://www.livius.org/sources/content/cyrus-cylinder/cyrus-cylinder-translation",
        "Ancient inscription, modern translation"
      ]
    ]
  },
  "AD-047": {
    "scope": "Oxford's object entry identifies BM 90920 as a Babylonian foundation cylinder describing Cyrus's conquest of Babylon in 539 BCE. The published translation describes restoration in Babylonian terms; it does not name Jerusalem or reproduce Ezra's decree.",
    "sources": [
      [
        "University of Oxford Cabinet — Cyrus Cylinder, BM 90920",
        "https://www.cabinet.ox.ac.uk/node/2361",
        "Object description and bibliography"
      ],
      [
        "Livius — Cyrus Cylinder, translation",
        "https://www.livius.org/sources/content/cyrus-cylinder/cyrus-cylinder-translation",
        "Ancient inscription, modern translation"
      ]
    ]
  },
  "VE031": {
    "scope": "Oxford's object entry identifies BM 90920 as a Babylonian foundation cylinder describing Cyrus's conquest of Babylon in 539 BCE. The published translation describes restoration in Babylonian terms; it does not name Jerusalem or reproduce Ezra's decree.",
    "sources": [
      [
        "University of Oxford Cabinet — Cyrus Cylinder, BM 90920",
        "https://www.cabinet.ox.ac.uk/node/2361",
        "Object description and bibliography"
      ],
      [
        "Livius — Cyrus Cylinder, translation",
        "https://www.livius.org/sources/content/cyrus-cylinder/cyrus-cylinder-translation",
        "Ancient inscription, modern translation"
      ]
    ]
  },
  "HC-EVIDENCE-17": {
    "scope": "Oxford's object entry identifies BM 90920 as a Babylonian foundation cylinder describing Cyrus's conquest of Babylon in 539 BCE. The published translation describes restoration in Babylonian terms; it does not name Jerusalem or reproduce Ezra's decree.",
    "sources": [
      [
        "University of Oxford Cabinet — Cyrus Cylinder, BM 90920",
        "https://www.cabinet.ox.ac.uk/node/2361",
        "Object description and bibliography"
      ],
      [
        "Livius — Cyrus Cylinder, translation",
        "https://www.livius.org/sources/content/cyrus-cylinder/cyrus-cylinder-translation",
        "Ancient inscription, modern translation"
      ]
    ]
  },
  "PF-EVIDENCE-cyrus-cylinder": {
    "scope": "Oxford's object entry identifies BM 90920 as a Babylonian foundation cylinder describing Cyrus's conquest of Babylon in 539 BCE. The published translation describes restoration in Babylonian terms; it does not name Jerusalem or reproduce Ezra's decree.",
    "sources": [
      [
        "University of Oxford Cabinet — Cyrus Cylinder, BM 90920",
        "https://www.cabinet.ox.ac.uk/node/2361",
        "Object description and bibliography"
      ],
      [
        "Livius — Cyrus Cylinder, translation",
        "https://www.livius.org/sources/content/cyrus-cylinder/cyrus-cylinder-translation",
        "Ancient inscription, modern translation"
      ]
    ]
  },
  "ARC-007": {
    "scope": "The British Museum's educational material identifies the palace reliefs as representations of the Assyrian capture of Lachish in 701 BCE. Royal victory imagery presents the Assyrian perspective and is not a neutral report of every event.",
    "sources": [
      [
        "British Museum — Stone relief of the siege of Lachish, teacher resource",
        "https://www.britishmuseum.org/sites/default/files/2019-09/Arab_World_Resource_Web.pdf#page=27",
        "Museum educational object description, printed page 13"
      ]
    ]
  },
  "VE026": {
    "scope": "The British Museum's educational material identifies the palace reliefs as representations of the Assyrian capture of Lachish in 701 BCE. Royal victory imagery presents the Assyrian perspective and is not a neutral report of every event.",
    "sources": [
      [
        "British Museum — Stone relief of the siege of Lachish, teacher resource",
        "https://www.britishmuseum.org/sites/default/files/2019-09/Arab_World_Resource_Web.pdf#page=27",
        "Museum educational object description, printed page 13"
      ]
    ]
  },
  "HC-EVIDENCE-11": {
    "scope": "The British Museum's educational material identifies the palace reliefs as representations of the Assyrian capture of Lachish in 701 BCE. Royal victory imagery presents the Assyrian perspective and is not a neutral report of every event.",
    "sources": [
      [
        "British Museum — Stone relief of the siege of Lachish, teacher resource",
        "https://www.britishmuseum.org/sites/default/files/2019-09/Arab_World_Resource_Web.pdf#page=27",
        "Museum educational object description, printed page 13"
      ]
    ]
  },
  "PF-EVIDENCE-lachish-reliefs": {
    "scope": "The British Museum's educational material identifies the palace reliefs as representations of the Assyrian capture of Lachish in 701 BCE. Royal victory imagery presents the Assyrian perspective and is not a neutral report of every event.",
    "sources": [
      [
        "British Museum — Stone relief of the siege of Lachish, teacher resource",
        "https://www.britishmuseum.org/sites/default/files/2019-09/Arab_World_Resource_Web.pdf#page=27",
        "Museum educational object description, printed page 13"
      ]
    ]
  }
};
  const checkedOn = "2026-12-28";
  function annotate(record) {
    const patch = Object.prototype.hasOwnProperty.call(patches, record.id) ? patches[record.id] : null;
    const citations = (Array.isArray(record.citations) ? record.citations : []).filter(c =>
      c && typeof c.title === "string" && c.title.trim() && typeof c.url === "string" && /^https:\/\/[^\s/]+/i.test(c.url)
    ).map(c => ({
      ...c, reviewStatus: "not-checked",
      linkKind: /^(?:https:\/\/[^/]+\/?(?:[?#].*)?|https:\/\/[^/]+\/(?:en|collection|collections|research|resources|library|catalog|rinap)\/?(?:[?#].*)?)$/i.test(c.url)
        || /collection catalogue|research collection|classical texts/i.test(c.title) ? "general research lead" : "unreviewed reference"
    }));
    if (patch) for (const [title,url,sourceType] of patch.sources.slice().reverse()) {
      const index = citations.findIndex(c => c.url === url);
      if (index >= 0) citations.splice(index, 1);
      citations.unshift({title,url,sourceType,reviewStatus:"scope-checked",linkKind:"specific source",checkedOn});
    }
    return {...record,citations,reviewStatus:"not-independently-reviewed",
      sourceReview:patch ? {status:"scope-checked",checkedOn,scope:patch.scope} : {status:"not-checked"}};
  }
  function ground(answer, sources, getRecord) {
    const fail = reason => ({ok:false, reason, text:"A traceable answer could not be established. Use Scripture and the research library below to investigate.",sources:[]});
    if (typeof answer !== "string" || !answer.trim() || answer.length > 18000 || !Array.isArray(sources) || sources.length > 40) return fail("invalid response");
    const refs = [...new Set(Array.from(answer.matchAll(/\[(\d+)\]/g),m=>Number(m[1])))];
    if (!refs.length || refs.length > 20 || refs.some(n=>!Number.isSafeInteger(n)||n<1)) return fail("missing or invalid numbered sources");
    // Reject model-generated links and unsupported reference syntax, rather than presenting them as verified.
    if (/(?:https?:\/\/|www\.|\[[\d,;\s–-]+\]\s*\()/i.test(answer)) return fail("unreviewed external link");
    const canonical = [];
    for (const number of refs) {
      const matches = sources.filter(s=>s && Number(s.number)===number);
      if (matches.length !== 1 || typeof matches[0].id !== "string") return fail("ambiguous source");
      const record = getRecord(matches[0].id);
      if (!record || !record.citations?.length) return fail("unknown or uncited record");
      if (!record.citations.some(c=>c.reviewStatus==="scope-checked")) return fail("source has not received a scoped check");
      canonical.push({...record,number});
    }
    // This is a reference-integrity check, not semantic fact checking.
    return {ok:true,text:answer,sources:canonical};
  }
  window.DesertBibleEvidenceReview = Object.freeze({annotate,ground});
})();
