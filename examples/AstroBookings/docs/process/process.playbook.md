# AstroBookings — Playbook

> This playbook tells how to act in each step of a change, from the agreement to the delivery.

## Board

[BOARD.md](../../BOARD.md) tells who does what now. People and agents share it. Update it in each of these moments, and do not wait for the end:

| When | What to do |
|---|---|
| You start | Read the latest version. Compare it with Git, and correct your items if they are not current. |
| You finish a step | Write the result in LAST and the subsequent step in NEXT. |
| You cannot continue | Move the task to BLOCK, and write the cause. |
| A person must decide | Write it in QUESTION, and mention that person. Remove it when you have the answer. |
| A different person or agent must do a task | Add the task to NEXT, and mention who must do it. |
| You commit | Include it in the commit, with the state after the commit. |

- Write each item in one line: `@name: task`. Put the tasks in NEXT in order of priority.
- Change only your items. Keep the items of other people and agents.
- Write a maximum of 5 items in each section, and 3 in LAST. LAST has only the last result of each person or agent.
- Too many items? Move a goal to [ROADMAP.md](../../ROADMAP.md), a problem to [FINDINGS.md](../../FINDINGS.md), and an agreement to a Spec.

## 1. Agree

Does the change fit in the conversation? If it does, continue without a Spec.
If it does not, write a [Spec](../programming/specs/S0010.show-sold-out.spec.md) for one of these reasons:

- **Validate:** the analyst must approve the written change before the code.
- **Delegate:** a different person, agent, or session does the work.
- **Control:** the work has many parts, and people must see what is not complete.

The agent proposes the answer in one sentence and continues. The user can correct it.
The agent stops only if it thinks that the analyst must approve the change before the code.

If the behavior changes, change the [Feature](../product/features/) before the code. If a Scenario contradicts the change, tell the team lead.

### Write each fact in one place

If someone breaks a rule in six months, is that a fault? If it is not, the rule is temporary: write it in the Spec, in EARS.
If it is, the rule must last. Write it one time, in its place:

| Fact | Place | Recommended syntax |
|---|---|---|
| For whom, and why | Description of the [Feature](../product/features/) | User story |
| Business rule | `Rule` in the Feature | RuleSpeak |
| One case | Scenario in the Feature | Given, When, Then |
| Limit of the system | [Blueprint](../programming/programming.blueprint.md) | EARS |
| Selection between alternatives | [Blueprint](../programming/programming.blueprint.md) | Context, decision, consequence |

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

Close the Spec: archive or delete it. The Feature stays current.
Use Conventional Commits: `type(scope): result (id)`, for example `fix(auth): reject incorrect passwords (SC0001)`.
Open a pull request against `main`, with the reason and the evidence. Merge after the approval of the team lead and successful checks.
To release, set the version in the [changelog](../../CHANGELOG.md) and tag `main`. Then check sign-in and one booking in production.
