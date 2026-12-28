# Product scope: [Brief](../product.brief.md#scope)
@F0004
Feature: Guide content
  Readers learn the documents of each group from previews of the AstroBookings example.

  @SC0004
  Scenario: Follow the README references
    Given a reader opens the AIDDbook repository README
    Then the public guide link opens the site
    And the project templates link opens the templates on GitHub
    And README.md and AGENTS.md link to the Brief, Blueprint, and Playbook
    And README.md shows badges for the latest release tag, the license, and the public guide
    And the Scope section of the Brief links to the roadmap in both example folders

  @SC0010
  Scenario Outline: Open a group
    When a reader opens <group> from Home
    Then the page starts with the question <question>
    And it shows previews of <documents> in this order

    Examples:
      | group      | question                  | documents                                  |
      | Foundation | What do I need to start?  | README, AGENTS, Brief, Blueprint, Playbook |
      | Changes    | How do I make a change?   | Spec, Feature                              |
      | Tracking   | Where are we?             | ROADMAP, BOARD, FINDINGS, CHANGELOG        |

  @SC0033
  Scenario: Know what each tracking document tells
    When a reader opens Tracking from the menu
    Then the page tells that ROADMAP.md is what we want and BOARD.md is what is in progress
    And it tells that FINDINGS.md is what is wrong and CHANGELOG.md is what changed
    And the first section has two rows of two cards, Future and Past, and tells how work moves between them

  @SC0014
  Scenario: Open an example on GitHub
    Given a reader selects a document in Foundation, Changes, or Tracking
    When the reader selects "Example"
    Then the browser opens a new tab or window
    And the original guide stays open
    And GitHub opens the AstroBookings file with the same name and content as the preview
    When the reader selects "Template"
    Then GitHub opens the Catalog template for that document

  @SC0020
  Scenario: Know when a change needs a Spec
    Given a reader opens Changes from the menu
    Then the page asks one question: does the change fit in the conversation?
    And it tells to make the change without a Spec if the answer is yes
    And it shows three reasons to write a Spec: validate, delegate, and control
    And it tells that the agent proposes the answer and the user can correct it

  @SC0034
  Scenario: Know the two documents of a change
    Given a reader opens Changes from the menu
    Then the first section tells that the Spec is what changes now, and the Feature is how the product must behave
    And it tells that the Spec is temporary, and the Feature stays
    And it tells how the two documents are related, and its cards select the preview below them

  @SC0026
  Scenario: Approve a change before the code
    Given a reader opens Changes from the menu
    Then it tells what draft, approved, and done mean, and names no role
    And it tells that no code starts in draft
    And it tells that the approval of a Spec includes the Scenarios that the Spec names
    And a link opens the Spec preview on the same page

  @SC0027
  Scenario: Know which document stays after the delivery
    Given a reader opens Changes from the menu
    Then the page shows the Spec and the Feature in the four steps of the Playbook: Agree, Develop, Verify, and Deliver
    And the Feature changes before the code
    And the Spec closes after verification, to archive or delete
    And the Feature stays current, to find regressions

  @SC0028
  Scenario: Specify behavior without a Feature
    Given a reader opens Changes from the menu
    Then the page tells that Features are recommended
    And it tells to write the behavior in EARS in the Spec if there is no Feature
    And it tells that this Spec stays as the living document

  @SC0021
  Scenario: Learn what an agent needs
    Given a reader opens Foundation from the menu
    Then the first section has two rows of cards with the file names: README and AGENTS, then Brief, Blueprint, and Playbook
    And the AGENTS card names the objective, context, limits, and done, and its link opens the preview on the same page

  @SC0022
  Scenario: Record an open problem
    Given a reader opens Tracking from the menu
    Then the page tells that a problem that stays open goes to the Findings
    And links open the BOARD.md and FINDINGS.md previews on the same page
    And the BOARD.md preview shows NEXT, BLOCK, QUESTION, and LAST
    And each item mentions a person or an agent
    And each section has 0 to 5 items, and LAST has 0 to 3
