# Product scope: [Brief](../product.brief.md#scope)
@F0002 @S0010
Feature: Launch card
  Passengers use launch cards to choose a launch and book a seat.

  @SC0003
  Scenario: Show a full launch as sold out
    Given the launch API reports zero available seats for a launch
    When a passenger opens the launch list
    Then the card for that launch shows "Sold out"
    And the card does not show "Book a seat"
