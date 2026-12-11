@S0001R3
Feature: Keep the selected theme
  Scenario: SC1 A dark theme selection carries to the next page
    Given the home page uses the light theme
    When a reader selects the dark theme and opens Catalog
    Then Catalog uses the dark theme
