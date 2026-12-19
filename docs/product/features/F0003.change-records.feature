# Product scope: [Brief](../product.brief.md#scope)
@F0003 @S0003
Feature: Change records

  @SC0013
  Scenario: Record a finding outside a change
    Given a code review finds a defect without a Request
    When a maintainer follows the Process guide
    Then ISSUELOG.md accepts the finding with an ID, type, timestamp, and applicable references
    And the daily log records the fix after verification
    And the finding leaves the issue log
    And the procedure requires no Report

  @SC0016
  Scenario: Trace requirements to scenarios
    Given a reader opens Changes from the menu
    Then the Request and Feature diagrams each show zero, one, and multiple Specs
    And the Request examples show low, medium, and high impact in that order
    And the verification diagrams show only Spec and Feature files
    And each Feature diagram distinguishes the primary Spec from the other Specs
    And the verification steps link to the daily log
    And findings from Features, Requests, and Specs lead to one project issue log

  @SC0018
  Scenario: Compare the change paths
    Given a reader opens Changes from the menu
    Then Changes compares the documents for Spec-less, Spec-first, and Spec-anchored
    And the user specifies the path or the conditions for its use
    And the diagram assigns no path by change type
    And the change paths show implementation and verification before archival, without step numbers
    And Changes explains how to run a Scenario and record the result in the daily log
    And Changes shows that Scenarios specify behavior and EARS requirements state constraints
