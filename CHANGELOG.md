# Changelog

> See what changed for readers of AIDDbook. A goal that is met leaves the [ROADMAP](ROADMAP.md) and comes here.

## 1.10.1 · 2027-01-02

- Tell us what fails, or what can be better, with one [issue](https://github.com/AIDDlabs/AIDDbook/issues/new). Your agent can write it, and asks you before it opens it.
- Read how to start in Spanish, in one line of the README of [AIDDbase](https://github.com/AIDDlabs/AIDDbase).

## 1.10.0 · 2027-01-02

- Understand [AIDDbase](https://github.com/AIDDlabs/AIDDbase) when you open it: its README now tells what it is, how to start, and what each document answers.
- Start with one prompt in a new or an existing project. The agent shows one plan, with the profile and the language, and changes nothing before you approve it.
- Keep your `CLAUDE.md`, if you have one: the agent connects it to `AGENTS.md`.
- **Removed:** the steps to update from earlier versions, the badges, and the legacy documents in the [README template](examples/templates/README.md).

## 1.9.1 · 2027-01-01

- Trust the version badge: GitHub adds the tag of a release only after it compares the public site.
- See the current year at the bottom of each page.

## 1.9.0 · 2027-01-01

- Document only what your project needs, with three profiles: Lite (README, AGENTS, and STATUS), Standard (also ROADMAP and `specs/`), and Full. Your agent proposes one, and the [README template](examples/templates/README.md) tells how to go to a higher one without a loss of content.
- Use AIDD in a project without software. See the examples [AstroNight](examples/AstroNight/README.md) (Lite) and [AstroClub](examples/AstroClub/README.md) (Standard).
- Find the documents of each profile in the [Catalog](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html).
- Write the Specs of a new project in `specs/`. An existing project can keep `docs/programming/specs/`.
- See the symbol `A_` with a blue A in the browser tab too.

## 1.8.0 · 2026-12-31

- Start a new project with one button: [AIDDbase](https://github.com/AIDDlabs/AIDDbase) is a GitHub template with the 9 documents, and each release updates it.
- Use the templates in any project without a notice. The [README template](examples/templates/README.md) tells it.
- See the symbol `A_` with a blue A in the header of the site. This is the symbol of AIDD in the [brand guide](https://github.com/AlbertoBasalo/albertobasalo/blob/master/DESIGN.md).

## 1.7.0 · 2026-12-31

- See the state of the work in [STATUS.md](examples/templates/STATUS.md), the new name of `BOARD.md`. NEXT, BLOCK, QUESTION, and LAST are the same. The name "board" is now free for the tools that show the work.
- Update a project from version 1.6 or earlier with one step: the [README template](examples/templates/README.md) tells how to rename the file and keep its items.
- Open an earlier link to the section `#board` of Tracking, and arrive at `#status`.

## 1.6.0 · 2026-12-30

- Start a new project without invented content. The [templates](examples/templates/README.md) tell what to do when no feature exists, when nobody can use the product, and when there is no tag or license.
- Meet the last goal of Now with no contradiction: [ROADMAP](examples/templates/ROADMAP.md) can have an empty Now, and the agent proposes the next goal in QUESTION.
- Close a finding that you decide not to correct: delete it, and give the reason in the commit.
- Write in a different language with less doubt: translate the keywords of Gherkin, and keep the keywords of EARS, such as SHALL.
- Know where a limit goes: the [Feature](examples/templates/docs/product/features/id.slug.feature) has the value, the code defines it in one place, and the tests write it again.
- Count instructions in a Feature: the tags and the titles do not count, but the rules and the steps do.
- Update an earlier project with two more cases: an approved ADR without code, and an active Spec that its Feature already contains.

## 1.5.2 · 2026-12-29

- Know what an instruction is: the size rule of the [AGENTS template](examples/templates/AGENTS.md) tells again what you do not count, such as code and diagrams.
- Read FINDINGS when you start, so that known problems are not a surprise.
- Update with more confidence: a real project completed the update from version 1.3.

## 1.5.1 · 2026-12-29

- Update a large project from version 1.3 with better [adoption comments](examples/templates/README.md). They tell what to do with the files that left the Brief and the Blueprint, with more than 100 instructions, with ADR IDs, and with documents that the code uses.
- Read the previews on a phone without a horizontal scroll.
- Find the same two reasons to write a Spec on [Changes](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html) and in the templates.
- Start each project with README, AGENTS, and ROADMAP, also in the [Catalog](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html).

## 1.5.0 · 2026-12-29

- Give people a warmer entry. The [README template](examples/templates/README.md) has one section to use the product and one to develop it, with ROADMAP and CHANGELOG at the top.
- Tell users how to do each task with the new [MANUAL template](examples/templates/MANUAL.md). It is in the Catalog, which now has 9 documents.
- Read a shorter [AGENTS template](examples/templates/AGENTS.md): 34 instructions, and it had 49. The introduction has only the objective, the limits, and how to write. Each line of the sections has a name, a fact, and its reason.
- Find errors, risks, and debt with a quality review in each change and before each release. What stays open goes to [FINDINGS](examples/templates/FINDINGS.md).
- See the names of the unique documents in uppercase in all the texts.
- **Removed:** the table that told where to write each fact. Each section and each template tells it.

## 1.4.0 · 2026-12-29

- Start with all the instructions in one file. [AGENTS.md](examples/templates/AGENTS.md) has an introduction with the limits, and the sections Product, Programming, and Process, with three subsections each one.
- Remember only one rule: a file has a maximum of 100 instructions. If AGENTS.md has more, its largest section moves to `docs/PRODUCT.md`, `docs/PROGRAMMING.md`, or `docs/PROCESS.md`. See it on [Foundation](https://aiddlabs.github.io/AIDDbook/AIDD-Foundation.html#size).
- Follow a shorter Process: Lifecycle, Verification, and Tracking. It has approximately half of the instructions.
- See a full example in the [AGENTS.md of AstroBookings](examples/AstroBookings/AGENTS.md).
- Move a project from version 1.3 or earlier with the adoption comments of the [README template](examples/templates/README.md). They tell where the content of each earlier file goes.
- **Removed:** the templates of the Brief, the Blueprint, the Playbook, and the document rules, and the ADR as an optional document. Eight templates stay. Use [version 1.3.1](https://github.com/AIDDlabs/AIDDbook/tree/v1.3.1/examples/templates) if you need them.
- **Removed:** the limits of 5 and 10 lines for each section, and the maximum of 100 lines. The instructions replace them.

## 1.3.1 · 2026-12-28

- Learn on [Foundation](https://aiddlabs.github.io/AIDDbook/AIDD-Foundation.html) that a project has two roots, one for people and one for agents, and that a manual is optional.
- Learn on [Tracking](https://aiddlabs.github.io/AIDDbook/AIDD-Tracking.html) how to write an item of the Board.
- Read the steps Agree and Deliver as lists in the [Playbook template](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/templates/docs/process/process.playbook.md). The context of the [Brief template](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/templates/docs/product/product.brief.md) is also a list, as in AGENTS.md.
- See a [manual](examples/AstroBookings/MANUAL.md) in AstroBookings.

## 1.3.0 · 2026-12-28

- Start with fewer documents. [AGENTS.md](examples/templates/AGENTS.md) is now the root, with Limits, Product, Programming, and Process. The Brief and the Blueprint appear only when their section has more than 10 lines.
- Know when a section gets its own file, and when it returns, in the new [document rules](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/templates/docs/process/documents.md). They also contain the table that tells where to write each fact, which was in the Playbook.
- See the rule in [AstroBookings](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/AstroBookings/docs/programming/architecture.md): its architecture has its own file, and the Blueprint keeps a summary and a link.
- Tell users how to do each task in the section Use of the [README template](examples/templates/README.md). If it grows, it moves to `MANUAL.md`. It is optional.
- Close each goal in the same way: it leaves the [roadmap](examples/templates/ROADMAP.md) and its result goes to the [changelog](examples/templates/CHANGELOG.md), in the same commit. The Playbook has this rule in the step Deliver.
- Move a project from version 1.2 or earlier with the adoption comments of the [README template](examples/templates/README.md).
- **Removed:** the sections Context and Done of `AGENTS.md`. Done is now a part of Process.
- Share one board between people and agents. [BOARD.md](https://github.com/AIDDlabs/AIDDbook/blob/v1.6.0/examples/templates/BOARD.md) replaces `SESSION.txt`. Each item mentions who must act. NEXT, BLOCK, QUESTION, and LAST can have a GitHub note, and a maximum of 10 items each one.
- Delegate a task with a mention in NEXT. The [Playbook template](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/templates/docs/process/process.playbook.md) tells when to update the board, and how to keep the items of other people and agents.
- Move from `SESSION.txt` to the board with the adoption comments of the [README template](examples/templates/README.md).
- **Removed:** `SESSION.txt`. Use [version 1.2.2](https://github.com/AIDDlabs/AIDDbook/tree/v1.2.2/examples/templates) if you need it.

## 1.2.2 · 2026-12-23

- See the full plan before an agent changes an existing project. The [README template](examples/templates/README.md) tells the agent to compare each section with its template, and to include the roadmap, the session, the findings, and the changelog.

## 1.2.1 · 2026-12-23

- Adopt AIDD in an existing project with clearer steps: the agent reads the project first, and then shows the plan. The [README template](examples/templates/README.md) also tells how to update a project that uses an earlier version of AIDD.

## 1.2.0 · 2026-12-23

- See the current brand on all pages: headings and buttons use the brand font, and buttons have no solid color. The site loads the brand from [its own repository](https://github.com/AlbertoBasalo/albertobasalo).

## 1.1.0 · 2026-12-23

- See only the documents of the Catalog in the [AstroBookings example](examples/AstroBookings/README.md). A short text tells when to create an optional document. **Removed:** its glossary, design system, diagrams, and ADR. Use [version 1.0.0](https://github.com/AIDDlabs/AIDDbook/tree/v1.0.0/examples/AstroBookings) if you need them.
- Write each technical decision in the Blueprint. The [Playbook template](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/templates/docs/process/process.playbook.md) no longer names a record of decisions.

## 1.0.0 · 2026-12-23

- Use the first stable version of AIDDbook. The status is no longer alpha.
- See the foundation documents in two rows on [Foundation](https://aiddlabs.github.io/AIDDbook/AIDD-Foundation.html): two to start, and three for the decisions. **Removed:** the blocks "Say what, not how" and "Document conventions". The examples and the templates show both.
- See the four tracking documents in two pairs on [Tracking](https://aiddlabs.github.io/AIDDbook/AIDD-Tracking.html): two for the future, and two for the past.
- **Removed:** the table of facts on [Changes](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html). The [Playbook template](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/templates/docs/process/process.playbook.md) contains it.
- Select an example from the cards at the top of Foundation, Changes, and Tracking. Each card shows the file name.

## 0.16.2 · 2026-12-23

- See the relation between the Spec and the Feature at the start of [Changes](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html). The page has shorter texts, and one table shows the facts of each document.

## 0.16.1 · 2026-12-23

- Close the Spec in the step Deliver of the [Playbook](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/templates/docs/process/process.playbook.md), after verification. The [Changes](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html) page already shows it there.

## 0.16.0 · 2026-12-23

- Learn what AIDD is on the [home page](https://aiddlabs.github.io/AIDDbook/), and copy the adoption prompt from there.
- Read one page for each group of documents: [Foundation](https://aiddlabs.github.io/AIDDbook/AIDD-Foundation.html), [Changes](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html), and [Tracking](https://aiddlabs.github.io/AIDDbook/AIDD-Tracking.html). Each page answers one question.
- Follow the same four steps on Changes and in the Playbook: Agree, Develop, Verify, and Deliver.
- Open an example of each optional document from the [Catalog](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html#optional). The guide has no previews of these documents.
- **Removed:** the pages Context, Product, Programming, and Process. Their addresses open the new place of the same content.

## 0.15.0 · 2026-12-23

- Adopt only 11 documents, in three groups: Foundation, Tracking, and Change. The [Catalog](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html) has a Group filter in place of Scope and Use.
- Decide the name, the place, and the format of all other documents. They are optional, and the [Catalog](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html#optional) tells when each one can help. The [AstroBookings example](examples/AstroBookings/README.md) keeps its own.
- Write a technical decision in the Blueprint if the project has no record of decisions.
- **Removed:** the templates of the glossary, the design system, the domain diagram, the architecture diagram, and the ADR. Use [version 0.14.0](https://github.com/AIDDlabs/AIDDbook/tree/v0.14.0/examples/templates) if you need them.

## 0.14.0 · 2026-12-23

- Answer one question on [Changes](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html#paths): does the change fit in the conversation? If it does, you need no Spec. If not, write one to validate, delegate, or control the work. The agent proposes, and you can correct it. This replaces No Spec, Spec-first, and Spec-anchored.
- Keep one living document for each function: its Feature. Agree on the Feature before the code. The Spec is temporary: archive or delete it after verification. Keep a Spec current only if the function has no Feature.
- See the place and the recommended syntax of each fact on [Changes](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html#verification). The [Feature template](examples/templates/docs/product/features/id.slug.feature) now has a `Rule`, and the [sign-in example](examples/AstroBookings/docs/product/features/F0001.sign-in.feature) shows it.
- Write the [Blueprint](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/templates/docs/programming/programming.blueprint.md) with only three sections: Tech stack, Architecture, and Requirements. Each limit now has its check. **Removed:** the versions, and the Local development, Verification, and Deployment sections. README, AGENTS.md, and the Playbook contain that information.
- Follow four steps in the [Playbook](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/templates/docs/process/process.playbook.md): Agree, Develop, Verify, and Deliver. The rules of the Spec, the session, and the findings are now in those files. A table tells when to update the session. Name the branch from the type and the ID of the Spec, for example `feat/S0012-seat-selection`.
- Find where to write each fact, and with which syntax, in the [Playbook template](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/templates/docs/process/process.playbook.md). Before, only the site and the working model had this table.
- Tell agents to read the session first and to follow the Playbook in each change, in [AGENTS.md](examples/templates/AGENTS.md). Its Done list has only four results, and the report tells what you did not check.
- Follow the adoption comments of the [templates README](examples/templates/README.md) in three blocks: order, existing project, and writing.
- Link only to foundation documents and the roadmap in the templates. The other files can be absent, so the templates name their paths.
- **Removed:** the working model, `docs/aiddbot/foundation.md`. The templates contain the method, and the site explains it. AIDDbook uses only its own templates.
- Put a constraint in the [Blueprint](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/templates/docs/programming/programming.blueprint.md) only if it applies to many functions. If there are more than 10, move them to a separate file.
- **Removed:** the Spec tag in the Feature. The Spec names the Scenario IDs. The sign-in Spec of AstroBookings is also removed, because its Feature specifies the behavior.
- Read the difference between Feature and Scenario in the new [glossary](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/docs/product/glossary.md).
- See two groups of required documents in the [glossary](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/docs/product/glossary.md#documents). Foundation documents are what you need to start. Tracking documents are in the root, and each one starts when it is necessary.
- Record the problems that stay open in the new [FINDINGS.md](examples/templates/FINDINGS.md): Broken, Risk, or Debt.
- Use [SESSION.txt](https://github.com/AIDDlabs/AIDDbook/blob/v0.14.0/examples/templates/SESSION.txt) in place of `docs/process/session.notes.txt`. It is a state that you overwrite, with 0 to 3 items in NEXT, LAST, BLOCK, and QUESTION. Problems move to the findings.
- Write the [roadmap](examples/templates/ROADMAP.md) with less detail for each later horizon. It is now required, with a minimum of one goal in Now. GitHub notes replace the badges.
- List the features that exist today in the [Brief](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/templates/docs/product/product.brief.md). This list replaces In scope and Behavior. The planned features are in the roadmap. In a legacy project, fill this list first.
- Write the measures only in the roadmap. The Brief tells the users, the problem, and the intent, which stay valid after each goal. **Removed:** the success measure in the Brief.

## 0.13.0 · 2026-12-22

- Choose between No Spec, Spec-first, and Spec-anchored on [Changes](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html#paths). They replace Direct and Contract. Two questions help: must a person approve before the code, and will people need the Spec later?
- Write a change to a living Spec in its new `Pending change` section. See the [Spec template](examples/templates/specs/id.slug.spec.md) and the [sign-in example](https://github.com/AIDDlabs/AIDDbook/blob/v0.13.0/examples/AstroBookings/docs/programming/specs/S0001.sign-in.spec.md). There is no separate Request.
- Scenarios are now recommended, not mandatory. Without Scenarios, write the behavior in EARS in the Spec. Features are optional in the [Catalog](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html).
- **Removed:** the `impact` field of the Spec. `related` links the affected Specs. Delete the field from your Specs.

## 0.12.1 · 2026-12-22

- Find the Spec only in the Programming area of the [Catalog](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html). Features tell what must happen. Specs tell with which solution and limits.

## 0.12.0 · 2026-12-22

- Use the [Spec template](examples/templates/specs/id.slug.spec.md) again, as an optional document. It is a guardrail between roles: a person changes its status to `approved` before the code starts. It keeps the problem, solution, and verification structure, and it can be very short.
- Put constraints of one function in its Spec, with `R` IDs. The Blueprint has only constraints of the whole system.
- See which documents are required and which are optional in the [Catalog](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html). Each optional document tells when to add it.

## 0.11.1 · 2026-12-22

- Find the rule for evidence in the Done list of the [AGENTS.md template](examples/templates/AGENTS.md): the commit or the pull request gives the reason and the evidence.
- See the AIDDlabs link in blue, as all other links.

## 0.11.0 · 2026-12-22

Agents now need less detail about how to work, and more clarity about the result and the limits. This version removes ceremony.

- Start with a new [AGENTS.md template](examples/templates/AGENTS.md). It has an objective, context, limits, and a definition of done.
- Choose between two change paths, not three: Direct, or Contract when the behavior changes. See [Changes](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html).
- Keep open work and problems in one file, the [session notes](https://github.com/AIDDlabs/AIDDbook/blob/v0.13.0/examples/templates/docs/process/session.notes.txt). Remove an item when it is done.
- **Removed:** the Request, Spec, daily log, issue log, and workflow diagram templates, and the Request and Spec metadata. Use version 0.10.2 if you need them.
- **If your project has these documents:** keep them as history. The comments in the [README template](examples/templates/README.md) tell the agent how to move the current content.
- See the new brand: the `A_` mark, new colors, and the Inter font. The site serves its own fonts and does not use Google Fonts.
- Read the framework in one file, the [working model](https://github.com/AIDDlabs/AIDDbook/blob/v0.13.0/docs/aiddbot/foundation.md).

## 0.10.2 · 2026-12-20

- Point an agent to [llms.txt](https://aiddlabs.github.io/AIDDbook/llms.txt). It lists the templates, the AIDDbot references, and the AstroBookings example as raw Markdown links.

## 0.10.1 · 2026-12-20

- See GitHub alerts and shields.io badges in the README and Roadmap templates, and in the [AstroBookings example](examples/AstroBookings/ROADMAP.md).
- See the planned goals of AIDDbook in its own [Roadmap](ROADMAP.md).
- Read a shorter [Issue log](https://github.com/AIDDlabs/AIDDbook/blob/v0.10.2/ISSUELOG.md). Its rules are in comments, as in the template.
- Rank goals in each Roadmap horizon. Goal 1 has the highest priority. Badges show the status and the confidence of each goal. See the [Roadmap example](https://aiddlabs.github.io/AIDDbook/AIDD-Tracking.html#roadmap).

## 0.10.0 · 2026-12-19

- Specify behavior only as Scenarios in Features. Use EARS requirements only for quality constraints: `R1` in a Spec, `B1` in the Blueprint for the whole system. Tag Scenarios with Spec IDs, not requirement IDs. See the [change model](https://github.com/AIDDlabs/AIDDbook/blob/v0.10.2/docs/aiddbot/change-model.md#scenarios-and-tests) and the [Spec template](https://github.com/AIDDlabs/AIDDbook/blob/v0.10.2/examples/templates/specs/id.slug.spec.md).
- Compare the three change paths in one table on [Changes](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html#paths). A legend shows which documents are kept, temporary, or optional.

## 0.9.9 · 2026-12-19

- See the AIDDbook version in the footer of each page. It links to this changelog. Use the matching tag, for example `v0.9.9`, as a fixed template source.
- See the latest version, the license, and the public guide as badges in the [README](README.md).

## 0.9.8 · 2026-12-19

- Read a higher-level [Blueprint template](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/templates/docs/programming/programming.blueprint.md). It starts with a Tech stack table: layer, technology, version, and reason. Data integrity moves to the [domain diagram template](https://github.com/AIDDlabs/AIDDbook/blob/v0.14.0/examples/templates/docs/product/domain.diagram.md).
- Write each foundation document in 10 to 100 STE sentences. Show the essentials first and link to the details. Each detail links back up. See the [working model](https://github.com/AIDDlabs/AIDDbook/blob/v0.10.2/docs/aiddbot/foundation.md#foundation) and the [Playbook template](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/templates/docs/process/process.playbook.md).

## 0.9.7 · 2026-12-19

- Read a shorter [Playbook template](https://github.com/AIDDlabs/AIDDbook/blob/v1.3.1/examples/templates/docs/process/process.playbook.md). It states goals and reasons. The other templates give the formats in their comments.
- Read the AIDDbot references in three short documents: the [working model](https://github.com/AIDDlabs/AIDDbook/blob/v0.13.0/docs/aiddbot/foundation.md), the new [change model](https://github.com/AIDDlabs/AIDDbook/blob/v0.10.2/docs/aiddbot/change-model.md), and the [Spec-anchored SDLC](https://github.com/AIDDlabs/AIDDbook/blob/v0.10.2/docs/aiddbot/SDLC-SDD.md). Each has 100 lines or less. Update bookmarks to sections 6 to 8 of the working model.

## 0.9.6 · 2026-12-19

- Read each open finding in the [issue log](https://github.com/AIDDlabs/AIDDbook/blob/v0.10.2/ISSUELOG.md) as its own section, with Finding, Expected, and Cause. An index table at the top links to each finding and shows when it was found.
- Remove a finding from the issue log after its fix passes verification. Record the fix in the daily log. The Catalog now shows ISSUELOG.md as Living.
- Read NEXT first in the [session notes template](https://github.com/AIDDlabs/AIDDbook/blob/v0.13.0/examples/templates/docs/process/session.notes.txt). The order is NEXT, BLOCK, LAST, QUESTION. Agents add each next action as soon as it is known.

## 0.9.5 · 2026-12-19

- Give your agent one prompt to start with the [README template](examples/templates/README.md). The templates guide the agent in comments. INSTALL.md is removed.
- Keep each document at 100 lines or less. The Playbook template now states this rule.

## 0.9.4 · 2026-12-18

- Open Changes to compare three paths and see how Specs, Features, and the issue log fit together.

- Use Get started on Home to open the README.md and AGENTS.md examples.
- Start with Context to see how project documents connect.

## 0.9.3 · 2026-12-18

- Follow links from each foundation document to the related files. Each template now states its purpose below the title.

## 0.9.2 · 2026-12-18

- Find all 19 [templates](examples/templates/) next to [AstroBookings](examples/AstroBookings/). Update bookmarks that point to the former root folder.

## 0.9.1 · 2026-12-18

- The AstroBookings example now shows how to keep resolved findings and record test results.

## 0.9.0 · 2026-12-18

- Open a reusable template from each preview or Catalog file name. Get all 19 templates from Repository layout.

## 0.8.0 · 2026-12-18

- Open the AstroBookings folder on GitHub from Repository layout.
- Make file names easier to find on document cards and in example headers.
- Preview README.md and AGENTS.md on Home. Follow links to the Brief, Blueprint, and Playbook.
- Open GitHub files in a new tab or window with the Example link.

## 0.7.0 · 2026-12-18

- Open each AstroBookings example on GitHub from its preview in the three area guides.

## 0.6.0 · 2026-12-17

- Use AstroBookings examples across the Product, Programming, and Process guides.
- Show product intent, business rules, technical decisions, and the scope of each change.
- Show how Gherkin scenarios verify EARS requirements in a living Spec.
- Follow a sign-in fix from the Request to the release. Show how to record open issues.
- Highlight Markdown headings and notes. Link to the two roadmap methods.

## 0.5.0 · 2026-12-17

- Add document cards and sign-in examples to the Product, Programming, and Process guides.
- Organize the guide and repository by Product, Programming, and Process.
- Filter the 19 catalog entries by area, scope, and evolution. Use Change scope for Requests, Specs, and Features. Show one Spec entry with Temporary and Living variants.
- Record findings in the issue log and keep retained Reports in the archive.

## 0.4.4 · 2026-12-15

- Show one canonical path per Change document type in the Catalog and repository tree.
- Shorten the impact description in the Catalog.

## 0.4.3 · 2026-12-15

- Shorten the Project guide and show how a sign-in change uses and updates project documents.
- Show how the Brief, Blueprint, and Playbook guide the same sign-in change in Foundation.
- Shorten the Change Request card in the Change guide.
- Show the sign-in Spec, Requirements, Feature, and Scenarios in one tree. Add syntax colors to the Report.
- Add session notes and daily log examples to Workflow.
- Remove angle brackets from Change file name patterns in the Catalog.
- Define impact as an estimate of change size. Explain how each Spec path estimates it.
- Use the full row for the three allowed value cards on wide screens.

## 0.4.2 · 2026-12-14

- Shorten file name patterns in the home page tree. Keep full patterns in the Catalog.
- Shorten the Change document cards and restore the Spec, Feature, and Report examples.
- Show Requirements under their Spec and Scenarios under their Feature. Highlight
  coverage without hiding any part of the Feature example.

## 0.4.1 · 2026-12-14

- Show archives inside their parent folders on the home page. Use the same
  file name patterns in the tree and the Catalog.
- Shorten the changes folder label. List the glossary before the ADR.
- Shorten the Change guide and keep its verification guidance.

## 0.4.0 · 2026-12-14

- Define change paths, lifecycle states, and traceability in the working model.
- Move Requests, Specs, and Features to `changes/`. Preserve verification evidence in Request Reports.
- Compare the three paths with successive CSV export changes and show how to verify Scenarios.

- Explain how to investigate a possible regression after a Spec-first change.
- Explain how to choose between updating, creating, and splitting Specs.

- Explain when to write a new Spec and when to keep existing Specs current in the Change guide.

## 0.3.0 · 2026-12-14

- Use Change Request (Request) in the working model, guide, and Catalog. Move the archive to `docs/requests/archive/`.
- Migrate historical IDs from `I0001` to `R0001`, `I0002` to `R0002`, and `I0003` to `R0003`.

## 0.2.1 · 2026-12-13

- Move the working model and Spec-anchored SDLC to `docs/aiddbot/` and shorten the project README.
- Update the Catalog link to the new SDLC path.

## 0.2.0 · 2026-12-13

- Give Foundation, Project, Change, and Workflow their own linked guides. Put verification for all three change paths in Change.
- Link to the four guides from the home page diagram. Add an expandable repository tree with the same suggested paths as the Catalog.
- Filter 17 document types by Area and Evolution. List Project paths from the root to nested folders. Show `/.aidd/` as an example location for Workflow files.
- Use `related` for Spec and Report document links. Remove the Report timestamp field and shorten the frontmatter reference.
- Add a link to the AIDDbook repository in the shared footer.
- Keep AIDDbook session notes and daily work logs under `/.aidd/`.

## Earlier changes

- Group Catalog documents under Foundation, Knowledge, and Workflow. Filter by area, scope, and evolution.

- Group the Catalog by area. Show Knowledge and Change under Project.

- List `ADR.md`, `ROADMAP.md`, and `CHANGELOG.md` in the Catalog.

- List the glossary and design rules in the Catalog.

- List diagram documents in the Catalog.

- Add a verification report example and list it in the Catalog.

- Show the hierarchy of specs, requirements, and scenarios on the Verification page.

- Show how change documents relate on the Change page.

- List possible change documents in Foundation.

- Show diagrams as an example of living knowledge in Foundation.

- Show the daily activity log format in Foundation and Catalog.

- Add a visual map to Foundation. Show Project above Foundation, with Framework beside them. Present living knowledge and change management in Project.

- Use the header logo as the favicon on all pages.

- Show “by AIDDlabs” next to the AIDDbook logo and name. Use a blue border.

- Prepare the first AIDDbook site with the AIDD working model, four explainers, and a local release command for GitHub Pages.
- Add an AIDDlabs project directory and a link to the organization in the shared footer.
