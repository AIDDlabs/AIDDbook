# AstroBookings — Domain diagram

> This diagram shows how the parts of AstroBookings relate to each other and which rules keep the data valid.

Read the [Brief](product.brief.md) for the product context.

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
Available seats are the limit minus the seats that passengers booked.

### Refunds
If an operator suspends or cancels a launch, refund
each payment for that launch in full.

## Data integrity

### Seat allocation
Lock the launch row before checking seat availability.
Check capacity and save the booking in the same transaction.

> [!IMPORTANT]
> Two passengers can see the last seat at the same time.
> Only one booking can succeed.

### Refund keys
Use the payment ID as the refund key. If the API repeats a
request, the simulator must return the original refund result.
