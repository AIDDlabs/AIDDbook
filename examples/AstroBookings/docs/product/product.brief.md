# AstroBookings — Brief

> This brief defines who uses AstroBookings and what the product must do.

> [!NOTE]
> AstroBookings is a fictional company. The service simulates
> payments and refunds for training purposes.

## Context

### Users
Passengers book seats. Operators manage rockets and launches.

### Problem
A passenger can pay for a seat before operators know
if enough people will book the flight.
If the launch cannot go ahead, who needs a refund?

## Product intent
Let passengers book a seat and check the launch status.
Help operators track seat sales and refund each passenger
if the launch does not go ahead.

### Success measure
For each suspended or canceled launch, every passenger
who paid receives exactly one full refund.

## Scope

See the [roadmap](../../ROADMAP.md) for product priorities.

### In scope
- Register rockets and set their seat capacity.
- Schedule launches and set the fare and minimum occupancy.
- Accept bookings while seats are available.
- Suspend launches if too few passengers book.
- Cancel launches for technical reasons.
- Refund passengers in both cases.

### Out of scope
- Process real payments.
- Control rockets during flight.

## Domain

Use the [glossary](glossary.md) for business terms.
Check the [domain diagram](domain.diagram.md) before you change a business rule.

## User interface

Follow the [design system](DESIGN.md) when you change the launch card.

## Behavior

The Scenarios for [sign-in](features/F0001.sign-in.feature) and the [launch card](features/F0002.launch-card.feature) are the behavior contract.
