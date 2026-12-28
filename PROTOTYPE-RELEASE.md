# DesertBible prototype release — December 28, 2026

This is a tester release, not a declaration that the entire research corpus has been independently verified. The public research index and Scripture study tools are free. The AI preview is restricted to invited testers and requires backend authentication.

## Release checks

Run `node --test tests/*.test.cjs` in this repository. The deterministic suite tests all 13 category loaders, exact parity of 1,173 indexed and published records, local script/style references and JavaScript parsing, public/AI separation at the frontend, source canonicalization and rejection of missing, duplicate, unknown or unreviewed source IDs.

Passed locally: 7 tests. Live desktop checks also confirmed the updated homepage, Pilate search, source scope and correction panel, John 18 reading and verse research panel, closing the panel, My Studies note save and persistence after reload, and Settings feedback link. The test note was removed. A live search ranking issue was corrected with a regression test. Cross-device layout, all third-party Scripture API/translation paths, and real AI endpoint authentication/limits still require tests; the credential and Worker source were not available to the release reviewer. Citation coverage is 798/1,173; 375 records lack citations, 25 have narrowly scoped source checks, and no full records have completed independent scholarly review.

## Tester instructions

1. Discover: search for Pilate, Dead Sea Scrolls, and John 18:28. Check relevance, ease of navigation and source links.
2. Read Scripture: open Matthew, jump to a chapter, select a verse, open a research category, then close the detail panel. Check translation switching and loading/errors.
3. Research library: open a record, follow a citation, save a bookmark or note, and return to Scripture.
4. My Studies: organize notes, create a flashcard, reload the page, export a backup and check that the saved work is retained.
5. Repeat on phone and desktop; check contrast, text size and usability.
6. Invited AI tester: use the private preview password supplied separately. Ask a sourced and an unsupported question. Confirm sources and limitations; report a fabricated or inconsistent answer. Do not include confidential information.
7. Settings → Help improve DesertBible opens a GitHub feedback draft. Individual research records offer a correction draft with their record ID. Both require voluntary submission and may require GitHub sign-in. Public issue drafts must not include personal study notes or passwords.

## Release control

Previous live main commit: 44964e7728cb5755be3b4e1c5ef6548ae93af6f4. Keep a backup branch before updating main. Do not force push; make subsequent corrections on the development branch. If a severe regression occurs, restore the prior site contents with a new commit and preserve history.

See [RESEARCH-INTEGRITY.md](RESEARCH-INTEGRITY.md) for the ongoing accuracy review process.
