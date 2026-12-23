# AstroBookings — Blueprint

> This blueprint describes the technology and the main components of AstroBookings.

## Tech stack

| Layer | Technology | Version | Reason |
|---|---|---|---|
| Web client | Astro, run with Vite+ | Astro 6 | Static pages load fast and need no server. |
| API | Hono on Bun | Hono 4, Bun 1.4 | Small HTTP routes with JSON. |
| Database | PostgreSQL | 18 | Transactions protect the seat count. |
| Payments | Mock gateway | — | Tests payments and refunds without real money. |

## Architecture

Check the [architecture diagram](architecture.diagram.md) and [decisions](ADR.md) before you change the API.
Check the [domain diagram](../product/domain.diagram.md) before you change a business rule or data integrity.

### Web client
Show launches and send bookings.
Use the HTTP API to read launch data and submit bookings.
- Run `vp run dev` to start `astro dev`.
- Run `vp run build` to run `astro build`.

### Booking API
Use JSON for requests and responses.
Keep booking rules in the API so that all clients use the same rules.

### Payment simulator
Simulate payments and refunds.
Store the gateway reference with each payment.

## Requirements

[Features](../product/features/F0001.sign-in.feature) specify the behavior. These constraints apply to the whole system:

- `B1` IF two booking requests for the last seat of a launch arrive at the same time,
  THEN the API SHALL accept only one of them.
- `B2` IF a client repeats a refund request for a payment,
  THEN the payment simulator SHALL record only one refund.
- `B3` The API SHALL store only a hash of each password.
- `B4` The API SHALL NOT write a password to a log or a response.

## Verification

- [ ] `B1` Submit two requests for the last seat at the same time. Check that the API accepts only one booking.
- [ ] `B2` Repeat a refund request. Check that the simulator records only one refund for the payment.
- [x] `B3` Read the stored accounts. Check that they contain no password.
- [x] `B4` Sign in with a known password. Check that the logs and the response do not contain it.
