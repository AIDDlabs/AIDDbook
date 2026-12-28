# AIDDbook — Playbook

> This playbook tells how to act in each step of a change, from the agreement to the delivery.

AIDDbook is its own example. It follows its own [templates](../../examples/templates/).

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
- If it does not fit, write a Spec in `docs/programming/specs/` for one of these reasons:
  - **Validate:** the owner must approve the written change before the code.
  - **Delegate:** a different person, agent, or session does the work.
  - **Control:** the work has many parts, and people must see what is not complete.
- The agent proposes the answer in one sentence and continues. The owner can correct it.
- The agent stops only if it thinks that the owner must approve the change before the code.
- If the behavior that readers see changes, change the [Feature](../product/features/) before the code.
- Write each fact in one place: see the [document rules](documents.md#write-each-fact-in-one-place).
- The next ID is `S0010`.

## 2. Develop

The type is `feat`, `fix`, `refactor`, `test`, `docs`, or `chore`, as in the Spec.

| Change | Branch | Example |
|---|---|---|
| With a Spec | `type/id-slug` | `feat/S0006-tracking-documents` |
| Without a Spec | `main`, or `type/slug` for a trial | `docs/short-playbook` |

## 3. Verify

Meet the [Done list](../../AGENTS.md#done).
Add `FINDINGS.md` in the root with the first problem that you cannot correct.

## 4. Deliver

- **Spec:** move it to the [archive](../programming/specs/archive/README.md). The Feature stays current.
- **Goal:** when its measure is met, delete it from the [Roadmap](../../ROADMAP.md) and write its result in the [changelog](../../CHANGELOG.md), in the same commit.
- **Discarded goal:** delete it, and give the reason in the commit. The owner approves each change to the goals.
- **New function:** add it to the [Brief](../product/product.brief.md).
- **Commit:** use Conventional Commits, `type: result`. Give the reason and the evidence. The owner approves each commit.
- **Release:** write the changes under `## Unreleased` in the changelog. After the owner approves, run the `release` script with the new version.
  - One approval covers the full script: version, check, commit, push, tag, and publication.
  - To test without a change, add `--dry-run`.
  - If the script stops after the commit, run it again with the same version. It continues.
- **Tag:** do not move it. Projects use it as a fixed template source.

## History

The [Requests](requests/archive/) and [daily logs](logs/) are history up to version 0.10. Do not add new Requests or logs.
