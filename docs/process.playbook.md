# AIDDbook — Playbook

Follow the [AIDD working model](framework/foundation.md). Apply the [Spec-anchored SDLC](framework/SDLC-SDD.md) to changes that affect a living Spec. For work that needs no Spec change, use the Spec-less path.

Keep active Intents in `docs/intents/` and Specs in `docs/specs/`. Verify the result before you close an Intent. Record a user-facing change in [CHANGELOG.md](../CHANGELOG.md).

Run `bun run verify` and check the affected interactions in a browser. For publication, run `bun run release` when the owner authorizes publication. The command builds locally and pushes gh-pages. Check the Pages deployment and its public URL before you close the cycle.

Read [session notes](session.notes.txt) at the start of a session. Update them at the end.
