# AstroNight — Agent instructions

> AstroNight must let each family look through a telescope in one evening. You choose how, within these limits:

- Get approval from the coordinator before you send a message, spend money, or go out of the [scope](#features).
- Do not write the names or the telephone numbers of the families in this repository.
- This project uses the AIDD profile Lite. Get approval from the coordinator before you add a document of a higher profile.
- Write the documents in English, with the rules of ASD-STE100 (Simplified Technical English), and each fact in only one place.
- Keep each document under 100 instructions: lines with text, without headings, tags, table headers, comments, code, and diagrams. If this one has more, move its largest section to `docs/`, for example `docs/PROCESS.md`, and leave a summary and a link.

## Product

### Users

- **Family:** wants to see the planets, because a telescope is expensive, and the town has no observatory.
- **Volunteer:** wants to know their place and their time, because last year two telescopes had no person.

### Features

- **Turns:** a family can look through a telescope in less than 20 minutes after it arrives.
- **Out of scope:** food and drinks, because they need a permit.

### Domain

- **Turn:** the two minutes that one family has at one telescope.
- **Rain date:** the second date of the event. Use it only if the coordinator cancels the first one.

## Process

### Lifecycle

- **Agree** on the change before the work.
- **Develop** the change. You choose how.
- **Verify** each point of [Verification](#verification).
- **Deliver** after the approval of the coordinator, and give the reason and the evidence.

### Verification

- **Result:** the change does what we agreed, and the evidence shows it.
- **Documents:** they agree with the result.
- **Quality:** read the change as a reviewer who did not write it. Find errors, risks, and debt, such as duplicated content, unnecessary complexity, or a name that is not in [Domain](#domain).
- **Findings:** correct what you find. If you cannot correct it now, add a task to NEXT of STATUS.
- **Report:** what changed, the evidence, what you did not check, and what the coordinator must decide.

### Tracking

- **Goal:** the note of NEXT in STATUS tells it. Only the coordinator approves a change to it.
- **[STATUS](STATUS.md):** who does what now. Read it when you start. Update it when you finish a step, when you cannot continue, and when a person must decide.
- **Items of STATUS:** one line each, `` `@name`: task ``, and a maximum of 10 in each section. Change only yours. To delegate a task, add it to NEXT.
