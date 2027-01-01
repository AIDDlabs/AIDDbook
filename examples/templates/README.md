<!-- AIDD start: these comments tell an agent how to adopt the templates. Remove them after you fill this file. -->

<!-- 1. PROFILE -->
<!-- AIDD has three profiles. Each one contains the documents of the one before it. They tell how much you document, not the size or the quality of the project: -->
<!-- Lite: README.md, AGENTS.md, and STATUS.md. For a project that only needs context and the state of the work. -->
<!-- Standard: also ROADMAP.md and specs/. For a project with goals to follow, and changes that a person must approve. -->
<!-- Full: also CHANGELOG.md, FINDINGS.md, MANUAL.md, and docs/. For a product with users, versions, and behavior to keep. -->
<!-- If the user did not select a profile, propose the smallest one that is sufficient, give the reason, and wait for the answer. -->
<!-- Each profile is for a project with software, or without it, such as an event, a course, or the coordination of a team. Ask only if the files do not tell it. -->
<!-- In this file and in AGENTS.md, a mark at the end of a line tells where the line applies: Lite, Standard, Full, Software, or No software. A line without a mark applies to all. -->
<!-- Delete the lines that do not apply, and then delete the marks. Add no document of a higher profile. -->

<!-- 2. ORDER -->
<!-- Get the templates from https://github.com/AIDDlabs/AIDDbook/tree/main/examples/templates. For a fixed source, use a release tag in place of main. -->
<!-- You can use these templates in any project, also a commercial one, without a notice or a license file. -->
<!-- If the project started from AIDDbase, all the templates are already in it. Fill them in the same order. Delete the documents of the higher profiles. In Full, delete also MANUAL.md, FINDINGS.md, and CHANGELOG.md if they have nothing to tell. Keep id.slug.feature and id.slug.spec.md, if the profile has them, as models, and copy them for each Feature and Spec. -->
<!-- Start with this file, AGENTS.md, and STATUS.md. In Standard and Full, then write ROADMAP.md, with a minimum of one goal in Now. -->
<!-- Write all the instructions for agents in AGENTS.md. Its largest section moves to docs/ only when the file has more than 100 instructions. The new file has no template. -->
<!-- In Full, add MANUAL.md when users do several tasks. Until then, and in the other profiles, write them in the subsection Learn more of this file. -->
<!-- In Full, add FINDINGS.md and CHANGELOG.md when they have something to tell. Do not add an empty one. -->
<!-- In Full, add a Feature for each main behavior. Features are recommended. In Standard and Full, add a Spec only when a change does not fit in the conversation, or when a person must approve it before the work. -->
<!-- All other documents are optional, and they have no template. The user decides their name, place, and format. Propose one only if it helps: -->
<!-- a glossary, if the terms do not fit in Domain. A design system, if there is a user interface. -->
<!-- An entity-relationship diagram, if rules connect several entities. An architecture diagram, if several components exchange data. -->
<!-- A document that is unique in the project has a name in UPPERCASE. Features and Specs have a name in lowercase with an ID. -->

<!-- 3. EXISTING PROJECT -->
<!-- Read the code and the documents first. Then show the plan to the user, with the list of features for AGENTS.md. -->
<!-- A document that exists is not always complete. Compare each section with its template, also if the project uses an earlier version of AIDD. -->
<!-- If the project has no profile, propose the one that contains the documents that it uses. A project that has Features, CHANGELOG.md, FINDINGS.md, or MANUAL.md is Full. -->
<!-- In the plan, include each document of the profile, and AGENTS.md with its nine subsections. Do not delete a document only because it is not in the profile. -->
<!-- For each one, tell if you keep, change, or add it, and name each section that is missing or different. Do not add sections that the template does not have. -->
<!-- Never overwrite an existing file. Merge only after approval, in the order of section 2. -->
<!-- Keep all IDs, and the content that applies only to this project. -->
<!-- Keep the Specs that are open, or that specify a function without a Feature. Remove the impact field, and change the status active to approved. -->
<!-- If the Feature of an active Spec contains all its behavior, and the code agrees, change the status to done, and archive the Spec. -->
<!-- Change the status implemented to done if the verification passed, and archive the Spec without other changes. If it did not pass, use approved. -->
<!-- Keep Requests, daily logs, session notes, and issue logs as history. In the plan, tell which open items move to STATUS.md and FINDINGS.md. -->
<!-- If the project has SESSION.txt, STATUS.md replaces it. Move its open items, add a mention to each one, and then delete SESSION.txt. -->

