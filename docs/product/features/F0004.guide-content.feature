# Product scope: [Features](../../../AGENTS.md#features)
@F0004
Feature: Guide content
  Readers learn the documents of each group from previews of the AstroBookings example.

  @SC0004
  Scenario: Follow the README references
    Given a reader opens the AIDDbook repository README
    Then the public guide link opens the site
    And the project templates link opens the templates on GitHub
    And README.md links to the sections Product, Programming, and Process of AGENTS.md
    And README.md shows badges for the latest release tag, the license, and the public guide
    And the subsection Features of AGENTS.md links to ROADMAP in the example folders that have one

  @SC0010
  Scenario Outline: Open a group
    When a reader opens <group> from Home
    Then the page starts with the question <question>
    And it shows previews of <documents> in this order

    Examples:
      | group      | question                 | documents                           |
      | Foundation | What do I need to start? | README, MANUAL, AGENTS              |
      | Changes    | How do I make a change?  | Spec, Feature                       |
      | Tracking   | Where are we?            | ROADMAP, STATUS, FINDINGS, CHANGELOG |

  @SC0033
  Scenario: Know what each tracking document tells
    When a reader opens Tracking from the menu
    Then the page tells that ROADMAP.md is what we want and STATUS.md is what is in progress
    And it tells that FINDINGS.md is what is wrong and CHANGELOG.md is what changed
    And the first section has two rows of two cards, Future and Past, and tells how work moves between them
    And it tells that a goal leaves ROADMAP when it is met, and its result goes to CHANGELOG
    And it tells how to write an item of STATUS, and the maximum number of items
    And it tells which profile starts each document

  @SC0014
  Scenario: Open an example on GitHub
    Given a reader selects a document in Foundation, Changes, or Tracking
    When the reader selects "Example"
    Then the browser opens a new tab or window
    And the original guide stays open
    And GitHub opens the AstroBookings file with the same name and content as the preview
    When the reader selects "Template"
    Then GitHub opens the Catalog template for that document

  @SC0036
  Scenario: Read a preview on a phone
    Given a reader opens Foundation, Changes, or Tracking at 375 px
    When the reader selects a document
    Then the lines of its preview wrap, and no horizontal scroll is necessary

  @SC0021
  Scenario: Learn what an agent needs
    Given a reader opens Foundation from the menu
    Then the first section has one row of cards with the file names README, MANUAL, and AGENTS
    And it tells that a project also starts with a STATUS, and with a ROADMAP from the profile Standard
    And it tells that README is the entry for people, and AGENTS is the entry for agents
    And it tells that MANUAL starts in the profile Full, when users do several tasks
    And the AGENTS card names the objective, limits, product, programming, and process, and its link opens the preview on the same page
    And the second section shows the README sections Use it and Develop it, each with its reader and its two subsections
    And the third section shows Product, Programming, and Process, each with its three subsections and what they tell

  @SC0022
  Scenario: Record an open problem
    Given a reader opens Tracking from the menu
    Then the page tells that what a verification or a quality review finds, and stays open, goes to FINDINGS as broken, risk, or debt
    And links open the STATUS.md and FINDINGS.md previews on the same page
    And the STATUS.md preview shows NEXT, BLOCK, QUESTION, and LAST
    And each section starts with a GitHub note
    And each item starts with a mention of a person or an agent, written as code
    And each section has 0 to 10 items

  @SC0035
  Scenario: Know when a section gets its own file
    Given a reader opens Foundation from the menu
    Then the page tells that a file has a maximum of 100 instructions, and what an instruction is
    And it tells that the largest section leaves AGENTS.md when the file has more
    And it tells the path of the new file, and that AGENTS.md keeps a summary and a link
