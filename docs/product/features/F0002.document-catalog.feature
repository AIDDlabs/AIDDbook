# Product scope: [Features](../../../AGENTS.md#features)
@F0002
Feature: Document catalog

  @SC0008
  Scenario: The home page tree shows the catalog paths
    Given a reader is on the home page
    When the reader opens the repository layout
    Then the tree shows the 9 distinct paths from the Catalog
    And the root contains README.md, MANUAL.md, AGENTS.md, ROADMAP.md, FINDINGS.md, STATUS.md, CHANGELOG.md, specs/, and docs/
    And each path has a template with the same name in examples/templates/
    And the tree shows no optional document
    When the reader collapses a folder
    Then the tree hides that folder's contents

  @SC0009
  Scenario: Find the document for a change
    When a reader opens the Catalog
    And selects Change as the group
    Then the results are the Spec and Feature paths
    And each one tells when a change needs it
    When the reader selects Product as the area
    Then only the Feature path remains

  @SC0011
  Scenario Outline: Combine two filters
    When a reader selects <area> and <group> in the Catalog
    Then the Catalog shows <count> entries

    Examples:
      | area        | group      | count |
      | Product     | Foundation | 1     |
      | Product     | Tracking   | 1     |
      | Product     | Change     | 1     |
      | Programming | Foundation | 0     |
      | Programming | Tracking   | 0     |
      | Programming | Change     | 1     |
      | Process     | Foundation | 0     |
      | Process     | Tracking   | 3     |
      | Process     | Change     | 0     |

  @SC0025
  Scenario: Decide which other documents a project needs
    When a reader opens the Catalog
    Then a block below the table tells that all other documents are optional
    And it tells when a glossary, a design system, an entity-relationship diagram, and an architecture diagram can help
    And it tells that the user decides their name, place, and format
    And it has no link to a template or to an example

  @SC0030
  Scenario: Know when a document starts
    When a reader opens the Catalog
    And selects Tracking as the group
    Then ROADMAP.md, FINDINGS.md, STATUS.md, and CHANGELOG.md appear
    And FINDINGS.md and CHANGELOG.md tell what starts them
    And STATUS.md does not, because each project starts with it
    And ROADMAP.md does not, because each project from the profile Standard starts with it
    When the reader selects Foundation as the group
    Then README.md, MANUAL.md, and AGENTS.md appear
    And only MANUAL.md tells what starts it, because each project starts with the other two
    And a text tells that a section that leaves AGENTS.md has no template

  @SC0042
  Scenario Outline: Find the documents of a profile
    When a reader selects <profile> in the Catalog
    Then the Catalog shows <count> entries
    And they include the documents of the profiles before it

    Examples:
      | profile  | count |
      | Lite     | 3     |
      | Standard | 5     |
      | Full     | 9     |

  @SC0012
  Scenario: Reset the area filter
    Given the reader filters by Foundation and Product
    Then only MANUAL.md appears
    When the reader clears the area filter
    Then README.md, MANUAL.md, and AGENTS.md appear
    And README.md and AGENTS.md have no area
    When the reader clears all filters
    Then all 9 entries appear once each
