# Issue log

> Track problems in AIDDbook and the results of each check.

Record functional and implementation findings here. Use the next available ID
in the form `I0001`. Set the type to `functional` or `implementation`.
Set the status to `open` or `resolved`.

Add one row to the index and one section for each finding.
In each section, write the Finding, Expected, Cause, and Result.
Write the Cause when you know it. Reference the applicable file, check,
Spec, Scenario, or Request. A finding can exist without a Request.
Add the result when you resolve a finding. Keep the entry.

## Index

| ID | Status | Type | Finding |
|---|---|---|---|
| I0001 | resolved | implementation | [Table cells do not match](#i0001-table-cells-do-not-match) |
| I0002 | resolved | functional | [The example removes resolved findings](#i0002-the-example-removes-resolved-findings) |
| I0003 | resolved | implementation | [Visual checks stay open at 0.9.0](#i0003-visual-checks-stay-open-at-090) |
| I0004 | resolved | implementation | [Line breaks stop the build](#i0004-line-breaks-stop-the-build) |
| I0005 | resolved | implementation | [Subtitles are in the YAML header](#i0005-subtitles-are-in-the-yaml-header) |
| I0006 | resolved | implementation | [R0025 IDs have no links](#i0006-r0025-ids-have-no-links) |
| I0007 | resolved | functional | [Changes uses a different SC0001](#i0007-changes-uses-a-different-sc0001) |
| I0008 | resolved | implementation | [Visual checks stay open at 0.9.4](#i0008-visual-checks-stay-open-at-094) |

## I0001 Table cells do not match

- Type: implementation
- Status: resolved
- References: ISSUELOG.md

### Finding

The issue log table had six headings and seven separator cells.

### Expected

Each row has the same number of cells as the headings.

### Result

All rows now have six cells.

## I0002 The example removes resolved findings

- Type: functional
- Status: resolved
- References: SC0013, [example Playbook](examples/AstroBookings/docs/process/process.playbook.md#issue-log), [example log](examples/AstroBookings/ISSUELOG.md)

### Finding

The AstroBookings Playbook told readers to remove resolved findings.
Its issue log did not give the type of I0002.

### Expected

The example keeps resolved findings. Each finding has a type.

### Result

The example keeps both findings. SC0013 passed.

## I0003 Visual checks stay open at 0.9.0

- Type: implementation
- Status: resolved
- References: R0023, [S0001](docs/programming/specs/S0001.public-guide.spec.md#verification), [release log](docs/process/logs/2026-12-18.log)

### Finding

The desktop and mobile checks were still open at release 0.9.0.

### Expected

The desktop and mobile checks pass before or right after the release.

### Result

Local Chromium checks passed at both widths after the release.

## I0004 Line breaks stop the build

- Type: implementation
- Status: resolved
- References: [build log](docs/process/logs/2026-12-17.log) at 19:39

### Finding

The build stopped at the branch example.

### Expected

The build completes and shows both branch names.

### Cause

The branch example had incorrect line breaks.

### Result

The team corrected the line breaks and checked both branch names.
`bun run verify` passed.

## I0005 Subtitles are in the YAML header

- Type: implementation
- Status: resolved
- References: R0025, SC0004

### Finding

The Request and Spec templates put the subtitle inside the YAML header.

### Expected

The subtitle is below the title, outside the YAML header.

### Result

The team moved both subtitles below the title. Bun parsed all three template headers.

## I0006 R0025 IDs have no links

- Type: implementation
- Status: resolved
- References: R0025, S0001

### Finding

R0025 gave IDs without links. S0001 still had the status `done`.

### Expected

The Request links to its requirements and scenario. S0001 has the status `active` while it applies.

### Result

The team linked the Request to the requirements and scenario. S0001 now has the status `active`.

## I0007 Changes uses a different SC0001

- Type: functional
- Status: resolved
- References: R0027, SC0016

### Finding

The Changes page used a different SC0001 from the one in AstroBookings.

### Expected

The Changes page uses the scenarios from the project files.

### Result

The page now uses the project files and shows the separate R2 check.

## I0008 Visual checks stay open at 0.9.4

- Type: implementation
- Status: resolved
- References: R0026, R0027, [daily log](docs/process/logs/2026-12-18.log)

### Finding

The visual checks were still open at release 0.9.4.

### Expected

The visual checks pass before or right after the release.

### Result

Chromium checks passed at 390 and 1440 pixels after the release.
