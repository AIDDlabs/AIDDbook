# Issue log

Record functional and implementation findings here. Use the next available ID
in the form `I0001`. Set the type to `functional` or `implementation`.
Set the status to `open` or `resolved`.

Reference the applicable file, check, Spec, Scenario, or Request.
A finding can exist without a Request. Add the result when you resolve a
finding. Keep the entry.

| ID | Type | Status | Finding | References | Result |
|---|---|---|---|---|---|
| I0001 | implementation | resolved | The table had six headings and seven separator cells. | ISSUELOG.md | All rows now have six cells. |
| I0002 | functional | resolved | AstroBookings tells readers to remove resolved findings. Its issue log omits the type of I0002. | SC0013, [example Playbook](examples/AstroBookings/docs/process/process.playbook.md#issue-log), [example log](examples/AstroBookings/ISSUELOG.md) | The example keeps both findings. SC0013 passed. |
| I0003 | implementation | resolved | Desktop and mobile checks remained open at release 0.9.0. | R0023, [S0001](docs/programming/specs/S0001.public-guide.spec.md#verification), [release log](docs/process/logs/2026-12-18.log) | Local Chromium checks passed at both widths after release. |
| I0004 | implementation | resolved | Line breaks in the branch example stopped the build. | [Build log](docs/process/logs/2026-12-17.log) at 19:39 | The team corrected the line breaks and checked both branch names. `bun run verify` passed. |
