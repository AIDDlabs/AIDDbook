# AIDDbook — Findings

> See what is wrong, or can be better, in AIDDbook. Remove each finding after its correction passes verification.

## Risk

> [!WARNING]
> It works now, but it can fail.

### An agent can keep the documents of an earlier AIDD version

- **Found by:** test of the adoption prompt in Astro-beat, a project that used AIDDbook Light
- **Effect:** the project keeps its earlier format. The session notes did not move to `SESSION.txt`, and `AGENTS.md` has no objective.
- **Cause:** not confirmed. In the second test, with version 1.2.1, the agent showed a plan first, but accepted a document because it existed. It also omitted the session.
  The [README template](examples/templates/README.md) now corrects these two points: repeat the test to verify it.
