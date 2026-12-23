# AIDDbook — Findings

> See what is wrong, or can be better, in AIDDbook. Remove each finding after its correction passes verification.

## Risk

> [!WARNING]
> It works now, but it can fail.

### An agent can keep the documents of an earlier AIDD version

- **Found by:** test of the adoption prompt in Astro-beat, a project that used AIDDbook Light
- **Effect:** the project keeps its earlier format. The session notes did not move to `SESSION.txt`, and `AGENTS.md` has no objective.
- **Cause:** not confirmed. The [README template](examples/templates/README.md) did not tell how to update a project that uses an earlier version. It does now: repeat the test to verify the correction.
