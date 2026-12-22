# Product scope: [Brief](../product.brief.md#scope)
@F0001
Feature: Public guide

  @SC0001
  Scenario: The project URL shows the home directory
    When a reader opens the AIDDbook project URL
    Then Home and the shared menu link to Context, Product, Programming, Process, Changes, and Catalog in this order
    And Home shows Changes and Catalog below the three areas and above the repository tree
    And Get started opens Context with the README.md and AGENTS.md previews
    And the next links lead through Product, Programming, Process, and Changes to Catalog
    And the repository layout links to examples/templates/ and examples/AstroBookings/

  @SC0002
  Scenario: Open an explainer and return home
    Given a reader is on the home page
    When the reader opens an explainer from the menu
    Then the explainer opens under the AIDDbook base path
    When the reader selects the AIDDbook brand
    Then the home page opens

  @SC0003
  Scenario: A dark theme selection carries to the next page
    Given the home page uses the light theme
    When a reader selects the dark theme and opens Catalog
    Then Catalog uses the dark theme

  @SC0005
  Scenario: One command publishes a release
    Given the owner approved the release
    And main is clean and the changelog has an Unreleased section
    When the maintainer runs the release command with the new version
    Then package.json and the changelog show the version
    And the remote main branch, the gh-pages branch, and the version tag contain the release
    And the command confirms that the public files match the build
    And the source branch stays checked out

  @SC0023
  Scenario: The release command stops before it publishes
    Given the working tree has changes, the version is not new, or a check fails
    When the maintainer runs the release command
    Then the command tells the cause
    And no file, commit, branch, or tag changes

  @SC0024
  Scenario: Continue a release that stopped
    Given a release stopped after its commit
    When the maintainer runs the release command again with the same version
    Then the command completes the missing steps
    And it makes no second release commit

  @SC0006
  Scenario: The shared menu opens the lab directory
    Given a reader is on an AIDDbook page
    When the reader selects AIDDlabs in the menu
    Then the lab directory opens
    And the AIDDlabs menu link identifies the current page
    And the shared footer links to the AIDDlabs GitHub organization
    And the shared footer links to the AIDDbook GitHub repository

  @SC0017
  Scenario: The shared footer shows the version
    Given the package.json version is 0.9.9
    When a reader opens any AIDDbook page
    Then the shared footer shows "v0.9.9 · alpha"
    And the version links to the AIDDbook changelog

  @SC0019
  Scenario: An agent finds the adoption sources in llms.txt
    When an agent opens llms.txt under the AIDDbook base path
    Then the file starts with the AIDDbook heading and a "> " summary
    And the first section links to the templates README
    And each link leads to a repository file or a guide page

  @SC0007
  Scenario Outline: The earlier URL opens the related section
    When a reader opens <earlier_url>
    Then <page> opens at <section>

    Examples:
      | earlier_url                                | page       | section              |
      | AIDD-Documentation.html                    | Catalog    | #document-types      |
      | AIDD-Documentation.html#foundation         | Context    | #foundation          |
      | AIDD-Documentation.html#frontmatter        | Catalog    | #document-types      |
      | AIDD-Verification.html                     | Changes    | #verification        |
      | AIDD-Verification.html#verification-report | Changes    | #verification-report |
      | AIDD-Foundation.html#foundation            | Context    | #foundation          |
      | AIDD-Project.html                          | Catalog    | #document-types      |
      | AIDD-Change.html#verification              | Changes    | #verification        |
      | AIDD-Workflow.html                         | Process    | #workflow            |
