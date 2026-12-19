# {project-name} issue log

> Track each open problem in {project-name} from the first report to the fix.

<!-- Keep one issue log at the project root. It lists only open findings. -->
<!-- Add one row to the index and one section for each finding. -->
<!-- Use the ID and a short title in the heading. Link the index row to it. -->
<!-- Use the local time when you find the problem, in the form YYYY-MM-DD HH:MM. -->
<!-- After the fix passes verification, record the fix and the checks in the daily log. -->
<!-- Then remove the row and the section. -->

Next ID: {next-issue-id}

## Index

| ID | Found | Type | Finding |
|---|---|---|---|
| {issue-id} | {timestamp} | {type} | [{short-title}](#{issue-id}-{short-title}) |

## {issue-id} {short-title}

<!-- Use functional or implementation for type. -->
<!-- List applicable Feature, scenario, Request, Spec, and requirement IDs in References. -->

- Found: {timestamp}
- Type: {type}
- References: {references}

### Finding

{observed-problem}

### Expected

{expected-behavior}

### Cause

<!-- Write the cause when you know it. -->
{cause}
