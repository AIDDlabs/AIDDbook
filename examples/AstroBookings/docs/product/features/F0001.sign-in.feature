# Product scope: [Features](../../../AGENTS.md#features)
@F0001
Feature: Passenger sign-in
  As a passenger
  I want to sign in to AstroBookings
  So that only I can see my bookings

  Rule: A session must be created only if the email address is registered and the password is correct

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
