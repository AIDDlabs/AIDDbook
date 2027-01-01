# AstroClub — Agent instructions

> AstroClub must let each student complete one experiment in each session. You choose how, within these limits:

- Get approval from the head teacher before you send a message, spend money, or go out of the [scope](#features).
- Do not write the names or the photos of the students in this repository.
- This project uses the AIDD profile Standard. Get approval from the head teacher before you add a document of a higher profile.
- Write the documents in English, with the rules of ASD-STE100 (Simplified Technical English), and each fact in only one place.
- Keep each document under 100 instructions: lines with text, without headings, tags, table headers, comments, code, and diagrams. If this one has more, move its largest section to `docs/`, for example `docs/PROCESS.md`, and leave a summary and a link.

## Product

### Users

- **Student:** wants to do experiments, because the lessons at school have only theory.
- **Teacher:** wants a session that is ready to use, because there is no time to prepare one each week.

### Features

- **Weekly session:** a student can complete one experiment in one hour.
- **Cards:** a teacher can prepare a session in 15 minutes, with one card.
- **Out of scope:** exams, because the club is a free activity.
- **Planned:** see the [ROADMAP](ROADMAP.md).

### Domain

- **Session:** one hour on a Thursday, with one experiment.
- **Card:** one page with the materials, the steps, and the result of an experiment.

## Process

### Lifecycle

- **Agree** on the change before the work.
  - Write a [Spec](specs/S0001.open-night.spec.md) only if the change does not fit in the conversation, or if the head teacher must approve it before the work.
  - Do not start the work of a Spec in `draft`. Only a person changes its status to `approved`.
- **Develop** the change. You choose how.
- **Verify** each point of [Verification](#verification).
- **Deliver** after the approval of the head teacher, and give the reason and the evidence.
  - Archive the Spec.

### Verification

- **Result:** the change does what we agreed, and the evidence shows it.
- **Documents:** they agree with the result.
- **Quality:** read the change as a reviewer who did not write it. Find errors, risks, and debt, such as duplicated content, unnecessary complexity, or a name that is not in [Domain](#domain).
- **Findings:** correct what you find. If you cannot correct it now, add a task to NEXT of STATUS.
- **Report:** what changed, the evidence, what you did not check, and what the head teacher must decide.

### Tracking

- **[ROADMAP](ROADMAP.md):** what we want. Only the head teacher approves a change to the goals. If Now becomes empty, do not invent a goal: propose the next one in QUESTION of STATUS.
- **Goals that are met:** delete each one from ROADMAP, and write its result in LAST of STATUS and in the commit.
- **[STATUS](STATUS.md):** who does what now. Read it when you start. Update it when you finish a step, when you cannot continue, and when a person must decide.
- **Items of STATUS:** one line each, `` `@name`: task ``, and a maximum of 10 in each section. Change only yours. To delegate a task, add it to NEXT.
