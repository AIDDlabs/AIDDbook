# {project-name} — Document rules

> The documents start in AGENTS.md, and grow or shrink with the project. This document tells when they do it, and where to write each fact. Apply it only to the documents that you edit.

<!-- Keep these rules in each project. Change only the language and the places. -->

## Structure

- `AGENTS.md` is the root. It always has an introduction, Limits, Product, Programming, and Process.
- `README.md` stays separate, because it is for people.
- Add your own sections only in Product, Programming, or Process.

| Section | File, when it leaves its parent |
|---|---|
| Product | `docs/product/product.brief.md` |
| Programming | `docs/programming/programming.blueprint.md` |
| Process | `docs/process/process.playbook.md` |
| A section of these files | `{section}.md`, in the same folder |

## Grow and shrink

- Count the lines with text. Do not count headings or comments.
- More than 10 lines: move the section to its file. Keep one line of summary and one line with the link.
- Fewer than 5 lines, and only one parent: propose to move the file into its parent.
- From 5 to 10 lines: do not move the content.
- The parent is the document that has the summary. All other links are references.
- Correct all links, and move content in a separate commit.

## Limits

- A file has a maximum of 100 lines. This includes Specs and Features.
- If a Spec does not fit, divide the change. If a Feature does not fit, divide the function.
- The changelog has no maximum, because it is a history.
- The section Limits has a maximum of 10 lines, and never leaves `AGENTS.md`.
- Board, Roadmap, Findings, Changelog, Features, and Specs always have their own files. Their sections have no limit of 10 lines.

## Writing

- Start with one paragraph of 3 sentences or fewer. Then use lists.
- Use checkboxes only for items that a person or an agent completes.
- Use a table or code if it is clearer than a list.
- Write one idea in each line.
- Write in {language}, with the rules of ASD-STE100 (Simplified Technical English), or with its principles if the language is not English.

## Write each fact in one place

If someone breaks a rule in six months, is that a fault? If it is not, the rule is temporary: write it in the Spec, in EARS.
If it is, the rule must last. Write it one time, in its place:

| Fact | Place | Recommended syntax |
|---|---|---|
| For whom, and why | Description of the Feature in `docs/product/features/` | User story |
| Business rule | `Rule` in the Feature | RuleSpeak |
| One case | Scenario in the Feature | Given, When, Then |
| Limit of the system | [Programming](../../AGENTS.md#programming) | EARS |
| Selection between alternatives | [Programming](../../AGENTS.md#programming) | Context, decision, consequence |
