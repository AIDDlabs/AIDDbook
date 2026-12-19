# AstroBookings — Issue log

> Track each open problem in AstroBookings from the first report to the fix.

Next ID: I0003

## Index

| ID | Found | Type | Finding |
|---|---|---|---|
| I0002 | 2026-12-17 10:05 | functional | [Passengers can book a full launch](#i0002-passengers-can-book-a-full-launch) |

## I0002 Passengers can book a full launch

- Found: 2026-12-17 10:05
- Type: functional
- References: [S0010](docs/programming/specs/S0010.show-sold-out.spec.md), S0010R1

### Finding

The launch card shows "Book a seat" when no seats remain.
Passengers start a booking that they cannot complete.

### Expected

When a launch has no available seats, the card shows "Sold out" instead of "Book a seat".

### Cause

The card uses the rocket capacity. The rocket capacity does not include the seats that passengers booked.
