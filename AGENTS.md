# AIDDbook — Agent instructions

> AIDDbook must give people and agents a clear proposal of project content. You choose how, within these limits:

- Get approval from the owner before you commit, push, publish, or go out of the [scope](#features).
- Do not rewrite the archives. Correct only their links.
- This project uses the AIDD profile Full.
- Write the documents in English, with the rules of ASD-STE100 (Simplified Technical English), and each fact in only one place.
- Keep each document under 100 instructions: lines with text, without headings, tags, table headers, comments, code, and diagrams. If this one has more, move its largest section to `docs/`, for example `docs/PROCESS.md`, and leave a summary and a link. CHANGELOG and the archives have no maximum.

## Product

### Users

- **Developer:** wants agents that follow the decisions of the project, because today people repeat them in each session.
- **Agent:** wants to find the limits and the context in one place, because without them it invents the decisions.

### Features

- **[Public guide](docs/product/features/F0001.public-guide.feature):** what AIDD is, how to adopt it, the repository layout, and the shared menu.
- **[Document catalog](docs/product/features/F0002.document-catalog.feature):** the purpose and the path of each document.
- **[Guide content](docs/product/features/F0004.guide-content.feature):** Foundation and Tracking, with previews of each document.
- **[Changes guide](docs/product/features/F0006.changes-guide.feature):** when a change needs a Spec, and how to verify results.
- **[Release](docs/product/features/F0005.release.feature):** one command checks, publishes, compares the public site, and updates [AIDDbase](https://github.com/AIDDlabs/AIDDbase), the GitHub template for new projects.
- **[Templates](examples/templates/):** agents can adopt them in a new or existing project. They are the written framework, and AIDDbook follows them. They have three profiles: Lite, Standard, and Full.
- **AIDDlabs directory:** projects, starters, and examples.
- **Out of scope:** scripts, skills, or a specific agent in the templates, because each project selects its technology.
- **Planned:** see the [ROADMAP](ROADMAP.md).

### Domain

- **Feature:** a function of the product, also if it is only planned. Its `.feature` file specifies the behavior. Do not use "capability".
- **Scenario:** one case in a `.feature` file, with its own ID. Do not use this term for the file.
- **Foundation document:** it contains the context that stays: README, MANUAL, and AGENTS.
- **Tracking document:** it tells the state of the work, and changes frequently: ROADMAP, STATUS, FINDINGS, and CHANGELOG.
- **Change document:** a change needs it: a Feature or a Spec.
- **Profile:** the set of documents that a project can use. Each profile contains the one before it. Do not use it for a type of project.
- **Optional document:** all the others. They have no template, and the user decides their name, place, and format.

## Programming

### Stack

- **Site:** Astro, because it builds static pages, and GitHub Pages needs no server.
- **Tools:** only Bun, because one tool installs, runs, formats, and checks. Astro does not declare support for Bun, so the build must show a failure.
- **Source:** JavaScript without `.ts` files, because one language needs no type definitions.
- **Commands:** `bun run dev` starts the site, `bun run check` verifies the project, and `bun run release` publishes it.

### Architecture

- **Pages:** the text is written by hand, because the templates tell agents what to do, and the site tells people why.
- **Page data:** `src/catalog-documents.mjs` for the Catalog and the home page tree, `src/group-documents.mjs` for the previews, and `src/redirects.mjs` for the earlier addresses.
- **Previews:** they read [AstroBookings](examples/AstroBookings/). Edit it together with the [templates](examples/templates/), and with [AstroNight](examples/AstroNight/) (Lite) and [AstroClub](examples/AstroClub/) (Standard). The home page reads the adoption prompt from the [README](README.md#getting-started).
- **Brand:** the site loads it from [its repository](https://github.com/AlbertoBasalo/albertobasalo) with jsDelivr, and keeps no copy, because a copy becomes different from the source.
- **`llms.txt`:** a list of links for agents. There is no `llms-full.txt`, because agents must load only what they need.
- **AIDDbase:** its files are the tree of `examples/templates/` in the release commit. Do not edit it by hand, because the next release replaces the change.
- **Marks:** a comment at the end of a line in the AGENTS and README templates tells its profiles, because three sets of templates would be copies. If a template names a document of a higher profile, `check` fails.
- **`check`:** it builds the site, and finds errors in the format, the documents, the profiles, `llms.txt`, and the code. Run it before each push, because GitHub repeats it only in a release.
- **`release`:** it sets the version, runs `check`, commits, pushes `main` and `gh-pages`, updates AIDDbase, and waits for the tag.
- **[Workflow](.github/workflows/release.yml):** when a release commit arrives in `main`, GitHub runs `check`, compares the public files with `gh-pages`, and adds the tag. An agent in the cloud can push branches, but not tags. Each person or agent that can push to `main` can start it.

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

- **Agree** on the change before the code.
  - If the behavior changes, change its [Feature](docs/product/features/) first.
  - Write a Spec in `docs/programming/specs/` only if the change does not fit in the conversation, or if the owner must approve it before the code. The next ID is `S0013`. This project keeps this path, and the templates use `specs/`.
  - Do not write code for a Spec in `draft`. Only the owner changes its status to `approved`.
- **Develop** in a branch `type/slug` from `main`. You choose how.
- **Verify** each point of [Verification](#verification).
- **Deliver** after the approval of the owner, with Conventional Commits that give the reason and the evidence.
  - Archive the Spec. The Feature stays current.
  - To release, write the changes under `## Unreleased` in CHANGELOG, and run `bun run release <version>`. One approval covers all its steps.
  - If the release stops after the commit, run it again with the same version. If only the tag is missing, run the workflow again. Do not move a tag.

### Verification

- **Code:** `bun run check` passes, and a browser check of each affected page passes on desktop and at 375 px, in both themes.
- **Behavior:** each Scenario that changed is checked, and the evidence names its ID.
- **Documents:** the templates, the three examples, the site, and the documents of this project agree.
- **Quality:** read the change as a reviewer who did not write it. Find errors, risks, and debt, such as duplicated code, complex code, or a name that is not in [Domain](#domain).
- **Findings:** correct what you find. If you cannot correct it now, write it in [FINDINGS](FINDINGS.md), as broken, risk, or debt.
- **Report:** what changed, the evidence, what you did not check, and what the owner must decide.

### Tracking

- **[ROADMAP](ROADMAP.md):** what we want. Only the owner approves a change to the goals. If Now becomes empty, do not invent a goal: propose the next one in QUESTION of STATUS.
- **[STATUS](STATUS.md):** who does what now. Read it when you start. Update it when you finish a step, when you cannot continue, and when a person must decide.
- **Items of STATUS:** one line each, `` `@name`: task ``, and a maximum of 10 in each section. Change only yours. To delegate a task, add it to NEXT.
- **[FINDINGS](FINDINGS.md):** what is broken, a risk, or debt, and waits for its correction. Read it when you start. Before each release, review the full project, and select what to correct. Delete a finding after its correction passes verification. If the owner decides not to correct it, delete it, and give the reason in the commit.
- **[CHANGELOG](CHANGELOG.md):** what changed for the readers. When a goal is met, move it here from ROADMAP, in the same commit.
