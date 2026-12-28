# AIDDbook — Glossary

> Use these definitions for the terms in AIDDbook.

Read the [Brief](product.brief.md) for the product context.

## Behavior

### Feature
A function of the product. Its `.feature` file specifies the behavior. Use this word also for a planned feature, and not "capability".

- The [roadmap](../../ROADMAP.md) names the features that we want.
- The `.feature` file specifies how a feature must behave. Agree on it before the code.
- The [Brief](product.brief.md) lists the features that exist today.

### Scenario
One case in a `.feature` file, with its own ID. Use this term only for a case, and not for the file.

Example: "`SC0020` is a Scenario of the Feature `F0004`."

## Documents

### Foundation document
A document with the context that stays. The Brief and the Blueprint appear when their sections in `AGENTS.md` have more than 10 lines.

### Tracking document
A required document that starts when it is necessary, and changes frequently.

Example: "`FINDINGS.md` starts with the first problem that stays open."

### Change document
A document that a change needs: a Feature or a Spec.

### Optional document
All other documents. They have no template, and the user decides their name, place, and format.
