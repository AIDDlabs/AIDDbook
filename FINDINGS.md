# AIDDbook — Findings

> See what is wrong, or can be better, in AIDDbook. Remove each finding after its correction passes verification.

## Risk

> [!WARNING]
> It works now, but it can fail.

### An agent can propose an incomplete update of earlier AIDD documents

- **Found by:** three tests of the adoption prompt in Astro-beat, a project that used AIDDbook Light. The last test used version 1.2.2.
- **Effect:** the plan omitted `SESSION.txt`, the roadmap, and the four steps of the Playbook. The agent corrected them after one message from the owner.
- **Cause:** not confirmed. The [README template](examples/templates/README.md) names these documents. Examine the plan before you approve it.

### An agent in the cloud cannot complete a release

- **Found by:** releases 1.4.0, 1.5.0, and 1.5.1.
- **Effect:** GitHub rejects the tag. `main` and the site are public without it, and the owner must push it by hand.

### No project completed the update from version 1.3

- **Found by:** quality review of version 1.5.0.
- **Effect:** an agent prepared the plan for Astro-beat, and found seven gaps in the adoption comments. Version 1.5.1 corrects them, but the plan is not done.
- **Cause:** the comments have approximately 40 lines, and the rule of 100 instructions does not count comments.

## Debt

> [!NOTE]
> It works, but each change costs more.

- The browser checks of the Scenarios are not in the repository, so an agent must write them again in each change. **Found by:** quality review of version 1.5.0.
