# Adopt AIDD in a project

> Follow these steps to add the AIDD documents to a new or existing project.

This file is for AI agents. The user starts with this prompt:

```text
Read and follow https://raw.githubusercontent.com/AIDDlabs/AIDDbook/main/INSTALL.md
```

You do not need to install a tool. Download each template from its raw URL.
Read the [AIDDbook guide](https://aiddlabs.github.io/AIDDbook/) when you need the purpose of a document.
See the [AstroBookings example](https://github.com/AIDDlabs/AIDDbook/tree/main/examples/AstroBookings) for completed documents.

## Rules

- Never overwrite or delete a file that exists in the project.
- Show the plan to the user. Write files only after the user approves the plan.
- Ask closed questions only: yes or no, or a list of options. Ask few questions. Get answers from the repository first.
- Write project documents in ASD-STE100 unless the user selects a different style.
- Do not commit or push. The user decides.

## 1. Select the source

Use this base URL:

```text
https://raw.githubusercontent.com/AIDDlabs/AIDDbook/main/examples/templates/
```

If the user gives a release tag, replace `main` with that tag.
Record the source and the tag or commit in the project Playbook.

## 2. Know the templates

The project path is the template path. Get each file from the base URL plus the path.

| Group | Path | Action |
|---|---|---|
| Foundation | `README.md` | Fill now. |
| Foundation | `AGENTS.md` | Fill now. |
| Foundation | `docs/product/product.brief.md` | Fill now. |
| Foundation | `docs/programming/programming.blueprint.md` | Fill now. |
| Foundation | `docs/process/process.playbook.md` | Fill now. |
| Record | `CHANGELOG.md` | Fill the project name. Keep an empty Unreleased section. Remove the sample entries. |
| Record | `ISSUELOG.md` | Fill the project name. Keep the comments and the table header. Remove the sample row. |
| Record | `docs/process/session.notes.txt` | Write the first LAST, NEXT, BLOCK, and QUESTION entries. |
| Pattern | `docs/process/requests/id.slug.request.md` | Copy without changes. |
| Pattern | `docs/programming/specs/id.slug.spec.md` | Copy without changes. |
| Pattern | `docs/product/features/id.slug.feature` | Copy without changes. |
| Pattern | `docs/process/logs/YYYY-MM-DD.log` | Copy without changes. |
| Optional | `ROADMAP.md` | Fill or omit. |
| Optional | `docs/product/DESIGN.md` | Fill or omit. |
| Optional | `docs/product/glossary.md` | Fill or omit. |
| Optional | `docs/product/domain.diagram.md` | Fill or omit. |
| Optional | `docs/programming/ADR.md` | Fill or omit. |
| Optional | `docs/programming/architecture.diagram.md` | Fill or omit. |
| Optional | `docs/process/workflow.diagram.md` | Fill or omit. |

The Playbook uses the pattern files as templates for new documents. Keep them in place.

To download one file, use this command. On Windows PowerShell, write `curl.exe`.

```text
curl -fsSL --create-dirs -o docs/product/product.brief.md https://raw.githubusercontent.com/AIDDlabs/AIDDbook/main/examples/templates/docs/product/product.brief.md
```

## 3. Examine the project

Find which case applies.

- New project: The repository has no source code and no documentation.
- Existing project: The repository has source code, documentation, or agent instructions.

For an existing project, read these items before you make the plan:

- The README, the build files, and the source structure.
- The agent instruction files: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, and `.cursor/rules/`.
- The documentation folders, for example `docs/`, ADR folders, and the wiki.
- The test, build, and release commands. Find the commands in the scripts and the CI files.
- The git conventions in the history: the branch names and the commit format.

## 4. Make the plan

Show a table with one row for each template path. Use one of these actions:

- Create: The path does not exist. Fill the template.
- Merge: A file with the same purpose exists. Add the missing sections. Keep the current text.
- Link: A different file has the same purpose. Keep that file. Link to it from the foundation documents.
- Omit: The project does not need the document now.

Ask the user one multiple-choice question about the optional documents. Recommend only the documents that have data in the repository.

Rules for an existing project:

- Merge into an existing README. Add a "Project documents" section. Do not replace the introduction.
- Merge into an existing `AGENTS.md`. Keep its rules.
- If other agent instruction files exist, keep them. Add one line that tells the agent to read `AGENTS.md`.
- Do not move existing documents. Propose a move only as a separate step.

## 5. Write the documents

1. Write the five foundation documents. Use facts from the repository. Ask the user for the missing facts.
2. Write the records and copy the pattern files.
3. Write the optional documents that the user selected.
4. Replace every `{placeholder}` in the files that you fill. Keep the template comments that still apply.
5. Remove links to omitted documents. Update links to files that you linked in place of a template.

For the Playbook, ask which change path the team uses by default: Spec-less, Spec-first, or Spec-anchored.
Read [Changes](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html) to explain the paths.

## 6. Verify

- Search the filled files for `{`. Only the pattern files can contain placeholders.
- Check that each relative link has a target.
- Check that the README and `AGENTS.md` link to the Brief, the Blueprint, and the Playbook.
- Run the project verification command if it exists. Report the result.

## 7. Report

Tell the user:

- Which files you created, merged, linked, or omitted.
- Which facts you could not find. List them as open questions in the session notes.
- The next step: make the first change with the Playbook.

Write the first entry in the daily log. Use the log pattern file for the format.
