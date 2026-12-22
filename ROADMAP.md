# AIDDbook — Roadmap

> See which goals the team plans to meet for AIDDbook.

> [!NOTE]
> Horizons show confidence, not dates. In each horizon, goal 1 has the highest priority.

## Now

### 1. Let agents adopt AIDD without help

![Status: in progress](https://img.shields.io/badge/status-in_progress-blue) ![Confidence: high](https://img.shields.io/badge/confidence-high-brightgreen)

**Goal**
We are working to let an agent document a project from the
adoption prompt in the [README](README.md#adopt-aidd).

**Capabilities**
- Give the prompt to an agent in one new project.
- Give the prompt to an agent in one existing project.
- Record each gap in the templates as a problem in the [session notes](docs/process/session.notes.txt).

**Success measure**
In both projects, the agent fills README, AGENTS, Brief, Blueprint,
and Playbook. The owner approves them with no change to the templates.

## Next

### 1. Use one source for the site and the working model

![Status: discovery](https://img.shields.io/badge/status-discovery-lightgrey) ![Confidence: medium](https://img.shields.io/badge/confidence-medium-yellow)

**Goal**
We are checking how to stop the site from repeating parts of the
[working model](docs/aiddbot/foundation.md) by hand.

**Capabilities to evaluate**
- Generate site content from the working model.
- Find differences between the site and the working model in `bun run check`.

## Later

### 1. Show GitHub alerts and badges in the site previews

![Status: idea](https://img.shields.io/badge/status-idea-lightgrey) ![Confidence: low](https://img.shields.io/badge/confidence-low-orange)

Explore how the document previews can show alerts and badges
as GitHub shows them. Now the previews show plain Markdown.

> [!IMPORTANT]
> The owner approves each change to this Roadmap.
