# Product scope: [Features](../../../AGENTS.md#features)
@F0003
Feature: Refund
  As a passenger
  I want my money back if my launch does not go ahead
  So that I can book without risk

  Rule: A passenger who paid for a launch must receive exactly one full refund if an operator suspends or cancels the launch

    @SC0004
    Scenario Outline: Refund a launch that does not go ahead
      Given a passenger paid the full fare for a launch
      When an operator <action> the launch
      Then the passenger receives one refund for the full fare

      Examples:
        | action   |
        | suspends |
        | cancels  |
