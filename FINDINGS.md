# AIDDbook — Findings

> See what is wrong, or can be better, in AIDDbook. Remove each finding after its correction passes verification.

## Risk

> [!WARNING]
> It works now, but it can fail.

### An agent can propose an incomplete update of earlier AIDD documents

- **Found by:** three tests of the adoption prompt in Astro-beat, a project that used AIDDbook Light. The last test used version 1.2.2.
- **Effect:** the plan omitted `SESSION.txt`, the roadmap, and the four steps of the Playbook. The agent corrected them after one message from the owner.
- **Cause:** not confirmed. The [README template](examples/templates/README.md) names these documents. Examine the plan before you approve it.
