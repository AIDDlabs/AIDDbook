# Product scope: [Brief](../product.brief.md#scope)
@F0001 @S0001
Feature: Passenger sign-in
  Passengers sign in to AstroBookings to view their bookings.

  @SC0001
  Scenario: Reject an incorrect password
    Given a registered passenger has no active session
    When the passenger submits an incorrect password
    Then AstroBookings rejects the sign-in attempt
    And AstroBookings creates no session

  @SC0002
  Scenario: Sign in with the correct password
    Given a registered passenger has no active session
    When the passenger submits the registered email address and the correct password
    Then AstroBookings starts a session for that account
