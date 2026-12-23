# Product scope: [Brief](../product.brief.md#scope)
@F0004
Feature: Guide content
  Readers learn the documents of each area from previews of the AstroBookings example.

  @SC0004
  Scenario: Follow the README references
    Given a reader opens the AIDDbook repository README
    Then the public guide link opens the site
    And the project templates link opens the templates on GitHub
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
      | Process     | process.playbook.md      | SESSION.txt and FINDINGS.md      |

  @SC0014
  Scenario: Open an example on GitHub
    Given a reader selects a document in Context or an area guide
    When the reader selects "Example"
    Then the browser opens a new tab or window
    And the original guide stays open
    And GitHub opens the AstroBookings file with the same name and content as the preview
    When the reader selects "Template"
    Then GitHub opens the Catalog template for that document
    And an optional document has only the "Example" link

  @SC0020
  Scenario: Know when a change needs a Spec
    Given a reader opens Changes from the menu
    Then the page asks one question: does the change fit in the conversation?
    And it tells to make the change without a Spec if the answer is yes
    And it shows three reasons to write a Spec: validate, delegate, and control
    And it tells that the agent proposes the answer and the user can correct it

  @SC0026
  Scenario: Approve a change before the code
    Given a reader opens Changes from the menu
    Then it shows draft, approved, and done, with the role that acts in each one
    And it tells that no code starts in draft
    And it tells that the approval of a Spec includes the Scenarios that the Spec names
    And a link opens the Spec preview in Programming

  @SC0027
  Scenario: Know which document stays after the delivery
    Given a reader opens Changes from the menu
    Then the page shows the Spec and the Feature when people agree, develop, and verify, and after the delivery
    And the Feature changes before the code
    And the Spec closes after verification, to archive or delete
    And the Feature stays current, to find regressions

  @SC0028
  Scenario: Specify behavior without a Feature
    Given a reader opens Changes from the menu
    Then the page tells that Features are recommended
    And it tells to write the behavior in EARS in the Spec if there is no Feature
    And it tells that this Spec stays as the living document

  @SC0029
  Scenario: Find the place and the syntax of a fact
    Given a reader opens Changes from the menu
    Then the page tells how to know if a rule is temporary or must last
    And it shows the place and the recommended syntax of a story, a rule, a case, a system limit, and a decision

  @SC0021
  Scenario: Learn what an agent needs
    Given a reader opens Changes from the menu
    Then the page shows Objective, Context, Limits, and Done, with one example of each
    And a link opens the AGENTS.md preview in Context

  @SC0022
  Scenario: Record an open problem
    Given a reader opens Changes from the menu
    Then the page shows NEXT, LAST, BLOCK, and QUESTION for the session, with 3 items or fewer in each one
    And a link opens the SESSION.txt preview in Process
    And the page tells readers to record a finding that stays open in FINDINGS.md
    And a link opens the FINDINGS.md preview in Process
