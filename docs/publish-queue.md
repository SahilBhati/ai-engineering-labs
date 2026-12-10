# Publish queue

Items the `/publish` skill may turn into site pages or docs. Only items with
status `approved` are worked on, one per run. The owner approves items. Sources
that are not already in this repository are staged in `publish-staging/`, which
git ignores.

Statuses: `proposed` → `approved` → `ready for review (branch …)` → `published`.

**Standing permission (owner, 2026-11-04):** commit and push every change right away
(batch only when offline). The personal-data check and, for `site/`, the site-qe gate
still run before every push; a failing check stops the push.

**Earlier standing permission (owner, 2026-11-02):** changes under `site/` (and this queue
file) may be committed, pushed and merged to `main` without asking, because the
site isn't announced yet. Everything else still needs the owner's yes: other
folders, enabling hosting, announcing the site. The personal-data check stays
mandatory.

| # | Item | Source | Status |
| --- | --- | --- | --- |
| 1 | Site skeleton under `site/`; see **Site brief** below | none | published (2026-11-02) |
| 2 | Lesson 1: tokens, embeddings, basics, attention (interactive, no answer store) | `publish-staging/lesson-1.1-1.3.html` | published (2026-11-02) |
| 4 | Lesson 2: the transformer block, sampling, the KV cache (interactive, no answer store) | `publish-staging/lesson-1.4-1.6.html` | published (2026-11-02) |
| 3 | AGF docs: README refresh for the profile mechanism, plus `docs/agf.md` explaining the factory model | `tools/agf/` | proposed |
| 5 | Glossary page `site/glossary/`: lesson terms plus hardware and serving terms, each linked to the step that teaches it (brief: owner handoff 2026-12-04) | lesson pages, quiz banks | published (2026-12-04) |
| 6 | Data structures reference `site/data-structures/`: 13 structures, built-ins and costs for Java, Python and JavaScript (language picker, remembered), doc links per language, problem → structure table (brief: owner handoff 2026-12-07) | Java SE 21 API docs, docs.python.org, MDN | published (2026-12-09) |

## Site brief (approved by the owner with item 1, 2026-11-02)

Reference for *structure only*: aihero.dev, a learning site built around free
tutorials, courses and events, where public pages also exist as Markdown for
agents. Build our own identity: never reuse its name, copy, logo or visual style.

- **Positioning line:** LLM internals and AI infrastructure, explained for software
  engineers by building things.
- **Content types:** Lessons (interactive, grouped into courses, e.g. "LLM
  Foundations for engineers"), Write-ups (labs and projects with measured
  results), Tools (AGF), About (short portfolio).
- **Home:** positioning line, latest lessons, featured project, tools, about.
- **Agent-readable:** every content page also as `.md`, plus a `/llms.txt` index.
- **Build:** static HTML/CSS/JS, no build step, no dependencies, phone-first,
  light and dark themes, served from `site/` by any static host.
- **Hosting:** GitHub Pages, approved by the owner 2026-11-02, unannounced. Served
  from the `gh-pages` branch (a subtree split of `site/`) at
  https://sahilbhati.github.io/ai-engineering-labs/
