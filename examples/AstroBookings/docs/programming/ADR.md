# AstroBookings — Architecture decisions

> Each record explains a technical decision for AstroBookings.

Read the [Blueprint](programming.blueprint.md) for the technology context.

## ADR 001 · Use Hono on Bun

**Decision** Use Hono middleware to handle errors in both
booking and refund requests.

**Consequence** Both routes share one error handler.
We must maintain one extra dependency.

## ADR 002 · Build a static site with Astro

**Decision** Use Vite+ to run the Astro build so we can
deploy the web client separately from the API.

**Consequence** The browser must get the current seat count
from the API.

## ADR 003 · Simulate payments and refunds

**Decision** Use a mock gateway so trainees can book seats
without spending money.

**Consequence** Tests cannot verify how a real payment
provider handles refunds.
