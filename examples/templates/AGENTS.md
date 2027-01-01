# {project-name} — Agent instructions

> {project-name} must {main-objective}. You choose how, within these limits:

<!-- A mark at the end of a line tells where the line applies: the profiles Lite, Standard, and Full, or a project with Software or with No software. -->
<!-- A line without a mark applies to all. Delete the lines that do not apply, and then delete the marks. -->
<!-- Write only limits that an agent cannot find in the code, and that cause damage if it breaks them. The other rules go in their section. -->
<!-- The user selects the language. If it is not English, follow the principles of ASD-STE100: short sentences, one idea in each line, and one word for each thing. -->
<!-- In all languages, keep the words of EARS in English and in uppercase: WHEN, WHILE, WHERE, IF, THEN, and SHALL. They are keywords, and agents and tools can find them. -->

- Get approval from {owner} before you {restricted-action}, or go out of the [scope](#features).
- Do not change {protected-files-or-data}.
- This project uses the AIDD profile {lite-standard-or-full}. Get approval from {owner} before you add a document of a higher profile.
- Write the documents in {language}, with the rules of ASD-STE100 (Simplified Technical English), and each fact in only one place.
- Keep each document under 100 instructions: lines with text, without headings, tags, table headers, comments, code, and diagrams. If this one has more, move its largest section to `docs/`, for example `docs/PROCESS.md`, and leave a summary and a link.

<!-- Write only the subsections that have content. Do not add other sections. -->

## Product

### Users

<!-- One line for each type of user. The reason is the problem that they have without the product. In a project without software, the product is the result of the project. -->

- **{user}:** wants to {goal}, because {problem}.

### Features

<!-- One line for each feature that exists, with the result for its user. Link the .feature file if there is one. In a legacy project, an agent can read the code and propose the list. -->
<!-- In a project without software, a feature is a result or a service that the user gets. -->
<!-- In a new project, no feature exists. Keep only Out of scope and Planned, and add the line of each feature when you deliver it. -->

- **{feature}:** {user} can {result}.
- **Out of scope:** {excluded-feature}, because {reason}.
- **Planned:** see the [ROADMAP](ROADMAP.md). <!-- Standard, Full -->

### Domain

<!-- The words of the business that an agent can confuse, each with its definition and its rule. Use the same words in the code. -->

- **{entity-or-term}:** {definition}. {rule}.

## Programming

<!-- Delete this section in a project without software. Write its tools and its rules in Process. -->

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

- **Agree** on the change before the work.
  - If the behavior changes, change its Feature in `docs/product/features/` first. <!-- Full -->
  - Write a Spec in `specs/` only if the change does not fit in the conversation, or if {approver} must approve it before the work. <!-- Standard, Full -->
  - Do not start the work of a Spec in `draft`. Only a person changes its status to `approved`. <!-- Standard, Full -->
- **Develop** the change. You choose how.
  - Use a branch `type/slug` from `{base-branch}`. <!-- Software -->
- **Verify** each point of [Verification](#verification).
- **Deliver** after the approval of {reviewer}, and give the reason and the evidence.
  - Use Conventional Commits. <!-- Software -->
  - Archive the Spec. <!-- Standard, Full -->
  - Keep the Feature current. <!-- Full -->
  - Release with {release-procedure}, and then check {release-target}. <!-- Software -->

### Verification

- **Code:** `{verification-command}` passes. <!-- Software -->
- **Result:** the change does what we agreed, and the evidence shows it.
- **Behavior:** each Scenario that changed is checked, and the evidence names its ID. <!-- Full -->
- **Documents:** they agree with the result.
- **Manual:** MANUAL agrees with the result, if it exists. <!-- Full -->
- **Quality:** read the change as a reviewer who did not write it. Find errors, risks, and debt, such as duplicated content, unnecessary complexity, or a name that is not in [Domain](#domain).
- **Findings:** correct what you find. If you cannot correct it now, add a task to NEXT of STATUS. <!-- Lite, Standard -->
- **Findings:** correct what you find. If you cannot correct it now, write it in FINDINGS, as broken, risk, or debt. <!-- Full -->
- **Report:** what changed, the evidence, what you did not check, and what {owner} must decide.

### Tracking

- **Goal:** the note of NEXT in STATUS tells it. Only {owner} approves a change to it. <!-- Lite -->
- **[ROADMAP](ROADMAP.md):** what we want. Only {owner} approves a change to the goals. If Now becomes empty, do not invent a goal: propose the next one in QUESTION of STATUS. <!-- Standard, Full -->
- **Goals that are met:** delete each one from ROADMAP, and write its result in LAST of STATUS and in the commit. <!-- Standard -->
- **[STATUS](STATUS.md):** who does what now. Read it when you start. Update it when you finish a step, when you cannot continue, and when a person must decide.
- **Items of STATUS:** one line each, `` `@name`: task ``, and a maximum of 10 in each section. Change only yours. To delegate a task, add it to NEXT.
- **FINDINGS:** what is broken, a risk, or debt, and waits for its correction. Read it when you start. Before each release, review the full project, and select what to correct. Delete a finding after its correction passes verification. If {owner} decides not to correct it, delete it, and give the reason in the commit. <!-- Full -->
- **CHANGELOG:** what changed for the users. When a goal is met, move it here from ROADMAP, in the same commit. <!-- Full -->
