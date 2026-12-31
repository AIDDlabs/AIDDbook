# AstroBookings — Status

> See who does what now in AstroBookings. This is the current state, and not a history.

## NEXT

> [!IMPORTANT]
> We are correcting the launch card. Do these tasks in order of priority.

- `@web-agent`: Implement S0010 (approved). Use the available seats from the launch API in the launch card.
- `@tester`: Run SC0003 after S0010. Check that a full launch shows "Sold out".

## BLOCK

> [!CAUTION]
> These tasks cannot continue. Each one tells the cause.

- `@api-agent`: Add a limit of sign-in attempts to F0001. The analyst must give the number first.

## QUESTION

> [!WARNING]
> A person must decide. The work waits for the answer.

- `@analyst`: How many sign-in attempts can one IP address make in one minute?
- `@analyst`: What message should passengers see if sign-in fails?

## LAST

> [!TIP]
> The last result of each person or agent.

- `@api-agent`: Release 1.2.0 corrected the sign-in error (SC0001).
- `@tester`: SC0003 failed. A full launch shows "Book a seat" (FINDINGS.md).
