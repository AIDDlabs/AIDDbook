# AIDDbook — Playbook

> This playbook tells how to act in each step of a change, from the agreement to the delivery.

AIDDbook is its own example. It follows its own [templates](../../examples/templates/).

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
If it does not, write a Spec in `docs/programming/specs/` for one of these reasons:

- **Validate:** the owner must approve the written change before the code.
- **Delegate:** a different person, agent, or session does the work.
- **Control:** the work has many parts, and people must see what is not complete.

The agent proposes the answer in one sentence and continues. The owner can correct it.
The agent stops only if it thinks that the owner must approve the change before the code. The next ID is `S0010`.

If the behavior that readers see changes, change the [Feature](../product/features/) before the code.

### Write each fact in one place

If someone breaks a rule in six months, is that a fault? If it is not, the rule is temporary: write it in the Spec, in EARS.
If it is, the rule must last. Write it one time, in its place:

| Fact | Place | Recommended syntax |
|---|---|---|
| For whom, and why | Description of the [Feature](../product/features/) | User story |
| Business rule | `Rule` in the Feature | RuleSpeak |
| One case | Scenario in the Feature | Given, When, Then |
| Limit of the system | [Blueprint](../programming/programming.blueprint.md) | EARS |
| Selection between alternatives | [ADR](../programming/ADR.md) | Context, decision, consequence |
| Visual rule | [Design system](https://github.com/AlbertoBasalo/albertobasalo/blob/master/DESIGN.md). If it applies only to this site, the Blueprint | One short sentence |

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

Close the Spec: move it to the [archive](../programming/specs/archive/README.md). The Feature stays current.
Use Conventional Commits: `type: result`. The commit gives the reason and the evidence. The owner approves each commit.

To release, write the changes under `## Unreleased` in the changelog. After the owner approves, run the `release` script with the new version.
One approval covers the full script: version, check, commit, push, tag, and publication. Projects use the tag as a fixed template source.

- To test without a change, add `--dry-run`.
- If the script stops after the commit, run it again with the same version. It continues.

## History

The [Requests](requests/archive/) and [daily logs](logs/) are history up to version 0.10. Do not add new Requests or logs.
