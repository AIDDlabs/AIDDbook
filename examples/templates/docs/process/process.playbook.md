# {project-name} playbook

> This playbook tells how to act in each step of a change, from the agreement to the delivery.

<!-- This template links only to files that each project has. When a different file exists in the project, change its path to a link. -->
<!-- Write each command that a person must repeat in the same way, for example to release. Do not repeat the start command of the README, or the technology and the test command of AGENTS.md. -->

## Board

`BOARD.md` tells who does what now. People and agents share it. Create it if it does not exist. Update it in each of these moments:

- **You start:** read the latest version. Compare it with Git, and correct your items.
- **You finish a step:** write the result in LAST and the subsequent step in NEXT.
- **You cannot continue:** move the task to BLOCK, and write the cause.
- **A person must decide:** write it in QUESTION, and mention that person. The agent that receives the answer removes the question.
- **A different person or agent must do a task:** add it to NEXT, and mention who must do it.
- **You commit:** include the board in the last commit of the change, with the state after it. A commit that only moves content does not need it.
- Write each item in one line: `` `@name`: task ``. You can add an item for a different person or agent, but then only they change it.
- Write a maximum of 10 items in each section. LAST has only the last result of each person or agent. You can add a GitHub note to a section.
- Too many items? Move a goal to the [roadmap](../../ROADMAP.md), a problem to `FINDINGS.md`, and an agreement to a Spec.

## 1. Agree

- Does the change fit in the conversation? Continue without a Spec.
- If it does not fit, write a Spec in `docs/programming/specs/` for one of these reasons:
  - **Validate:** {approver} must approve the written change before the code.
  - **Delegate:** a different person, agent, or session does the work.
  - **Control:** the work has many parts, and people must see what is not complete.
- The agent proposes the answer in one sentence and continues. The user can correct it.
- The agent stops only if it thinks that {approver} must approve the change before the code.
- If the behavior changes, change its file in `docs/product/features/` before the code. If a Scenario contradicts the change, tell {owner}.
- Write each fact in one place: see the [document rules](documents.md#write-each-fact-in-one-place).

<!-- Feature files are recommended. Without one, write the behavior in EARS in the Spec, and keep that Spec current. -->

## 2. Develop

Start from `{base-branch}`. The type is `feat`, `fix`, `refactor`, `test`, `docs`, or `chore`, as in the Spec.

| Change | Branch | Example |
|---|---|---|
| With a Spec | `type/id-slug` | `feat/S0012-seat-selection` |
| Without a Spec | `type/slug` | `fix/date-format` |

## 3. Verify

Meet the [Done list](../../AGENTS.md#done). Check each Scenario that changed.
Write in `FINDINGS.md` only what you could not correct. Create the file if it does not exist.

## 4. Deliver

- **Spec:** archive or delete it. The Feature stays current.
- **Goal:** when its measure is met, delete it from the [Roadmap](../../ROADMAP.md) and write its result in `CHANGELOG.md`, in the same commit.
- **Discarded goal:** delete it, and give the reason in the commit. {owner} approves each change to the goals.
- **New function:** add it to [Product](../../AGENTS.md#product).
- **Commit:** use Conventional Commits, `type(scope): result (id)`. The ID is a Spec or a Scenario, if there is one.
- **Evidence:** the commit or the pull request gives the reason and the evidence. Do not copy them to a different document.
- **Integration:** get approval from {reviewer} first.
- **Release:** follow {release-procedure}. Deploy with {deployment-procedure}, then check {release-target}.
