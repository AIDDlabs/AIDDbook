# AIDDbook — Agent instructions

> AIDDbook must give people and agents a clear proposal of project content. Choose how to reach this objective within the limits below. Read the [board](BOARD.md) first.

- The project owner sets the objective, the priorities, and the limits. You choose how, and give evidence.
- Get approval from the project owner before you commit, push, or publish.
- Get approval before you change the [Roadmap](ROADMAP.md) or go out of the scope of the product.
- Do not impose technology on the users of the templates. Templates contain no scripts and no skills.
- Do not write code for a Spec in `draft`. Only the owner changes its status to `approved`.
- Do not rewrite the archives. They are history. Correct only their links.

## Product

### Users

- **Users:** people who develop software with AI agents, and the agents.
- **Problem:** an agent does not know the decisions of the project. People repeat them in each session, or the agent invents them.
- **Intent:** people and agents share the same context. People decide what to do and the limits. The agent chooses how.

### Features

- [Public guide](docs/product/features/F0001.public-guide.feature): what AIDD is, how to adopt it, the repository layout, and the shared menu.
- [Document catalog](docs/product/features/F0002.document-catalog.feature): the purpose and the path of each document.
- [Guide content](docs/product/features/F0004.guide-content.feature): Foundation and Tracking, with previews of each document.
- [Changes guide](docs/product/features/F0006.changes-guide.feature): when a change needs a Spec, and how to verify results.
- [Release](docs/product/features/F0005.release.feature): one command checks, publishes, and compares the public site.
- [Templates](examples/templates/) that agents adopt in a new or existing project. They are the written framework, and AIDDbook follows them.
- A directory of AIDDlabs projects, starters, and examples.
- **Out of scope:** technology that the users of the templates must adopt, such as scripts, skills, or a specific agent.
- The goals and the planned features are in the [Roadmap](ROADMAP.md).

### Domain

- **Feature:** a function of the product, also if it is only planned. Its `.feature` file specifies the behavior. Do not use "capability".
- **Scenario:** one case in a `.feature` file, with its own ID. Do not use this term for the file.
- **Foundation document:** it contains the context that stays: README and AGENTS.
- **Tracking document:** it starts when it is necessary, and changes frequently: Roadmap, Board, Findings, and Changelog.
- **Change document:** a change needs it: a Feature or a Spec.
- **Optional document:** all the others. They have no template, and the user decides their name, place, and format.

## Programming

### Stack

- **Site:** Astro, run with Bun, because it builds static pages, and GitHub Pages needs no server.
- **Commands:** only Bun, because one tool installs, runs, formats, and checks. Astro does not declare support for Bun, so the build must show a failure.
- **Source:** JavaScript without `.ts` files, because one language needs no type definitions.

### Architecture

