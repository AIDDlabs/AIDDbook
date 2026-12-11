@S0001R5
Feature: Publish a locally built release
  Scenario: SC1 The release command publishes the Pages branch
    Given the site passes verification locally
    When the maintainer runs the release command
    Then the remote gh-pages branch contains the static site
    And the source branch stays checked out
    And the remote main branch stays unchanged
