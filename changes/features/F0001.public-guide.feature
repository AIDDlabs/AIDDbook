@F0001 @S0001
Feature: Public guide

  @SC0001 @S0001R1
  Scenario: The project URL shows the home directory
    When a reader opens the AIDDbook project URL
    Then the home page lists Foundation, Project, Change, Workflow, and Catalog

  @SC0002 @S0001R2
  Scenario: Open an explainer and return home
    Given a reader is on the home page
    When the reader opens an explainer from the menu
    Then the explainer opens under the AIDDbook base path
    When the reader selects the AIDDbook brand
    Then the home page opens

  @SC0003 @S0001R3
  Scenario: A dark theme selection carries to the next page
    Given the home page uses the light theme
    When a reader selects the dark theme and opens Catalog
    Then Catalog uses the dark theme

  @SC0004 @S0001R4
  Scenario: Follow the README references
    Given a reader opens the AIDDbook repository README
    Then the public guide link opens the site
    And the written framework links open their documents in GitHub

  @SC0005 @S0001R5
  Scenario: The release command publishes the Pages branch
    Given the site passes verification locally
    When the maintainer runs the release command
    Then the remote gh-pages branch contains the static site
    And the source branch stays checked out
    And the remote main branch stays unchanged

  @SC0006 @S0001R6
  Scenario: The shared menu opens the lab directory
    Given a reader is on an AIDDbook page
    When the reader selects AIDDlabs in the menu
    Then the lab directory opens
    And the AIDDlabs menu link identifies the current page
    And the shared footer links to the AIDDlabs GitHub organization
    And the shared footer links to the AIDDbook GitHub repository

  @SC0007 @S0001R7
  Scenario Outline: The earlier URL opens the related section
    When a reader opens <earlier_url>
    Then <page> opens at <section>

    Examples:
      | earlier_url                                | page       | section              |
      | AIDD-Documentation.html                    | Catalog    | #document-types      |
      | AIDD-Documentation.html#foundation         | Foundation | #foundation          |
      | AIDD-Documentation.html#frontmatter        | Catalog    | #frontmatter         |
      | AIDD-Verification.html                     | Change     | #verification        |
      | AIDD-Verification.html#verification-report | Change     | #verification-report |

  @SC0008 @S0001R8
  Scenario: The home page tree shows the catalog paths
    Given a reader is on the home page
    When the reader opens the repository layout
    Then the tree shows the suggested document paths from the Catalog
    When the reader collapses a folder
    Then the tree hides that folder's contents

  @SC0009 @S0001R9
  Scenario: Find Change documents
    When a reader opens the Catalog
    Then the Catalog lists Requests, Specs, and Features under changes
    And the Catalog shows one canonical path per Change document type
    And the home page tree shows the same canonical paths
