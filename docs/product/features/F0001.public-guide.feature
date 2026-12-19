# Product scope: [Brief](../product.brief.md#scope)
@F0001 @S0001
Feature: Public guide

  @SC0001 @S0001R1
  Scenario: The project URL shows the home directory
    When a reader opens the AIDDbook project URL
    Then Home and the shared menu link to Context, Product, Programming, Process, Changes, and Catalog in this order
    And Home shows Changes and Catalog below the three areas and above the repository tree
    And Get started opens Context with the README.md and AGENTS.md previews
    And the next links lead through Product, Programming, Process, and Changes to Catalog
    And Changes compares the documents for Spec-less, Spec-first, and Spec-anchored
    And the diagram assigns no path by change type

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
    And the written framework link opens the AIDDbot references on GitHub
    And README.md and AGENTS.md link to the Brief, Blueprint, and Playbook
    And each Markdown template states its purpose in a block quote below the title
    And the Scope section of the Brief links to the roadmap in both example folders
    And each Spec links to its Blueprint from Technical context
    And each Feature identifies its Brief scope in a comment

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

  @SC0017 @S0001R6
  Scenario: The shared footer shows the version
    Given the package.json version is 0.9.9
    When a reader opens any AIDDbook page
    Then the shared footer shows "v0.9.9 · alpha"
    And the version links to the AIDDbook changelog

  @SC0007 @S0001R7
  Scenario Outline: The earlier URL opens the related section
    When a reader opens <earlier_url>
    Then <page> opens at <section>

    Examples:
      | earlier_url                                | page       | section              |
      | AIDD-Documentation.html                    | Catalog    | #document-types      |
      | AIDD-Documentation.html#foundation         | Context    | #foundation          |
      | AIDD-Documentation.html#frontmatter        | Catalog    | #frontmatter         |
      | AIDD-Verification.html                     | Changes    | #verification        |
      | AIDD-Verification.html#verification-report | Changes    | #verification-report |
      | AIDD-Foundation.html#foundation            | Context    | #foundation          |
      | AIDD-Project.html                          | Catalog    | #document-types      |
      | AIDD-Change.html#verification              | Changes    | #verification        |
      | AIDD-Workflow.html                         | Process    | #workflow            |

  @SC0014 @S0001R1
  Scenario: Open an example on GitHub
    Given a reader selects a document in Context or an area guide
    When the reader selects "Example"
    Then the browser opens a new tab or window
    And the original guide stays open
    And GitHub opens the AstroBookings file with the same name and content as the preview

  @SC0015 @S0001R1
  Scenario: Open a shared Spec template
    Given the reader opens the Programming guide
    When the reader selects "Template" for each Spec variant
    Then both links open examples/templates/docs/programming/specs/id.slug.spec.md on GitHub
    And the guide stays open
