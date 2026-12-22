# Product scope: [Brief](../product.brief.md#scope)
@F0002
Feature: Document catalog

  @SC0008
  Scenario: The home page tree shows the catalog paths
    Given a reader is on the home page
    When the reader opens the repository layout
    Then the tree shows the 15 distinct paths from the Catalog
    And the root contains README.md, AGENTS.md, ROADMAP.md, CHANGELOG.md, and docs/
    And each path has a template with the same name in examples/templates/
    And the tree marks the 8 optional documents
    When the reader collapses a folder
    Then the tree hides that folder's contents

  @SC0009
  Scenario: Find the document for a change
    When a reader opens the Catalog
    And selects Change as the scope
    Then the results are the Spec and Feature paths
    And both are optional
    When the reader selects Product as the area
    Then only the Feature path remains

  @SC0011
  Scenario Outline: Combine three filters
    When a reader selects <area>, <scope>, and <use> in the Catalog
    Then the Catalog shows <count> entries

    Examples:
      | area        | scope      | use      | count |
      | Product     | Project    | Optional | 4     |
      | Product     | Change     | Required | 0     |
      | Product     | Change     | Optional | 1     |
      | Product     | Project    | Required | 0     |
      | Programming | Project    | Optional | 2     |
      | Programming | Change     | Optional | 1     |
      | Programming | Change     | Required | 0     |
      | Process     | Project    | Required | 2     |

  @SC0025
  Scenario: Decide which documents a project needs
    When a reader opens the Catalog
    And selects Required as the use
    Then 7 entries appear
    When the reader selects Optional as the use
    Then 8 entries appear
    And each one tells when to add it

  @SC0012
  Scenario: Reset the area filter
    Given the reader filters by Foundation and Product
    Then only product.brief.md appears
    When the reader clears the area filter
    Then the three foundation documents and two entry points appear
    And neither entry point has an area
    When the reader clears all filters
    Then all 15 entries appear once each
