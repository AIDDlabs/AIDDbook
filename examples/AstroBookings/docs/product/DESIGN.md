---
version: alpha
name: AstroBookings
description: Visual rules for launch schedules and bookings.
aiddbot:
  id: design-system
  type: design-system
  title: AstroBookings Design System
  status: draft
colors:
  surface: "#101B30"
  on-surface: "#F1F5F9"
  primary: "#7DD3FC"
  accent: "#86EFAC"
  confirmed: "#C4B5FD"
  suspended: "#FCD34D"
  canceled: "#FDA4AF"
---

# AstroBookings — Design system

> Use these rules to design the user interface for AstroBookings.

Read the [Brief](product.brief.md) for the product context.

## Overview

Help passengers compare flights and see changes to a launch
at a glance. Use the same layout for each flight.

## Colors

### Actions and navigation
Use blue for buttons, links, and keyboard focus.

### Highlights and decoration
Use green for section dividers and key text such as the fare.
Keep green off controls and status labels.

### Status and data
Use other colors for status labels and chart data.
On a navy surface, use violet for Confirmed, amber for
Suspended, and pink for Canceled.

> [!IMPORTANT]
> Always show the status as text. Color alone is not enough.

## Components

### Launch card
Show the launch date and status on the first line.
Put the fare per seat and the number of available seats below.

### Booking button
Use a light blue background with navy text for “Book a seat”.
For a full launch, replace the button with “Sold out”.
