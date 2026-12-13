@S0001R6
Feature: Find AIDDlabs projects
  Scenario: SC1 The shared menu opens the lab directory
    Given a reader is on an AIDDbook page
    When the reader selects AIDDlabs in the menu
    Then the lab directory opens
    And the AIDDlabs menu link identifies the current page
    And the shared footer links to the AIDDlabs GitHub organization
    And the shared footer links to the AIDDbook GitHub repository
