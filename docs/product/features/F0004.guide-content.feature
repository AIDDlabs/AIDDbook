# Product scope: [Brief](../product.brief.md#scope)
@F0004
Feature: Guide content
  Readers learn the documents of each group from previews of the AstroBookings example.

  @SC0004
  Scenario: Follow the README references
    Given a reader opens the AIDDbook repository README
    Then the public guide link opens the site
    And the project templates link opens the templates on GitHub
    And README.md links to the Brief, Blueprint, and Playbook
    And AGENTS.md links to them from its sections Product, Programming, and Process
    And README.md shows badges for the latest release tag, the license, and the public guide
    And the Scope section of the Brief links to the roadmap in both example folders

  @SC0010
  Scenario Outline: Open a group
    When a reader opens <group> from Home
    Then the page starts with the question <question>
    And it shows previews of <documents> in this order

    Examples:
      | group      | question                 | documents                                             |
      | Foundation | What do I need to start? | README, AGENTS, Playbook, Documents, Brief, Blueprint |
      | Changes    | How do I make a change?  | Spec, Feature                                         |
      | Tracking   | Where are we?            | ROADMAP, BOARD, FINDINGS, CHANGELOG                   |

  @SC0033
  Scenario: Know what each tracking document tells
    When a reader opens Tracking from the menu
    Then the page tells that ROADMAP.md is what we want and BOARD.md is what is in progress
    And it tells that FINDINGS.md is what is wrong and CHANGELOG.md is what changed
    And the first section has two rows of two cards, Future and Past, and tells how work moves between them
    And it tells that a goal leaves the Roadmap when it is met, and its result goes to the Changelog
    And it tells how to write an item of the Board, and the maximum number of items

  @SC0014
  Scenario: Open an example on GitHub
    Given a reader selects a document in Foundation, Changes, or Tracking
    When the reader selects "Example"
    Then the browser opens a new tab or window
    And the original guide stays open
    And GitHub opens the AstroBookings file with the same name and content as the preview
    When the reader selects "Template"
    Then GitHub opens the Catalog template for that document

  @SC0021
  Scenario: Learn what an agent needs
    Given a reader opens Foundation from the menu
    Then the first section has three rows of cards with the file names
    And the first row is README and AGENTS, the second is Playbook and Documents, and the third is Brief and Blueprint
    And it tells that a project starts with the first two rows, and that the third appears when the project grows
    And it tells that a project also starts with a roadmap
    And it tells that README is the root for people, and AGENTS is the root for agents
    And it tells that the section Use of the README can move to an optional MANUAL.md
    And the AGENTS card names the objective, limits, product, programming, and process, and its link opens the preview on the same page

  @SC0022
  Scenario: Record an open problem
    Given a reader opens Tracking from the menu
    Then the page tells that a problem that stays open goes to the Findings
    And links open the BOARD.md and FINDINGS.md previews on the same page
    And the BOARD.md preview shows NEXT, BLOCK, QUESTION, and LAST
    And each section starts with a GitHub note
    And each item starts with a mention of a person or an agent, written as code
    And each section has 0 to 10 items

  @SC0035
  Scenario: Know when a section gets its own file
    Given a reader opens Foundation from the menu
    Then the page tells that a section with more than 10 lines moves to its own file
    And it tells that the parent keeps a summary and a link
    And it tells that a file with fewer than 5 lines can return to its only parent
    And it tells that a file has a maximum of 100 lines
