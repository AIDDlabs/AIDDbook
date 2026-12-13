@S0001R8
Feature: Explore the repository layout
  Scenario: SC1 The home page tree shows the catalog paths
    Given a reader is on the home page
    When the reader opens the repository layout
    Then the tree shows the suggested document paths from the Catalog
    When the reader collapses a folder
    Then the tree hides that folder's contents
