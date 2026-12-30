# AIDDbook — Findings

> See what is wrong, or can be better, in AIDDbook. Remove each finding after its correction passes verification, or after a decision not to correct it.

## Risk

> [!WARNING]
> It works now, but it can fail.

### An agent can propose an incomplete update of earlier AIDD documents

- **Found by:** three tests of the adoption prompt in Astro-beat, a project that used AIDDbook Light. The last test used version 1.2.2.
- **Effect:** the plan omitted `SESSION.txt`, the roadmap, and the four steps of the Playbook. The agent corrected them after one message from the owner.
- **Cause:** not confirmed. The [README template](examples/templates/README.md) names these documents. Examine the plan before you approve it.

### An agent in the cloud cannot complete a release

- **Found by:** releases 1.4.0, 1.5.0, 1.5.1, and 1.5.2.
- **Effect:** GitHub rejects the tag. `main` and the site are public without it, and the owner must push it by hand.

## Debt

> [!NOTE]
> It works, but each change costs more.

- The browser checks of the Scenarios are not in the repository, so an agent must write them again in each change. **Found by:** quality review of version 1.5.0.
