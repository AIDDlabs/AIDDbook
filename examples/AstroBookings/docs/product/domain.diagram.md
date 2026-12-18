# AstroBookings

Domain diagram for space travel bookings and refunds.

## Reservations

Each booking links one passenger to one seat on a launch.

```mermaid
erDiagram
  ROCKET ||--o{ LAUNCH : serves
  LAUNCH ||--o{ BOOKING : has
  PASSENGER ||--o{ BOOKING : makes
  BOOKING ||--o| PAYMENT : requires
  PAYMENT ||--o| REFUND : has
```

## Business rules

### Seat availability
The rocket sets the seat limit for each launch.
Bookings cannot exceed this limit.

### Refunds
If an operator suspends or cancels a launch, refund
each payment for that launch in full.
