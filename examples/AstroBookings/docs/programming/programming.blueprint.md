# AstroBookings — Blueprint

> This blueprint describes how the components of AstroBookings work together.

## Architecture

Check the [architecture diagram](architecture.diagram.md) and [decisions](ADR.md) before you change the API.

### Web client
Use Astro to build a static site.
Use Vite+ to run the Astro scripts in package.json.
- Run `vp run dev` to start `astro dev`.
- Run `vp run build` to run `astro build`.

Use the HTTP API to read launch data and submit bookings.

### Booking API
Use Hono to define HTTP routes. Run the API on Bun.
Use JSON for requests and responses.
Keep booking rules in the API so that all clients use the same rules.

### Payment simulator
Use a mock gateway for payments and refunds.
Store the gateway reference with each payment.

## Data integrity

### Seat allocation
Store launches and bookings in PostgreSQL.
Lock the launch row before checking seat availability.
Check capacity and save the booking in the same transaction.

> [!IMPORTANT]
> Two passengers can see the last seat at the same time.
> Only one booking can succeed.

### Refunds
Use the payment ID as the refund key. If the API repeats a
request, the simulator must return the original refund result.

## Requirements

Check the Specs for [sign-in](specs/S0001.sign-in.spec.md) and [full launches](specs/S0010.show-sold-out.spec.md).

## Verification

- Submit two requests for the last seat at the same time.
  Check that the API accepts only one booking.
- Repeat a refund request. Check that the simulator records
  only one refund for the payment.
