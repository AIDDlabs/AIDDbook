# AstroBookings — Issue log

> Track each problem in AstroBookings from the first report to the final check.

## Index

| ID | Status | Type | Finding |
|---|---|---|---|
| I0001 | resolved | implementation | [An incorrect password opens a session](#i0001-an-incorrect-password-opens-a-session) |
| I0002 | open | functional | [Passengers can book a full launch](#i0002-passengers-can-book-a-full-launch) |

## I0001 An incorrect password opens a session

- Type: implementation
- Status: resolved
- References: [R0042](docs/process/requests/archive/R0042.reject-incorrect-password.request.md), SC0001, S0001R2, [test log](docs/process/logs/2026-12-17.log)

### Finding

Scenario SC0001 failed at 09:18. A passenger signed in with an incorrect password.
The API opened a session. A person who knows a passenger's email address can see private bookings.

### Expected

The API rejects an incorrect password and creates no session.
A valid password continues to open a session.

### Cause

The password check in `POST /sessions` did not reject an incorrect password.

### Result

The team fixed the password check in `POST /sessions`.
SC0001 passed. The API rejected the request and created no session.
The check for S0001R2 passed. A valid password opened a session.
The team released the fix in version 1.2.0.

## I0002 Passengers can book a full launch

- Type: functional
- Status: open
- References: [S0010](docs/programming/specs/S0010.show-sold-out.spec.md), S0010R1

### Finding

The launch card shows "Book a seat" when no seats remain.
Passengers start a booking that they cannot complete.

### Expected

When a launch has no available seats, the card shows "Sold out" instead of "Book a seat".

### Cause

The card uses the rocket capacity. The rocket capacity does not include the seats that passengers booked.

### Result

Open. S0010 defines the fix. Check S0010R1 after the change.
