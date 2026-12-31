# {project-name} — Agent instructions

> {project-name} must {main-objective}. You choose how, within these limits:

<!-- Write only limits that an agent cannot find in the code, and that cause damage if it breaks them. The other rules go in their section. -->
<!-- The user selects the language. If it is not English, follow the principles of ASD-STE100: short sentences, one idea in each line, and one word for each thing. -->
<!-- In all languages, keep the words of EARS in English and in uppercase: WHEN, WHILE, WHERE, IF, THEN, and SHALL. They are keywords, and agents and tools can find them. -->

- Get approval from {owner} before you {restricted-action}, or go out of the [scope](#features).
- Do not change {protected-files-or-data}.
- Write the documents in {language}, with the rules of ASD-STE100 (Simplified Technical English), and each fact in only one place.
- Keep each document under 100 instructions: lines with text, without headings, tags, table headers, comments, code, and diagrams. If this one has more, move its largest section to `docs/`, for example `docs/PROCESS.md`, and leave a summary and a link.

<!-- Write only the subsections that have content. Do not add other sections. -->

## Product

### Users

<!-- One line for each type of user. The reason is the problem that they have without the product. -->

- **{user}:** wants to {goal}, because {problem}.

### Features

<!-- One line for each feature that exists, with the result for its user. Link the .feature file if there is one. In a legacy project, an agent can read the code and propose the list. -->
<!-- In a new project, no feature exists. Keep only Out of scope and Planned, and add the line of each feature when you deliver it. -->

- **{feature}:** {user} can {result}.
- **Out of scope:** {excluded-feature}, because {reason}.
- **Planned:** see the [ROADMAP](ROADMAP.md).

### Domain

<!-- The words of the business that an agent can confuse, each with its definition and its rule. Use the same words in the code. -->

- **{entity-or-term}:** {definition}. {rule}.

## Programming

### Stack

<!-- Versions are in the package files. -->

- **{layer}:** {technology}, because {reason}.
- **Commands:** `{start-command}` starts the project, and `{verification-command}` verifies it.

### Architecture

<!-- One line for each component, with its decisions. Write only what an agent cannot find in the code. -->

- **{component}:** {responsibility}. It uses {other-component}. {decision}, because {reason}.

### Requirements

<!-- Use EARS. Add a limit only if it applies to many functions, and an agent can break it and not know. Omit a limit that a tool checks. If a limit applies to one function, write it in its Feature. Keep existing IDs. -->

- `B1` The system SHALL {system-constraint}. **Check:** {how-to-prove-it}.
- `B2` The user interface SHALL {interface-constraint}. **Check:** {how-to-prove-it}.

## Process

<!-- Keep these rules in each project, and replace the data in braces. When a file exists in the project, change its path to a link. -->

### Lifecycle

- **Agree** on the change before the code.
  - If the behavior changes, change its Feature in `docs/product/features/` first.
  - Write a Spec in `docs/programming/specs/` only if the change does not fit in the conversation, or if {approver} must approve it before the code.
  - Do not write code for a Spec in `draft`. Only a person changes its status to `approved`.
- **Develop** in a branch `type/slug` from `{base-branch}`. You choose how.
- **Verify** each point of [Verification](#verification).
- **Deliver** after the approval of {reviewer}, with Conventional Commits that give the reason and the evidence.
  - Archive the Spec. The Feature stays current.
  - Release with {release-procedure}, and then check {release-target}.

### Verification

- **Code:** `{verification-command}` passes.
- **Behavior:** each Scenario that changed is checked, and the evidence names its ID.
- **Documents:** they agree with the code, also MANUAL, if it exists.
- **Quality:** read the change as a reviewer who did not write it. Find errors, risks, and debt, such as duplicated code, complex code, or a name that is not in [Domain](#domain).
- **Findings:** correct what you find. If you cannot correct it now, write it in FINDINGS, as broken, risk, or debt.
- **Report:** what changed, the evidence, what you did not check, and what {owner} must decide.

### Tracking

- **[ROADMAP](ROADMAP.md):** what we want. Only {owner} approves a change to the goals. If Now becomes empty, do not invent a goal: propose the next one in QUESTION of STATUS.
- **STATUS:** who does what now. Read it when you start. Update it when you finish a step, when you cannot continue, and when a person must decide.
- **Items of STATUS:** one line each, `` `@name`: task ``, and a maximum of 10 in each section. Change only yours. To delegate a task, add it to NEXT.
- **FINDINGS:** what is broken, a risk, or debt, and waits for its correction. Read it when you start. Before each release, review the full project, and select what to correct. Delete a finding after its correction passes verification. If {owner} decides not to correct it, delete it, and give the reason in the commit.
- **CHANGELOG:** what changed for the users. When a goal is met, move it here from ROADMAP, in the same commit.
