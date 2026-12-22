# Product scope: [Brief](../product.brief.md#scope)
@F0004
Feature: Guide content
  Readers learn the documents of each area from previews of the AstroBookings example.

  @SC0004
  Scenario: Follow the README references
    Given a reader opens the AIDDbook repository README
    Then the public guide link opens the site
    And the working model link opens the reference on GitHub
    And README.md and AGENTS.md link to the Brief, Blueprint, and Playbook
    And README.md shows badges for the latest release tag, the license, and the public guide
    And the Scope section of the Brief links to the roadmap in both example folders

  @SC0010
  Scenario Outline: Open an area
    When a reader opens <area> from Home
    Then the first document is <foundation>
    And the area links to <supporting>

    Examples:
      | area        | foundation               | supporting                       |
      | Product     | product.brief.md         | domain.diagram.md and features/  |
      | Programming | programming.blueprint.md | architecture.diagram.md and specs/ |
      | Process     | process.playbook.md      | session.notes.txt                |

  @SC0014
  Scenario: Open an example on GitHub
    Given a reader selects a document in Context or an area guide
    When the reader selects "Example"
    Then the browser opens a new tab or window
    And the original guide stays open
    And GitHub opens the AstroBookings file with the same name and content as the preview
    When the reader selects "Template"
    Then GitHub opens the Catalog template for that document

  @SC0020
  Scenario: Choose a change path
    Given a reader opens Changes from the menu
    Then the page tells that the user chooses the path
    And it compares No Spec, Spec-first, and Spec-anchored, with the reason to choose each one
    And Spec-first has one Spec for each change, to archive or delete after verification
    And Spec-anchored has one Spec for each function, to keep current
    And the three paths show the same verification and the same record in Git

  @SC0026
  Scenario: Approve a change before the code
    Given a reader opens Changes from the menu
    Then it shows draft, approved, and done, with the role that acts in each one
    And it tells that no code starts in draft
    And a link opens the Spec preview in Programming

  @SC0027
  Scenario: Change a living Spec
    Given a reader opens the Spec preview in Programming
    Then the preview shows a "Pending change" section and the status draft
    When the reader opens Changes from the menu
    Then Spec-anchored shows the pending change before the code
    And it shows that the change moves into the Spec after verification

  @SC0028
  Scenario: Specify behavior without Scenarios
    Given a reader opens Changes from the menu
    Then the page tells that Scenarios are recommended
    And it tells to write the behavior in EARS in the Spec if there are no Scenarios

  @SC0021
  Scenario: Learn what an agent needs
    Given a reader opens Changes from the menu
    Then the page shows Objective, Context, Limits, and Done, with one example of each
    And a link opens the AGENTS.md preview in Context

  @SC0022
  Scenario: Record an open problem
    Given a reader opens Changes from the menu
    Then the page shows NEXT, BLOCK, QUESTION, and PROBLEM for open work
    And a link opens the session notes preview in Process
    And the page tells readers to remove an item when it is done
