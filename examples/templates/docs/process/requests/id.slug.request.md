---
# Match the file name, for example R0001.sign-in.request.md.
id: "{id}"
slug: "{slug}"
type: "{type}" # feat | fix | refactor | test | docs | chore
# Count affected Specs. Use low for zero, medium for one, and high for two or more.
impact: "{impact}"
status: draft # draft | active | done | failed
related: [] # List affected Spec IDs, for example [S0001]. Omit if unused.
---

# {title}

> We need to {requested-change} so that {expected-outcome}.

## Problem

{current-behavior-and-effect}

## Change intent

{reason-for-change}

## Expected outcome

- {observable-outcome}

## Result

<!-- Complete this section after verification. -->

{verification-evidence-and-result}
