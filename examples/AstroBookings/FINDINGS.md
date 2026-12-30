# AstroBookings — Findings

> See what is wrong, or can be better, in AstroBookings. Remove each finding after its correction passes verification, or after a decision not to correct it.

## Broken

> [!CAUTION]
> The product does not do what we agreed. Correct these first.

### A full launch shows "Book a seat"

- **Found by:** test of `SC0003`
- **Expected:** the card shows "Sold out".
- **Cause:** the card uses the rocket capacity and not the available seats. [S0010](docs/programming/specs/S0010.show-sold-out.spec.md) corrects it.

## Risk

> [!WARNING]
> It works now, but it can fail.

### Sign-in has no limit of attempts

- **Found by:** agent review
- **Effect:** an attacker can try many passwords in a short time.

## Debt

> [!NOTE]
> It works, but each change costs more.

- Three files of the web client contain the same date format. **Found by:** lint.
