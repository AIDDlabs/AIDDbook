# AstroBookings — Agent instructions

> AstroBookings must let passengers book a seat without help from an operator. You choose how, within these limits:

- Get approval from the team lead before you merge, release, change the database schema, or go out of the [scope](#features).
- Use only the payment simulator, and never real payment data.
- This project uses the AIDD profile Full.
- Write the documents in English, with the rules of ASD-STE100 (Simplified Technical English), and each fact in only one place.
- Keep each document under 100 instructions: lines with text, without headings, tags, table headers, comments, code, and diagrams. If this one has more, move its largest section to `docs/`, for example `docs/PROCESS.md`, and leave a summary and a link.

## Product

### Users

- **Passenger:** wants to book a seat and know the status of the launch, because today a payment can come before anyone knows if the launch goes ahead.
- **Operator:** wants to fill each launch, because a launch with too few passengers cannot proceed.

### Features

- **[Sign in](docs/product/features/F0001.sign-in.feature):** a passenger can see their own bookings, and no others.
- **[Launch cards](docs/product/features/F0002.launch-card.feature):** a passenger can compare launches, and see which ones have seats.
- **Booking:** a passenger can book a seat while there are available seats.
- **[Refund](docs/product/features/F0003.refund.feature):** a passenger can get the full fare back if the launch does not go ahead.
- **Rockets:** an operator can register a rocket and set its seat capacity.
- **Launches:** an operator can schedule, suspend, or cancel a launch, and set its fare and its minimum occupancy.
- **Out of scope:** real payments, because this is a training example, and the control of rockets during flight.
- **Planned:** see the [ROADMAP](ROADMAP.md).

### Domain

- **Rocket:** the vehicle of a launch. Its seat capacity is the maximum number of passengers.
- **Launch:** one flight of a rocket, with a fare and a minimum occupancy.
- **Available seats:** the seat capacity minus the booked seats. Do not use the capacity to know if a launch is full.
- **Suspended or canceled:** a launch is suspended if it has too few passengers, and canceled if there is a technical problem. The two cause a refund.

## Programming

### Stack

- **Web client:** Astro, run with Vite+, because static pages load fast and need no server.
- **API:** Hono on Bun, because the HTTP routes are small and use JSON.
- **Database:** PostgreSQL, because transactions protect the seat count.
- **Payments:** a simulator, because it tests payments and refunds without real money.
- **Commands:** `vp run dev` starts the web client. `bun test` and `vp run build` verify the project.

### Architecture

- **Web client:** shows the launches and sends the bookings. It uses only the booking API.
- **Booking API:** contains all the booking rules, because all clients must use the same ones. It uses the database and the payment simulator.
- **Database:** keeps the bookings. The API locks the launch row, checks the seats, and saves the booking in one transaction, because two passengers can ask for the last seat.
- **Payment simulator:** records payments and refunds. It uses the payment ID as the refund key, because a client can repeat a request.

### Requirements

- `B1` IF two booking requests for the last seat of a launch arrive at the same time, THEN the API SHALL accept only one of them. **Check:** submit two requests at the same time.
- `B2` IF a client repeats a refund request for a payment, THEN the payment simulator SHALL record only one refund. **Check:** repeat a request, and read the records of the simulator.
- `B3` The API SHALL store only a hash of each password. **Check:** read the stored accounts.
- `B4` The API SHALL NOT write a password to a log or a response. **Check:** sign in with a known password, and search for it in the logs and the response.
- `B5` The web client SHALL show the launch status as text, and not only with a color. **Check:** read the card of a suspended launch.

## Process

### Lifecycle

- **Agree** on the change before the work.
  - If the behavior changes, change its [Feature](docs/product/features/) first.
  - Write a [Spec](specs/S0010.show-sold-out.spec.md) only if the change does not fit in the conversation, or if the analyst must approve it before the work.
  - Do not start the work of a Spec in `draft`. Only the analyst changes its status to `approved`.
- **Develop** the change. You choose how.
  - Use a branch `type/slug` from `main`.
- **Verify** each point of [Verification](#verification).
- **Deliver** after the approval of the team lead, and give the reason and the evidence.
  - Use Conventional Commits, for example `fix(auth): reject incorrect passwords (SC0001)`.
  - Archive the Spec.
  - Keep the Feature current.
  - To release, set the version in CHANGELOG and tag `main`. Then check sign-in and one booking in production.

### Verification

- **Code:** `bun test` and `vp run build` pass, and a browser check of the changed functions passes.
- **Result:** the change does what we agreed, and the evidence shows it.
- **Behavior:** each Scenario that changed is checked, and the evidence names its ID.
- **Documents:** they agree with the result.
- **Manual:** the [MANUAL](MANUAL.md) agrees with the result.
- **Quality:** read the change as a reviewer who did not write it. Find errors, risks, and debt, such as duplicated content, unnecessary complexity, or a name that is not in [Domain](#domain).
- **Findings:** correct what you find. If you cannot correct it now, write it in [FINDINGS](FINDINGS.md), as broken, risk, or debt.
- **Report:** what changed, the evidence, what you did not check, and what the team lead must decide.

### Tracking

- **[ROADMAP](ROADMAP.md):** what we want. Only the team lead approves a change to the goals. If Now becomes empty, do not invent a goal: propose the next one in QUESTION of STATUS.
- **[STATUS](STATUS.md):** who does what now. Read it when you start. Update it when you finish a step, when you cannot continue, and when a person must decide.
- **Items of STATUS:** one line each, `` `@name`: task ``, and a maximum of 10 in each section. Change only yours. To delegate a task, add it to NEXT.
- **[FINDINGS](FINDINGS.md):** what is broken, a risk, or debt, and waits for its correction. Read it when you start. Before each release, review the full project, and select what to correct. Delete a finding after its correction passes verification. If the team lead decides not to correct it, delete it, and give the reason in the commit.
- **[CHANGELOG](CHANGELOG.md):** what changed for the users. When a goal is met, move it here from ROADMAP, in the same commit.
