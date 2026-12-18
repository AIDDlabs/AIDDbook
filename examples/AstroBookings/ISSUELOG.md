# AstroBookings — Issue log

> Track each problem in AstroBookings from the first report to the final check.

| ID | Type | Status | Finding | References | Result |
|---|---|---|---|---|---|
| I0001 | implementation | resolved | An incorrect password opened a session. | R0042, SC0001, [test log](docs/process/logs/2026-12-17.log) | The API rejected the incorrect password. A valid password opened a session. |
| I0002 | functional | open | Passengers can start a booking for a full launch. The card uses rocket capacity instead of available seats. | [S0010R1](docs/programming/specs/S0010.show-sold-out.spec.md) | |