<!-- 4. FROM AN EARLIER VERSION OF AIDD -->
<!-- From version 1.3 or earlier: -->
<!-- Look for a branch with an update that is not merged. If there is one, ask the user if you start from it. -->
<!-- AGENTS.md replaces the Brief, the Blueprint, the Playbook, and the document rules. In the plan, show a table with each earlier file, its number of instructions, and the place of its content: -->
<!-- Limits goes to the introduction of AGENTS.md. Keep there only what causes damage if an agent breaks it. The other rules go to their section. -->
<!-- product.brief.md goes to Product: Context to Users, Features and Scope to Features, and Domain and the glossary to Domain. Its rules for the user interface go to Requirements. -->
<!-- programming.blueprint.md goes to Programming. Each ADR becomes one line in Architecture, with its ID and its reason. -->
<!-- An ADR that is approved, but has no code, becomes a Spec with the status approved. Link it from its goal in ROADMAP.md. After the verification, write its line in Architecture, and archive the Spec. -->
<!-- process.playbook.md and documents.md go to Process. Use the text of the template, and keep the commands and the rules that apply only to this project. Done goes to Verification. -->
<!-- A file that left one of these documents, such as architecture.md or requirements.md, goes to its subsection. If only some changes need it, such as a file format or a test procedure, keep it as an optional document, and link it from its subsection. -->
<!-- If the total has more than 100 instructions, write the largest section directly in docs/, and repeat until AGENTS.md fits. The new file also has a maximum of 100: make it shorter, or move detail to a Feature. -->
<!-- Before you move or delete a file, look for its path in the code, the scripts, and the installers. A document can be part of the product. -->
<!-- Delete each earlier file only after all its content has a place and the user approves. Then correct the links to it, also in the archives and in the first line of each Feature. -->
<!-- From version 1.4: update the introduction and the three sections of AGENTS.md with the text of the template, and divide this file into Use it and Develop it. -->
<!-- From version 1.6 or earlier: STATUS.md is the new name of BOARD.md, and its sections are the same. In one commit, rename the file, keep all its items, and correct its name in the documents, the links, the scripts, and the instructions of other tools. Do not keep the two files. -->
<!-- From version 1.8 or earlier: write the profile in the introduction of AGENTS.md. The place of the Specs is now specs/. A project can keep docs/programming/specs/: then write that path in AGENTS.md, and do not create specs/. -->
<!-- If the user prefers the new place, move all the Specs and their archive in one commit, and correct the links. -->

<!-- 5. CHANGE THE PROFILE -->
<!-- Get approval first. Then change the profile in AGENTS.md, add the templates that are missing, and add the lines of this file and of AGENTS.md that have the mark of the new profile. Delete the lines that have only the mark of the earlier one. -->
<!-- Do not rename or write again a document that exists. Keep its content and its IDs. -->
<!-- From Lite to Standard: the goal in the note of NEXT becomes the first goal of ROADMAP.md, with its measure. STATUS.md keeps the tasks. -->
<!-- From Standard to Full: move the open problems of NEXT to FINDINGS.md, and start CHANGELOG.md with the next result. A Spec without a Feature can stay the living document. -->
<!-- To a lower profile: tell in the plan where the content of each document goes. Delete a document only after its content has a place. -->

<!-- 6. WRITING -->
<!-- Write in ASD-STE100. Use English unless the user selects a different language. Then translate also the headings and the keywords of Gherkin, but not the file names or the keywords of EARS. -->
<!-- Link only to this file, AGENTS.md, STATUS.md, and, in Standard and Full, ROADMAP.md. Name the other files by their path until they exist in the project. -->
<!-- Replace {owner} and {repository} in the badge links. Remove the badges if the project has no public repository. -->
<!-- Add the version badge with the first Git tag, and the license badge and the license link with the file LICENSE. Until then, remove them. -->

# {project-name}

> {project-name} helps {users} to {main-task}.

[![Version](https://img.shields.io/github/v/tag/{owner}/{repository}?sort=semver&label=version)](https://github.com/{owner}/{repository}/tags)
[![License](https://img.shields.io/github/license/{owner}/{repository})](LICENSE)

**Status:** {alpha-production-or-maintenance}. See [what we do now](STATUS.md). <!-- Lite -->
**Status:** {alpha-production-or-maintenance}. See [where we are going](ROADMAP.md). <!-- Standard -->
**Status:** {alpha-production-or-maintenance}. See [where we are going](ROADMAP.md) and what is new in `CHANGELOG.md`. <!-- Full -->

## Use it

<!-- For the people who use the product. Speak to them as "you". Do not write here how to develop it. -->
<!-- Add this section with the first version that a person can use. Until then, omit it, and tell in the line Status, below the title of this file, that the product is not ready to use. -->
<!-- Omit it also if the project gives nothing that a person can use, such as the coordination of a team. -->

### Getting started

1. {open-or-install-the-product}
2. {first-useful-action}
3. Check that {expected-result}.

### Learn more

<!-- Write one task in each item, in the words of the user. Do not repeat the rules of the Features. In Full, if users do several tasks, move them to MANUAL.md, and keep one line that invites to read it, with the link. -->

- **{user-task}:** {steps-and-result}

## Develop it

<!-- For the people who change the product. The instructions for agents are in AGENTS.md: do not repeat them here. -->
<!-- In a project without software, the name of this section is Work on it, and Set it up tells how to get access and start to help. -->

### Set it up

1. Install {prerequisites}. <!-- Software -->
2. Run `{install-command}`. <!-- Software -->
3. Run `{start-command}`. <!-- Software -->
1. Get access to {shared-folder-or-tool}. <!-- No software -->
4. Check that {expected-result}.

### Useful documents

<!-- Link only the documents that help a person. Delete the others. -->

- [STATUS](STATUS.md): who does what now, people and agents. If your name is in QUESTION, the work waits for you.
- [AGENTS](AGENTS.md): the [product](AGENTS.md#product), the [technology](AGENTS.md#programming), and [how we make a change](AGENTS.md#process). <!-- Software -->
- [AGENTS](AGENTS.md): the [product](AGENTS.md#product), and [how we make a change](AGENTS.md#process). <!-- No software -->

---

Made by [{author}]({author-link}) · [{license} license](LICENSE) · [Repository](https://github.com/{owner}/{repository})
