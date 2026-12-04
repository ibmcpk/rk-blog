# Project policies

Read this file before starting each change. Check the request against these policies and the current project state before editing, generating or publishing anything.

- Highlight any material conflict to the user and identify the affected work. Resolve it before proceeding with that work: follow a clear, more recent user correction and update the relevant policy, or ask the user when the intended resolution is unclear. Work that does not depend on the conflict may continue.
- Treat these as the current user preferences, not immutable rules. Do not silently discard or reinterpret them. Record any newly agreed standing policy here and remove or revise superseded ones.
- Preserve unrelated changes and existing content. Validate the parts affected by each change and report any important limitation honestly.

## Site and content

- Keep navigation minimal: notes, ideas and who. The overall voice is warm, soft-spoken and unassuming; express the academic personality primarily through design rather than excessive biography or claims of being first.
- The visual identity centres on the nuqta: a single dot, with subtle Islamic geometric design and an ascending, celestial mood. Use the blue-green and light colours inspired by Bulleh Shah's resting place; retain an academic, stoic character and accessible readability.
- Who: maths, chemistry and physics in Lahore; no Elsewhere section.
- Ideas: begin with the Bulleh Shah extract and a link to the complete poem. Each idea is one English paragraph followed by one Urdu paragraph that continues the conversation rather than translating it. Urdu should be everyday language mixed with English words, set in Nastaleeq.
- Notes: do not add posts on assessment criteria. Keep separate MYP and DP maths and physics formula booklets, grouped by common ideas and uses rather than the official IB booklet order. Each has a small formula-recall quiz.
- An Apple is a maximum-five-minute entry memory ticket connecting the previous lesson to the current one. Each formula booklet's Apple is separately downloadable as a PDF: multiple-choice questions followed by short fill-in-the-blanks, questions on one page and the answer key on the next.

## Generated PDFs

- Notes are available as PDFs. Generated notes and Apples use an A4, 12-point, Word 2003-style layout with plain, legible text. Tinos is the current Times-compatible substitute, not the proprietary Times New Roman; do not claim the output is an exact Microsoft Word rendering.
- Every page has a linked `rashidkhalid.pk` footer; show the page number only when the document has more than one page.
- Add the single nuqta and geometric arch as unobtrusive branding to generated PDFs. Keep the mark out of the text area; do not compromise the plain document layout, legibility or quiz pagination. Uploaded PDFs are supplied by their author and are not modified by the generator.
- Generate PDFs from the checked-in note and Apple sources; keep generated output out of version control. Keep the CMS configuration consistent with content fields and paths.

## Publishing and verification

- The site is published on GitHub Pages at `rashidkhalid.pk`; Cloudflare hosts its DNS. Preserve email records and existing domain configuration unless the user asks to change them.
- For changes to the site, run the relevant build and checks. For PDF changes, inspect the generated PDFs, including A4 size, branding placement, footer, page numbers and both Apple pages. Use `npm test`, `npm run check`, `npm run lint`, and `npm run format:check` when applicable.
