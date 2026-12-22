# Product scope: [Brief](../product.brief.md#scope)
@F0002
Feature: Document catalog

  @SC0008
  Scenario: The home page tree shows the catalog paths
    Given a reader is on the home page
    When the reader opens the repository layout
    Then the tree shows the 14 distinct paths from the Catalog
    And the root contains README.md, AGENTS.md, ROADMAP.md, CHANGELOG.md, and docs/
    And each path has a template with the same name in examples/templates/
    When the reader collapses a folder
    Then the tree hides that folder's contents

  @SC0009
  Scenario: Find the document for a change
    When a reader opens the Catalog
    And selects Change as the scope
    Then the only result is the Feature path

  @SC0011
  Scenario Outline: Combine three filters
    When a reader selects <area>, <scope>, and <evolution> in the Catalog
    Then the Catalog shows <count> entries

    Examples:
      | area        | scope      | evolution  | count |
      | Product     | Project    | Living     | 4     |
      | Product     | Change     | Living     | 1     |
      | Product     | Project    | Cumulative | 0     |
      | Programming | Project    | Living     | 1     |
      | Programming | Project    | Cumulative | 1     |
      | Programming | Change     | Living     | 0     |
      | Process     | Project    | Living     | 1     |
      | Process     | Project    | Cumulative | 1     |

  @SC0012
  Scenario: Reset the area filter
    Given the reader filters by Foundation and Product
    Then only product.brief.md appears
    When the reader clears the area filter
    Then the three foundation documents and two entry points appear
    And neither entry point has an area
    When the reader clears all filters
    Then all 14 entries appear once each
