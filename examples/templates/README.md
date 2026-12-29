<!-- AIDD start: these comments tell an agent how to adopt the templates. Remove them after you fill this file. -->

<!-- 1. ORDER -->
<!-- Get the templates from https://github.com/AIDDlabs/AIDDbook/tree/main/examples/templates. For a fixed source, use a release tag in place of main. -->
<!-- Start with this file and AGENTS.md. Then write ROADMAP.md, with a minimum of one goal in Now. -->
<!-- Write all the instructions for agents in AGENTS.md. Its largest section moves to docs/ only when the file has more than 100 instructions. The new file has no template. -->
<!-- Add BOARD.md, FINDINGS.md, and CHANGELOG.md when they have something to tell. Do not add an empty one. -->
<!-- Add a Feature for each main behavior. Features are recommended. Add a Spec only when a change does not fit in the conversation. -->
<!-- All other documents are optional, and they have no template. The user decides their name, place, and format. Propose one only if it helps: -->
<!-- a manual, if users do several tasks: start with the section Use of this file. A glossary, if the terms do not fit in Domain. A design system, if there is a user interface. -->
<!-- An entity-relationship diagram, if rules connect several entities. An architecture diagram, if several components exchange data. -->
<!-- A document that is unique in the project has a name in UPPERCASE. Features and Specs have a name in lowercase with an ID. -->

<!-- 2. EXISTING PROJECT -->
<!-- Read the code and the documents first. Then show the plan to the user, with the list of features for AGENTS.md. -->
<!-- A document that exists is not always complete. Compare each section with its template, also if the project uses an earlier version of AIDD. -->
<!-- In the plan, include this file, AGENTS.md with its nine subsections, ROADMAP.md, BOARD.md, FINDINGS.md, and CHANGELOG.md. -->
<!-- For each one, tell if you keep, change, or add it, and name each section that is missing or different. Do not add sections that the template does not have. -->
<!-- Never overwrite an existing file. Merge only after approval, in the order of section 1. -->
<!-- Keep all IDs, and the content that applies only to this project. -->
<!-- Keep the Specs that are open, or that specify a function without a Feature. Remove the impact field, and change the status active to approved. -->
<!-- Change the status implemented to done if the verification passed, and archive the Spec without other changes. If it did not pass, use approved. -->
<!-- Keep Requests, daily logs, session notes, and issue logs as history. In the plan, tell which open items move to BOARD.md and FINDINGS.md. -->
<!-- If the project has SESSION.txt, BOARD.md replaces it. Move its open items, add a mention to each one, and then delete SESSION.txt. -->

<!-- 3. FROM AIDD VERSION 1.3 OR EARLIER -->
<!-- AGENTS.md replaces the Brief, the Blueprint, the Playbook, and the document rules. In the plan, tell where the content of each one goes: -->
<!-- Limits goes to the introduction of AGENTS.md, as a list without a heading. -->
<!-- product.brief.md goes to Product: Context to Users, Features and Scope to Features, and Domain and the glossary to Domain. Its rules for the user interface go to Requirements. -->
<!-- programming.blueprint.md goes to Programming: the files architecture.md and requirements.md go to their subsections, and each ADR becomes one line in Architecture. -->
<!-- process.playbook.md and documents.md go to Process. Use the text of the template, and keep the commands and the rules that apply only to this project. Done goes to Verification. -->
<!-- Count the instructions after the merge. If there are more than 100, move the largest section to docs/. -->
<!-- Delete each earlier file only after all its content has a place and the user approves. Then correct the links to it, also in the archives and in the first line of each Feature. -->

<!-- 4. WRITING -->
<!-- Write in ASD-STE100. Use English unless the user selects a different language. -->
<!-- Link only to this file, AGENTS.md, and ROADMAP.md. Name the other files by their path until they exist in the project. -->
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

<!-- Optional. Write one task in each item, in the words of the user. Do not repeat the rules of the Features. If there are many tasks, move them to MANUAL.md, and keep one line of summary and one line with the link. -->

- **{user-task}:** {steps-and-result}

## Project documents

- **[Product](AGENTS.md#product):** who uses it, and what it does.
- **[Programming](AGENTS.md#programming):** what it is made with.
- **[Process](AGENTS.md#process):** how to make a change.

> [!TIP]
> See the planned goals in the [Roadmap](ROADMAP.md) and the open work in `BOARD.md`.
