@S0001R1
Feature: Open the public guide
  Scenario: SC1 The project URL shows the home directory
    When a reader opens the AIDDbook project URL
    Then the home page lists Foundation, Project, Change, Workflow, and Catalog
