# {project-name} playbook

> This playbook tells how to act in each step of a change, from the agreement to the delivery.

<!-- Link only to foundation documents and the roadmap, because the other files can be absent. Name the other files by their path. -->
<!-- Do not write tools or versions here. The start command is in the README, the technology in the Blueprint, and the test command in AGENTS.md. -->

## Board

`BOARD.md` tells who does what now. People and agents share it. Create the file if it does not exist. Update it in each of these moments, and do not wait for the end:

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
- Too many items? Move a goal to the [roadmap](../../ROADMAP.md), a problem to `FINDINGS.md`, and an agreement to a Spec.

## 1. Agree

Does the change fit in the conversation? If it does, continue without a Spec.
If it does not, write a Spec in `docs/programming/specs/` for one of these reasons:

- **Validate:** {approver} must approve the written change before the code.
- **Delegate:** a different person, agent, or session does the work.
- **Control:** the work has many parts, and people must see what is not complete.

The agent proposes the answer in one sentence and continues. The user can correct it.
The agent stops only if it thinks that {approver} must approve the change before the code.

If the behavior changes, change its file in `docs/product/features/` before the code. If a Scenario contradicts the change, tell {owner}.

<!-- Feature files are recommended. Without one, write the behavior in EARS in the Spec, and keep that Spec current. -->

### Write each fact in one place

If someone breaks a rule in six months, is that a fault? If it is not, the rule is temporary: write it in the Spec, in EARS.
If it is, the rule must last. Write it one time, in its place:

| Fact | Place | Recommended syntax |
|---|---|---|
| For whom, and why | Description of the Feature in `docs/product/features/` | User story |
| Business rule | `Rule` in the Feature | RuleSpeak |
| One case | Scenario in the Feature | Given, When, Then |
| Limit of the system | [Blueprint](../programming/programming.blueprint.md) | EARS |
| Selection between alternatives | [Blueprint](../programming/programming.blueprint.md) | Context, decision, consequence |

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

Close the Spec: archive or delete it. The Feature stays current.
Use Conventional Commits: `type(scope): result (id)`. The ID is a Spec or a Scenario, if there is one. The commit or the pull request gives the reason and the evidence. Do not copy them to a different document.
Get approval from {reviewer} before integration.
To release, follow {release-procedure}. Deploy with {deployment-procedure}, then check {release-target}.