- **Sources of the site:** `src/catalog-documents.mjs` for the Catalog and the home page tree, `src/group-documents.mjs` for the previews, and `src/redirects.mjs` for the earlier addresses.
- **Previews:** they read [AstroBookings](examples/AstroBookings/). Edit it together with the [templates](examples/templates/). The home page reads the adoption prompt from the [README](README.md#adopt-aidd).
- **`check`:** it builds the site, and then finds errors in the format, the documents, `llms.txt`, and the code. Run it before each push and merge, because no server repeats it.
- **`release`:** it sets the version, runs `check`, commits, pushes `main`, `gh-pages`, and the tag, and compares the public files with the build.
- **Decision:** write the text of the site by hand, because the templates tell agents what to do, and the site tells people why.
- **Decision:** publish `llms.txt` and not `llms-full.txt`, because agents must load only what they need.
- **Decision:** load the brand from [its repository](https://github.com/AlbertoBasalo/albertobasalo) with jsDelivr, and keep no copy, because a copy becomes different from the source.

### Requirements

- `B2` The tree, the Catalog, the guides, and the templates SHALL use the same file names and paths. **Check:** compare the Catalog with `examples/templates/`.
- `B4` Each Feature SHALL link to the scope of the product in a Gherkin comment. **Check:** read the first line of each `.feature` file.
- `B5` The Changes guide SHALL NOT use project-specific cases, except in the previews. **Check:** search the page for AstroBookings terms.
- `B6` The templates SHALL NOT require a script, a skill, or a specific agent. **Check:** read the changed templates.
- `B7` Text SHALL have a contrast of 4.5:1 or more in both themes. **Check:** measure the color pairs that changed.
- `B8` The site SHALL follow the [design system](https://github.com/AlbertoBasalo/albertobasalo/blob/master/DESIGN.md), with blue only for elements that the reader can act on, and green only for the others. **Check:** a browser check.
- `B9` Each diagram SHALL have a text equivalent, and use only `graph` or `sequenceDiagram` in Mermaid. **Check:** read the changed diagrams.

## Process

### Lifecycle

- **Agree** before the code.
  - Does the change fit in the conversation? Continue without a Spec. Propose the answer in one sentence, and continue.
  - If it does not fit, write a Spec in `docs/programming/specs/`, to validate the change before the code, to delegate it, or to control its parts. The next ID is `S0011`.
  - Stop only if you think that the owner must approve the change before the code.
  - If the behavior changes, change its [Feature](docs/product/features/) first.
- **Develop** in `main`, or in the branch `type/id-slug` with a Spec. The type is `feat`, `fix`, `refactor`, `test`, `docs`, or `chore`.
- **Verify** the result: see [Verification](#verification).
- **Deliver** after the approval of the owner.
  - Commit with Conventional Commits, `type: result`, and give the reason and the evidence.
  - Archive or delete the Spec. The Feature stays current. Add a new function to [Features](#features).
  - To release, write the changes under `## Unreleased` in the [changelog](CHANGELOG.md), and run `bun run release <version>`. One approval covers all its steps.
  - Add `--dry-run` to test it. If it stops after the commit, run it again with the same version. Do not move a tag.

Write each fact one time, in ASD-STE100 (Simplified Technical English), with one idea in each line.
If someone breaks a rule in six months, is that a fault? If it is not, write it in the Spec, in EARS. If it is, write it in its place:

| Fact | Place | Recommended syntax |
|---|---|---|
| For whom, and why | Description of the Feature | User story |
| Business rule | `Rule` in the Feature | RuleSpeak |
| One case | Scenario in the Feature | Given, When, Then |
| Limit of the system | [Requirements](#requirements) | EARS |
| Selection between alternatives | [Architecture](#architecture) | Decision and reason |

### Verification

- `bun run check` passes.
- A browser check of each affected page passes on desktop and at 375 px, in both themes.
- Each Scenario that changed is checked, and the evidence names its ID.
- The templates, AstroBookings, the documents of this project, and the site agree. The [changelog](CHANGELOG.md) and the [board](BOARD.md) are current.
- Each file has a maximum of 100 instructions: lines with text, without headings, table headers, comments, code, and diagrams. The changelog and the archives have no maximum.
- If this file has more, move its largest section to `docs/PRODUCT.md`, `docs/PROGRAMMING.md`, or `docs/PROCESS.md`. Keep here one line of summary and one line with the link, and correct all links.
- If a different file has more, make it shorter, or divide the change or the function.
- Your report tells what changed, the evidence, what you did not check, and each decision that the owner must confirm.

### Tracking

- The [board](BOARD.md) tells who does what now. Read the latest version when you start, and compare it with Git.
- Update it when you finish a step, when you cannot continue, and when a person must decide. Include it in the last commit of the change.
- Write each item in one line, `` `@name`: task ``, with a maximum of 10 items in each section. Only its owner changes an item.
- To delegate a task, add it to NEXT, and mention who must do it. When a person answers a QUESTION, delete it.
- The [Roadmap](ROADMAP.md) tells the goals. The owner approves each change to them.
- When the measure of a goal is met, delete the goal, and write its result in the [changelog](CHANGELOG.md) in the same commit. If you discard it, give the reason in the commit.
- The [findings](FINDINGS.md) tell the problems that you could not correct. Delete each one after its correction passes verification.
- The [Requests](docs/process/requests/archive/) and the [daily logs](docs/process/logs/) are history up to version 0.10. Do not add new ones.
