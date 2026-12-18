# Issue log

> Track problems in AIDDbook and the results of each check.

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
| I0005 | implementation | resolved | The Request and Spec templates put the subtitle inside the YAML header. | R0025, SC0004 | Moved both subtitles below the title. Bun parsed all three template headers. |
| I0006 | implementation | resolved | R0025 gave IDs without links. S0001 still had status done. | R0025, S0001 | Linked the Request to the requirements and scenario. Set the Spec to active. |
| I0007 | functional | resolved | The Changes page used a different SC0001 from AstroBookings. | R0027, SC0016 | The page now uses the project files and shows the separate R2 check. |
| I0008 | implementation | resolved | The visual checks were still open at release 0.9.4. | R0026, R0027, [daily log](docs/process/logs/2026-12-18.log) | Chromium checks passed at 390 and 1440 pixels after release. |
