# AIDD · Working model

> Give humans and agents the same project context, so that agents choose how to work within agreed limits.

**Status: alpha.** AIDD is content, not technology. It works with any product, agent, and tool. It requires no scripts and no skills.

- [Templates](../../examples/templates/): the format of each document. Their comments guide the agent.
- [AstroBookings](../../examples/AstroBookings/README.md): a fictional project with filled documents.
- [Public guide](https://aiddlabs.github.io/AIDDbook/): explanations for humans.

## What an agent needs

| Need | Question | Place |
|---|---|---|
| Objective | What must be true at the end? | AGENTS, Brief, Feature or Spec |
| Context | What can the agent not find in the code? | Brief, Blueprint, and their details |
| Limits | What needs approval, and what must not change? | AGENTS, Blueprint constraints |
| Done | Which evidence proves the result? | AGENTS |

Before you add a rule, ask: if we delete it, what fails, and who detects it? If there is no answer, do not add the rule.
Do not write steps that an agent can find without help. Write the result and the reason.

## Documents

These documents are required. **Foundation** documents are what you need to start, and before each change. They are short, and the minimum for a new or a legacy project.
**Tracking** documents are in the root, and each one starts when it is necessary. Do not create an empty one.

| Group | Document | Question | Starts with |
|---|---|---|---|
| Foundation | `README.md` | What is the project, and how do people start? | |
| Foundation | `AGENTS.md` | What are the objective, the limits, and the proof for agents? | |
| Foundation | `docs/product/product.brief.md` | What do we build, and why? | |
| Foundation | `docs/programming/programming.blueprint.md` | Which architecture and constraints apply? | |
| Foundation | `docs/process/process.playbook.md` | How do we change and release? | |
| Tracking | `ROADMAP.md` | What do we want to get? | The first goal, when the project starts |
| Tracking | `FINDINGS.md` | What is wrong, or can be better? | The first finding that stays open |
| Tracking | `SESSION.txt` | Where do I continue? | The first session that leaves open work |
| Tracking | `CHANGELOG.md` | What changed for users? | The first change that users can see |

The roadmap contains only the goals and the features that do not exist. When a goal is met, its features go in the Brief, which lists what exists today. `SESSION.txt` is a state that you overwrite: NEXT, LAST, BLOCK, and QUESTION, with 0 to 3 items in each one.
The findings are what you could not correct during the usual development: Broken, Risk, and Debt. Remove a finding after verification.

The other documents are optional. Add one only when its condition applies:

| Optional document | Add it when |
|---|---|
| `docs/product/glossary.md` | People use a term in different ways. |
| `docs/product/DESIGN.md` | The product has a user interface. |
| `docs/product/domain.diagram.md` | Rules connect several entities. |
| `docs/product/features/` | People must agree on behavior and check it. Recommended. |
| `docs/programming/specs/` | The agreement must leave the conversation. |
| `docs/programming/architecture.diagram.md` | Several components exchange data. |
| `docs/programming/ADR.md` | A technical decision must last. |

Link facts instead of copying them, because copies drift apart. Keep documents short, because agents load them as context.

## Changes

Ask one question: does the change fit in the conversation? If it does, make the change without a Spec. Write a Spec when the agreement must leave the conversation, for one of these reasons:
**validate** (a person must approve the written change before the code), **delegate** (a different person, agent, or session does the work),
or **control** (the work has many parts, and people must see what is not complete).

The agent proposes the answer in one sentence and continues. It stops only if it thinks that a person must approve first. The user can correct it.

| Moment | Spec, if there is one | Feature |
|---|---|---|
| Agree | Problem, solution, limits, and status | Write or change it |
| Develop | Guide and status | Objective |
| Verify | Close it | Check each Scenario |
| After | Archive or delete it | Keep it current, to find regressions |

Agree on the Feature before the code. If not, it describes the code and not the agreement.
A Spec states the objective and the limits, not the steps. It names the Scenario IDs and does not copy the behavior. Its status is `draft`, `approved`, `done`, or `failed`. Do not write code for a Spec in `draft`. Only a person approves it, and the approval includes the Scenarios that it names.

## Contract

Each function has one living document: its Feature. Features are recommended. A person, an agent, or a test can check them.
Without a Feature file, write the behavior in EARS in the Spec, and keep that Spec current.

If someone breaks a rule in six months, is that a fault? If not, the rule is temporary: write it in the Spec. If it is, select its place:

| Fact | Place | Recommended syntax | ID |
|---|---|---|---|
| For whom, and why | Description of the Feature | User story | `F0001` |
| Business rule, or limit of one function | `Rule` in the Feature | RuleSpeak | |
| One case | Scenario in the Feature | Given, When, Then | `SC0001` |
| Limit of the system | Blueprint | EARS | `B1` |
| Selection between alternatives | ADR | Context, decision, consequences | `ADR 001` |
| Temporary requirement | Spec `S0001` | EARS | `R1`, or `S0001R1` in other files |

The commit or the pull request keeps the reason and the evidence of one change. Write each fact only one time. Add a limit to the Blueprint only if it applies to many functions and an agent can break it and not know.
Omit it if a tool checks it. If there are more than 10 limits, move them to an optional `constraints.md` and link it from the Blueprint.

An ID is unique in the project, but `R1` is unique in its Spec. Do not use an ID again. Name the ID in the test or in the evidence.

## Responsibilities

- **Humans** set the objective, the priorities, and the limits. They approve what the limits name.
- **Agents** choose how to reach the objective. They give evidence, and ask when a limit applies.
- **Checks** compare the result with the contract. Each project selects its tools.
