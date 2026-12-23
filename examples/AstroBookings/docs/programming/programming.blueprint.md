# AstroBookings — Blueprint

> This blueprint tells what AstroBookings is made with, what each part does, and what nobody can break.

## Tech stack

| Layer | Technology | Reason |
|---|---|---|
| Web client | Astro, run with Vite+ | Static pages load fast and need no server. |
| API | Hono on Bun | Small HTTP routes with JSON. |
| Database | PostgreSQL | Transactions protect the seat count. |
| Payments | Mock gateway | Tests payments and refunds without real money. |

## Architecture

Check the [architecture diagram](architecture.diagram.md) and [decisions](ADR.md) before you change the API.
Check the [domain diagram](../product/domain.diagram.md) before you change a business rule or data integrity.

### Web client
Show launches and send bookings.
Use the HTTP API to read launch data and submit bookings.

### Booking API
Use JSON for requests and responses.
Keep booking rules in the API so that all clients use the same rules.

### Payment simulator
Simulate payments and refunds.
Store the gateway reference with each payment.

## Requirements

[Features](../product/features/) specify the behavior. These limits apply to the whole system:

- `B1` IF two booking requests for the last seat of a launch arrive at the same time, THEN the API SHALL accept only one of them.
  **Check:** submit two requests for the last seat at the same time.
- `B2` IF a client repeats a refund request for a payment, THEN the payment simulator SHALL record only one refund.
  **Check:** repeat a refund request and read the records of the simulator.
- `B3` The API SHALL store only a hash of each password.
  **Check:** read the stored accounts.
- `B4` The API SHALL NOT write a password to a log or a response.
  **Check:** sign in with a known password and search for it in the logs and the response.
