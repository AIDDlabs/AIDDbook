@S0001R2
Feature: Navigate within AIDDbook
  Scenario: SC1 Open an explainer and return home
    Given a reader is on the home page
    When the reader opens an explainer from the menu
    Then the explainer opens under the AIDDbook base path
    When the reader selects the AIDDbook brand
    Then the home page opens
