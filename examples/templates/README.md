<!-- AIDD start: these comments tell an agent how to adopt the templates. Remove them after you fill this file. -->

<!-- 1. ORDER -->
<!-- Get the templates from https://github.com/AIDDlabs/AIDDbook/tree/main/examples/templates. For a fixed source, use a release tag in place of main. -->
<!-- Start with this file, AGENTS.md, and the two files in docs/process/. Then write ROADMAP.md, with a minimum of one goal in Now. -->
<!-- Write the product and the technology in AGENTS.md. Create the Brief or the Blueprint only when its section has more than 10 lines. -->
<!-- Add BOARD.md, FINDINGS.md, and CHANGELOG.md when they have something to tell. Do not add an empty one. -->
<!-- Add a Feature for each main behavior. Features are recommended. Add a Spec only when a change does not fit in the conversation. -->
<!-- All other documents are optional, and they have no template. The user decides their name, place, and format. Propose one only if it helps: -->
<!-- a manual, if users do several tasks: start with the section Use of this file. A glossary, if people use a term in different ways. A design system, if there is a user interface. An entity-relationship diagram, if rules connect several entities. -->
<!-- An architecture diagram, if several components exchange data. An ADR, if a technical decision must last. -->

<!-- 2. EXISTING PROJECT -->
<!-- Read the code and the documents first. Then show the plan to the user, with the list of features for the Brief. -->
<!-- A document that exists is not always complete. Compare each section with its template, also if the project uses an earlier version of AIDD. -->
<!-- In the plan, include the documents of section 1, and also the Brief, the Blueprint, ROADMAP.md, BOARD.md, FINDINGS.md, and CHANGELOG.md. -->
<!-- For each one, tell if you keep, change, or add it, and name each section that is missing or different. Do not add sections that the template does not have. -->
<!-- Never overwrite an existing file. Merge only after approval, in the order of section 1. -->
<!-- Keep all IDs, and the content that applies only to this project. -->
<!-- Keep the Specs that are open, or that specify a function without a Feature. Remove the impact field, and change the status active to approved. -->
<!-- Change the status implemented to done if the verification passed, and archive the Spec without other changes. If it did not pass, use approved. -->
<!-- Keep Requests, daily logs, session notes, and issue logs as history. In the plan, tell which open items move to BOARD.md and FINDINGS.md. -->
<!-- If the project has SESSION.txt, BOARD.md replaces it. Move its open items, add a mention to each one, and then delete SESSION.txt. -->
<!-- From AIDD version 1.2 or earlier: keep the Brief and the Blueprint if they have more than 10 lines. In AGENTS.md, replace Context with Product, Programming, and Process, and move Done into Process. -->
<!-- Then add docs/process/documents.md. It replaces the table of facts in the Playbook. -->

<!-- 3. WRITING -->
<!-- Write in ASD-STE100. Use English unless the user selects a different language. -->
<!-- Link only to this file, AGENTS.md, ROADMAP.md, and the files in docs/process/. Name the other files by their path until they exist in the project. -->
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

## Use

<!-- Optional. Write one task in each item, in the words of the user. More than 10 lines? Move them to MANUAL.md, and keep one line of summary and one line with the link. -->

- **{user-task}:** {steps-and-result}

## Project documents

- Read [AGENTS.md](AGENTS.md) for the [product](AGENTS.md#product), the [technology](AGENTS.md#programming), and the instructions for agents.
- Follow the [Playbook](docs/process/process.playbook.md) to make a change.
- Follow the [document rules](docs/process/documents.md) to write a document.

> [!TIP]
> See the planned goals in the [Roadmap](ROADMAP.md) and the open work in `BOARD.md`.
