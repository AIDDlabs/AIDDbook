<!-- AIDD start: these comments tell an agent how to adopt the templates. Remove them after you fill this file. -->

<!-- 1. ORDER -->
<!-- Get the templates from https://github.com/AIDDlabs/AIDDbook/tree/main/examples/templates. For a fixed source, use a release tag in place of main. -->
<!-- Fill the foundation documents: this file, AGENTS.md, the Brief, the Blueprint, and the Playbook. Then write ROADMAP.md, with a minimum of one goal in Now. -->
<!-- Add SESSION.txt, FINDINGS.md, and CHANGELOG.md when they have something to tell. Do not add an empty one. -->
<!-- Features are recommended: add one for each main behavior. -->
<!-- Add an optional document only when its condition applies, and remove the names of the documents that you do not add. -->
<!-- glossary.md: people use a term in different ways. DESIGN.md: the product has a user interface. domain.diagram.md: rules connect several entities. -->
<!-- architecture.diagram.md: several components exchange data. ADR.md: a technical decision must last. specs/: a change does not fit in the conversation. -->

<!-- 2. EXISTING PROJECT -->
<!-- Never overwrite an existing file. Show the plan to the user. Merge only after approval. -->
<!-- Start with the list of features in the Brief. Read the code and propose it. -->
<!-- Keep the Specs that are open, or that specify a function without a Feature. Change the status active to approved, and remove the impact field. -->
<!-- Keep Requests, daily logs, session notes, and issue logs as history. After approval, move their open items to SESSION.txt and FINDINGS.md. -->

<!-- 3. WRITING -->
<!-- Write in ASD-STE100. Use English unless the user selects a different language. -->
<!-- Link only to foundation documents and the roadmap. Name the other files by their path, because they can be absent. -->
<!-- Replace {owner} and {repository} in the badge links. Remove a badge if the project has no public repository. -->

# {project-name}

> {project-name} helps {users} to {main-task}.

[![Version](https://img.shields.io/github/v/tag/{owner}/{repository}?sort=semver&label=version)](https://github.com/{owner}/{repository}/tags)
[![License](https://img.shields.io/github/license/{owner}/{repository})](LICENSE)

**Status:** {alpha-production-or-maintenance}.

## Get started

1. Install {prerequisites}.
2. Run `{install-command}`.
3. Run `{start-command}`.
4. Check that {expected-result}.

## Project documents

- Read the [Brief](docs/product/product.brief.md) for the users, the problem, and the features.
- See the [Blueprint](docs/programming/programming.blueprint.md) for the system design.
- Follow the [Playbook](docs/process/process.playbook.md) to make a change.
- See [AGENTS.md](AGENTS.md) for agent instructions.

> [!TIP]
> See the planned goals in the [Roadmap](ROADMAP.md) and the open work in `SESSION.txt`.
