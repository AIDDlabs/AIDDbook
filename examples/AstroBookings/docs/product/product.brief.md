# AstroBookings — Brief

> This brief defines who uses AstroBookings and what the product must do.

> [!NOTE]
> AstroBookings is a fictional company. The service simulates
> payments and refunds for training purposes.

## Context

- **Users:** passengers book seats. Operators manage rockets and launches.
- **Problem:** a passenger can pay for a seat before operators know if enough people will book the flight.
- **Intent:** passengers always know the status of their launch. They lose no money if it does not go ahead.

## Features

What AstroBookings does today:

- [Sign in](features/F0001.sign-in.feature)
- [Show launches in cards](features/F0002.launch-card.feature)
- Accept bookings while seats are available
- Register rockets and set their seat capacity
- Schedule launches and set the fare and minimum occupancy
- Suspend launches if too few passengers book
- Cancel launches for technical reasons
- [Refund passengers](features/F0003.refund.feature) after a launch is suspended or canceled

## Scope

See the [roadmap](../../ROADMAP.md) for the goals and the planned features.

### Out of scope
- Process real payments.
- Control rockets during flight.

## Domain

- A rocket sets the seat capacity of each launch.
- Available seats are the capacity minus the booked seats.
- If people use a term in different ways, create a glossary and link it here.

## User interface

- Always show the launch status as text. Color alone is not enough.
- If the interface needs more visual rules, create a design system and link it here.
