# AstroBookings — Playbook

> This playbook tells how to act in each step of a change, from the agreement to the delivery.

## Board

[BOARD.md](../../BOARD.md) tells who does what now. People and agents share it. Update it in each of these moments:

- **You start:** read the latest version. Compare it with Git, and correct your items.
- **You finish a step:** write the result in LAST and the subsequent step in NEXT.
- **You cannot continue:** move the task to BLOCK, and write the cause.
- **A person must decide:** write it in QUESTION, and mention that person. The agent that receives the answer removes the question.
- **A different person or agent must do a task:** add it to NEXT, and mention who must do it.
- **You commit:** include the board in the last commit of the change, with the state after it. A commit that only moves content does not need it.
- Write each item in one line: `` `@name`: task ``. You can add an item for a different person or agent, but then only they change it.
- Write a maximum of 10 items in each section. LAST has only the last result of each person or agent. You can add a GitHub note to a section.
- Too many items? Move a goal to [ROADMAP.md](../../ROADMAP.md), a problem to [FINDINGS.md](../../FINDINGS.md), and an agreement to a Spec.

## 1. Agree

- Does the change fit in the conversation? Continue without a Spec.
- If it does not fit, write a [Spec](../programming/specs/S0010.show-sold-out.spec.md) for one of these reasons:
  - **Validate:** the analyst must approve the written change before the code.
  - **Delegate:** a different person, agent, or session does the work.
  - **Control:** the work has many parts, and people must see what is not complete.
- The agent proposes the answer in one sentence and continues. The user can correct it.
- The agent stops only if it thinks that the analyst must approve the change before the code.
- If the behavior changes, change the [Feature](../product/features/) before the code. If a Scenario contradicts the change, tell the team lead.
- Write each fact in one place: see the [document rules](documents.md#write-each-fact-in-one-place).

## 2. Develop

Start from `main`. Use one short-lived branch for each change. The type is `feat`, `fix`, `refactor`, `test`, `docs`, or `chore`, as in the Spec.

| Change | Branch | Example |
|---|---|---|
| With a Spec | `type/id-slug` | `fix/S0010-show-sold-out` |
| Without a Spec | `type/slug` | `docs/refund-terms` |

## 3. Verify

Meet the [Done list](../../AGENTS.md#done). Check each Scenario that changed.
Write in [FINDINGS.md](../../FINDINGS.md) only what you could not correct.

## 4. Deliver

- **Spec:** archive or delete it. The Feature stays current.
- **Goal:** when its measure is met, delete it from the [Roadmap](../../ROADMAP.md) and write its result in the [changelog](../../CHANGELOG.md), in the same commit.
- **Discarded goal:** delete it, and give the reason in the commit. The team lead approves each change to the goals.
- **New function:** add it to the [Brief](../product/product.brief.md).
- **Commit:** use Conventional Commits, `type(scope): result (id)`, for example `fix(auth): reject incorrect passwords (SC0001)`.
- **Pull request:** open it against `main`, with the reason and the evidence.
- **Merge:** wait for the approval of the team lead and for successful checks.
- **Release:** set the version in the changelog and tag `main`. Then check sign-in and one booking in production.
