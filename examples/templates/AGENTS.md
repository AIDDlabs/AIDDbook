# {project-name} — Agent instructions

> {project-name} must {main-objective}. Choose how to reach this objective within the limits below. Read `BOARD.md` first, if it exists.

<!-- This file has all the instructions of the project: an introduction with the limits, and the sections Product, Programming, and Process. Do not add other sections. -->
<!-- Write only the subsections that have content. Add your own subsections only if these do not fit. -->
<!-- Write only limits that an agent cannot find in the code. Before you add one, ask: if we delete it, what fails, and who detects it? If there is no answer, do not add it. -->

- {owner} sets the objective, the priorities, and the limits. You choose how, and give evidence.
- Get approval from {owner} before you {restricted-action}.
- Get approval before you go out of the scope of the product.
- Do not change {protected-files-or-data} without approval.
- Do not write code for a Spec in `draft`. Only a person changes its status to `approved`.

## Product

### Users

- **{user-group}:** {tasks}
- **Problem:** {problem-and-effect}

### Features

<!-- One line for each feature that exists. In a legacy project, an agent can read the code and propose the list. Link the .feature file if there is one. -->

- {feature}
- **Out of scope:** {excluded-feature}
- The goals and the planned features are in the [Roadmap](ROADMAP.md).

### Domain

<!-- Terms that people use in different ways, entities, and the rules between them. -->

- **{term-or-entity}:** {definition-or-rule}

## Programming

<!-- Write only what an agent cannot find in the code. Versions are in the package files, and the start command is in the README. -->

### Stack

- **{layer}:** {technology}, because {reason}.

### Architecture

- **{component}:** {responsibility}
- **Decision:** {selection-between-alternatives}, because {reason}.

### Requirements

<!-- Use EARS. Add a limit only if it applies to many functions, and an agent can break it and not know. Omit a limit that a tool checks. Keep existing IDs. -->

- `B1` The system SHALL {system-constraint}. **Check:** {how-to-prove-it}.
- `B2` The user interface SHALL {interface-constraint}. **Check:** {how-to-prove-it}.

## Process

<!-- Keep these rules in each project. Replace the data in braces. When a file exists in the project, change its path to a link. -->

### Lifecycle

- **Agree** before the code.
  - Does the change fit in the conversation? Continue without a Spec. Propose the answer in one sentence, and continue.
  - If it does not fit, write a Spec in `docs/programming/specs/`, to validate the change before the code, to delegate it, or to control its parts.
  - Stop only if you think that {approver} must approve the change before the code.
  - If the behavior changes, change its Feature in `docs/product/features/` first. If a Scenario contradicts the change, tell {owner}.
- **Develop** in the branch `type/id-slug`, or `type/slug` without a Spec, from `{base-branch}`. The type is `feat`, `fix`, `refactor`, `test`, `docs`, or `chore`.
- **Verify** the result: see [Verification](#verification).
- **Deliver** after the approval of {reviewer}.
  - Commit with Conventional Commits, `type(scope): result (id)`, and give the reason and the evidence.
  - Archive or delete the Spec. The Feature stays current. Add a new function to [Features](#features).
  - Release with {release-procedure}, deploy with {deployment-procedure}, and then check {release-target}.

Write each fact one time, in {language}, with one idea in each line and the rules of ASD-STE100.
If someone breaks a rule in six months, is that a fault? If it is not, write it in the Spec, in EARS. If it is, write it in its place:

| Fact | Place | Recommended syntax |
|---|---|---|
| For whom, and why | Description of the Feature | User story |
| Business rule | `Rule` in the Feature | RuleSpeak |
| One case | Scenario in the Feature | Given, When, Then |
| Limit of the system | [Requirements](#requirements) | EARS |
| Selection between alternatives | [Architecture](#architecture) | Decision and reason |

### Verification

- `{verification-command}` passes.
- Each Scenario that changed is checked, and the evidence names its ID.
- The documents agree with the code: this file, the Feature, the manual, `CHANGELOG.md`, `BOARD.md`, and `FINDINGS.md`.
- Each file has a maximum of 100 instructions: lines with text, without headings, table headers, comments, code, and diagrams. The changelog and the archives have no maximum.
- If this file has more, move its largest section to `docs/PRODUCT.md`, `docs/PROGRAMMING.md`, or `docs/PROCESS.md`. Keep here one line of summary and one line with the link, and correct all links.
- If a different file has more, make it shorter, or divide the change or the function.
- Your report tells what changed, the evidence, what you did not check, and each decision that {owner} must confirm.

### Tracking

- `BOARD.md` tells who does what now. Read the latest version when you start, and compare it with Git.
- Update it when you finish a step, when you cannot continue, and when a person must decide. Include it in the last commit of the change.
- Write each item in one line, `` `@name`: task ``, with a maximum of 10 items in each section. Only its owner changes an item.
- To delegate a task, add it to NEXT, and mention who must do it. When a person answers a QUESTION, delete it.
- The [Roadmap](ROADMAP.md) tells the goals. {owner} approves each change to them.
- When the measure of a goal is met, delete the goal, and write its result in `CHANGELOG.md` in the same commit. If you discard it, give the reason in the commit.
- `FINDINGS.md` tells the problems that you could not correct. Delete each one after its correction passes verification.
- Create a tracking document when it has something to tell.
