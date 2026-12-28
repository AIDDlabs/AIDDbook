# AstroBookings — Architecture

> This document tells what each component does. The web client calls the booking API. The API uses the database and the payment simulator.

## Web client

- Show launches and send bookings.
- Use the HTTP API to read launch data and submit bookings.

## Booking API

- Use JSON for requests and responses.
- Keep booking rules in the API so that all clients use the same rules.
- Lock the launch row, then check the capacity and save the booking in the same transaction.

## Payment simulator

- Simulate payments and refunds.
- Store the gateway reference with each payment. Use the payment ID as the refund key.
