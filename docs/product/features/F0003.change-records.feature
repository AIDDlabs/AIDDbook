# Product scope: [Brief](../product.brief.md#scope)
@F0003 @S0001
Feature: Change records

  @SC0013 @S0001R1 @S0002R2
  Scenario: Record a finding outside a change
    Given a code review finds a defect without a Request
    When a maintainer follows the Process guide
    Then ISSUELOG.md accepts the finding with an ID, type, timestamp, and applicable references
    And the daily log records the fix after verification
    And the finding leaves the issue log
    And the procedure requires no Report

  @SC0016 @S0001R1
  Scenario: Trace requirements to scenarios
    Given a reader opens Changes from the menu
    Then the Request and Feature diagrams each show zero, one, and multiple Specs
    And the Request examples show low, medium, and high impact in that order
    And the verification diagrams show only Spec and Feature files
    And the verification steps link to the daily log
    And findings from Features, Requests, and Specs lead to one project issue log
