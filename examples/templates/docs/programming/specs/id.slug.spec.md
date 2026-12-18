---
# Match the file name, for example S0001.sign-in.spec.md.
id: "{id}"
slug: "{slug}"
status: draft # draft | active | done | failed

# Spec-first requires type and impact. Both are optional in Spec-anchored.
type: "{type}" # feat | fix | refactor | test | docs | chore
impact: "{impact}" # low | medium | high

# Omit related if unused. Keep Request IDs in cycle order.
related: [] # Example: [R0001, R0042, F0001]
---

# {title}

## Problem

{problem-and-effect}

### Business rules

- {business-rule}

### Out of scope

- {excluded-behavior}

## Solution

### {component}

{solution-description}

## Verification

<!-- Keep existing requirement IDs. Give each new requirement a new ID. -->

- [ ] `R1` WHEN {trigger} THEN the system SHALL {observable-behavior}.
