# AstroBookings — Architecture diagram

> This diagram shows how the components of AstroBookings exchange data.

Read the [Blueprint](programming.blueprint.md) for the technology context.

## System components

```mermaid
flowchart TD
  subgraph Build
    VP["Vite+"] -->|runs| Astro["Astro build"]
  end
  Astro -.->|generates| Files["HTML, CSS, JavaScript"]
  subgraph Runtime
    Files -->|load in| Client["Browser"]
    Client -->|HTTP and JSON| API["Hono API on Bun"]
    API -->|SQL| DB[(PostgreSQL)]
    API -->|Payments and refunds| Mock["Mock gateway"]
  end
```

## Booking flow

### Seat reservation
The browser sends the launch ID to the API.
The API checks capacity and saves the booking in PostgreSQL.

### Payment
The API sends the fare to the mock gateway.
It saves the payment reference and returns the result
to the browser.
