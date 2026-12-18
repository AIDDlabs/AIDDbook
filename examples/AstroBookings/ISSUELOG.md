---
status: active
related: [S0010R1]
---

# AstroBookings

Issue log for findings that still need action.

## I0002 · Seat availability

2026-12-17 10:15 · Passengers can start a booking for a full launch.

### Source
A review of the launch card against
[S0010](docs/programming/specs/S0010.show-sold-out.spec.md)
showed that the card uses rocket capacity to display the button.

### Suggested fix
Use the available seat count from the launch API.
Show “Sold out” when the count is zero.
