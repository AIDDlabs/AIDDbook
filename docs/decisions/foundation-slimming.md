# Decisions: Slim the working model

> Record the decisions to make the AIDDbot references shorter and goal-oriented.

Date: 2026-12-19. Status: done in [R0031](../process/requests/archive/R0031.slim-working-model.request.md).

## Context

`docs/aiddbot/foundation.md` has 3058 words and 501 lines. Section 6 (change model) uses about 230 lines.
Some sections repeat the templates: the log format, the session notes example, the frontmatter examples, and the Gherkin example.
The [Playbooks](../process/process.playbook.md) and [SDLC-SDD.md](../aiddbot/SDLC-SDD.md) now state goals and reasons instead of steps.

## Decisions

| # | Decision | Reason |
|---|---|---|
| 1 | Write the AIDDbot references mainly for agents. | The public site explains the model to humans. Agents need rules and their reasons. |
| 2 | Move section 6 to a new `docs/aiddbot/change-model.md`. Keep the general model in `foundation.md`. | The change model is operational. It is almost half of the file. The aiddbot README already lists it as a separate reference. |
| 3 | Remove content that the templates repeat. Give the rule and its reason in one line, and link the template. | The template is the source of the format. Two copies drift apart. |
| 4 | Delete `change-model.draft.md`. | It only points to section 6. R0008 and Git keep the history. |
| 5 | Apply the 100-line limit to the files in `docs/aiddbot/`. | The limit gives a clear target. The framework must follow its own rule. |
| 6 | Update all links to moved sections, also in archived Requests. | No link must break. R0029 set this precedent. |
| 7 | Link templates with relative repository paths. | They stay current and local checks can verify them. AIDDbot can adapt them later. |
| 8 | Use Request R0031 with no affected Spec. | The change alters the framework, moves anchors, and deletes a file. The Request keeps the reason and the checks. |

## Scope for R0031

- `foundation.md`: Sections 1 to 5, 7, 8, and 9, in 100 lines or less.
- `change-model.md`: Paths, storage, IDs, links, metadata, and tracing, in 100 lines or less.
- `SDLC-SDD.md`, `docs/aiddbot/README.md`, the Playbook exception list, and archived Requests: Update the links and the text.
- `src/pages/AIDD-Catalog.astro`: Point the metadata link to `change-model.md`.
- Links to update: five to `foundation.md#6-change-artifacts-and-paths` and one to `foundation.md#use-common-request-and-spec-metadata`.

## Open questions

- Must the public site and the AIDDbot references share one source? Now the site repeats parts of the model by hand.
- Is a complete Spec-first procedure necessary? It is an open decision in `foundation.md`.
- Where must log storage and retention rules go? It is an open decision in `foundation.md`.
- Must the AGENTS.md template link to `change-model.md`, so that agents find the ID and metadata rules?
