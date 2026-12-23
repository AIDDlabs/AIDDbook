<!-- AIDD start: Fill this file first. Then fill AGENTS.md, the Brief, the Blueprint, and the Playbook. -->
<!-- Get the templates from https://github.com/AIDDlabs/AIDDbook/tree/main/examples/templates. For a fixed source, use a release tag in place of main. -->
<!-- Then write ROADMAP.md, with a minimum of one goal in Now. -->
<!-- Add SESSION.txt, FINDINGS.md, and CHANGELOG.md when they have something to tell. Do not add an empty one. -->
<!-- Add an optional document only when its condition applies, and remove the names of the documents that you do not add. -->
<!-- glossary.md: people use a term in different ways. DESIGN.md: the product has a user interface. domain.diagram.md: rules connect several entities. -->
<!-- architecture.diagram.md: several components exchange data. ADR.md: a technical decision must last. specs/: a change does not fit in the conversation. -->
<!-- Link only to foundation documents and the roadmap. Name the other files by their path, because they can be absent. -->
<!-- Features are recommended: add one for each main behavior. -->
<!-- If the project has Specs, keep the ones that are open, or that specify a function without a Feature. Change the status active to approved, and remove the impact field. -->
<!-- If the project has Requests, daily logs, session notes, or an issue log, keep them as history. After approval, move their open items to SESSION.txt and FINDINGS.md. -->
<!-- Never overwrite an existing file. Show the plan to the user. Merge only after approval. -->
<!-- Write in ASD-STE100. Use English unless the user selects a different language. -->
<!-- Replace {owner} and {repository} in the badge links. Remove a badge if the project has no public repository. -->
<!-- Remove these AIDD start comments after you fill this file. -->

# {project-name}

> {project-name} helps {users} to {main-task}.

[![Version](https://img.shields.io/github/v/tag/{owner}/{repository}?sort=semver&label=version)](https://github.com/{owner}/{repository}/tags)
[![License](https://img.shields.io/github/license/{owner}/{repository})](LICENSE)

{problem-and-current-status}

## Get started

1. Install {prerequisites}.
2. Run `{install-command}`.
3. Run `{start-command}`.
4. Check that {expected-result}.

## Project documents

- Read the [Brief](docs/product/product.brief.md) for the product scope.
- See the [Blueprint](docs/programming/programming.blueprint.md) for the system design.
- Follow the [Playbook](docs/process/process.playbook.md) to make a change.
- See [AGENTS.md](AGENTS.md) for agent instructions.

> [!TIP]
> See the planned goals in the [Roadmap](ROADMAP.md) and the open work in `SESSION.txt`.
