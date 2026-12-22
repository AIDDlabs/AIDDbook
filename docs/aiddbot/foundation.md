# AIDD · Working model

> Give humans and agents the same project context, so that agents choose how to work within agreed limits.

**Status: alpha.** AIDD is content, not technology. It works with any product, agent, and tool. It requires no scripts and no skills.

- [Templates](../../examples/templates/): the format of each document. Their comments guide the agent.
- [AstroBookings](../../examples/AstroBookings/README.md): a fictional project with filled documents.
- [Public guide](https://aiddlabs.github.io/AIDDbook/): explanations for humans.

## What an agent needs

Capable agents need less detail about how to work, and more clarity about the result and the limits.

| Need | Question | Place |
|---|---|---|
| Objective | What must be true at the end? | AGENTS, Brief, Scenarios |
| Context | What can the agent not find in the code? | Brief, Blueprint, and their details |
| Limits | What needs approval, and what must not change? | AGENTS, Blueprint constraints |
| Done | Which evidence proves the result? | AGENTS |

Before you add a rule, ask: if we delete it, what fails, and who detects it? If there is no answer, do not add the rule.
Do not write steps that an agent can find without help. Write the result and the reason.

## Documents

| Document | Question |
|---|---|
| `README.md` | What is the project, and how do people start? |
| `AGENTS.md` | What are the objective, the limits, and the proof for agents? |
| `docs/product/product.brief.md` | What do we build, and why? |
| `docs/product/features/` | How does the product behave? |
| `docs/programming/programming.blueprint.md` | Which architecture and constraints apply? |
| `docs/process/process.playbook.md` | How do we change and release? |
| `docs/process/session.notes.txt` | What is open? |
| `CHANGELOG.md` | What changed for users? |

Add a roadmap, glossary, design system, diagram, or ADR only when the project needs one.
Link facts instead of copying them, because copies drift apart. Keep documents short, because agents load them as context.

## Changes

Ask one question: does the behavior that users see change?

- **Direct:** No. Make the change and verify it.
- **Contract:** Yes. Change the Scenarios first, then the code.

A large change can start with a short plan. Delete the plan when the change is done.
The commit or the pull request keeps the reason and the evidence. Git keeps the history.

## Contract

- Scenarios specify observable behavior. A person, an agent, or a test can run them.
- Constraints specify quality, such as security, performance, and accessibility. Write them in EARS in the Blueprint.
- Put each rule in one of the two, never in both.

| Entity | Example | Place |
|---|---|---|
| Feature | `F0001` | One `.feature` file |
| Scenario | `SC0001` | A Feature |
| Constraint | `B1` | Blueprint |

An ID is unique in the project. Do not use it again. Name the ID in the test or in the evidence.

## Continuity

The session notes list only open work: NEXT, BLOCK, QUESTION, and PROBLEM.
A session can stop at any time, so write each item when you know it. Remove it when it is done.

## Responsibilities

| Role | Responsibility |
|---|---|
| Humans | Set the objective, the priorities, and the limits. Approve what the limits name. |
| Agents | Choose how to reach the objective. Give evidence. Ask when a limit applies. |
| Checks | Compare the result with the contract. Each project selects its tools. |
