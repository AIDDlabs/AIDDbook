# Product scope: [Brief](../product.brief.md#scope)
@F0002 @S0002
Feature: Document catalog

  @SC0008 @S0002R1
  Scenario: The home page tree shows the catalog paths
    Given a reader is on the home page
    When the reader opens the repository layout
    Then the tree shows the 19 distinct paths from the Catalog
    And the root contains README.md, AGENTS.md, ROADMAP.md, ISSUELOG.md, CHANGELOG.md, and docs/
    And the tree has no changes/, .aidd/, or diagrams/ folder
    When the reader collapses a folder
    Then the tree hides that folder's contents

  @SC0009 @S0002R2
  Scenario: Find the document for a change
    When a reader opens the Catalog
    And selects Change as the scope
    Then the results are the Request, Spec, and Feature paths
    When the reader selects Temporary as the evolution
    Then the Request and Spec paths remain
    And the Spec shows only the Temporary Spec-first variant
    When the reader selects Process as the area
    Then only the Temporary Request remains

  @SC0010 @S0001R1 @S0002R1
  Scenario Outline: Open an area
    When a reader opens <area> from Home
    Then the first document is <foundation>
    And the area links to <diagram> and <collection>

    Examples:
      | area        | foundation               | diagram                 | collection |
      | Product     | product.brief.md         | domain.diagram.md       | features/  |
      | Programming | programming.blueprint.md | architecture.diagram.md | specs/     |
      | Process     | process.playbook.md      | workflow.diagram.md     | requests/  |

  @SC0011 @S0002R2
  Scenario Outline: Combine three filters
    When a reader selects <area>, <scope>, and <evolution> in the Catalog
    Then the Catalog shows <count> entries
    And the Spec appears <times> times

    Examples:
      | area        | scope      | evolution  | count | times |
      | Product     | Project    | Temporary  | 0     | 0     |
      | Programming | Project    | Living     | 1     | 0     |
      | Product     | Project    | Living     | 4     | 0     |
      | Programming | Project    | Temporary  | 0     | 0     |
      | Process     | Project    | Cumulative | 2     | 0     |
      | Product     | Change     | Temporary  | 1     | 1     |
      | Programming | Change     | Temporary  | 1     | 1     |
      | Programming | Change     | Living     | 1     | 1     |
      | Product     | Change     | Living     | 2     | 1     |
      | Process     | Change     | Temporary  | 1     | 0     |

  @SC0012 @S0002R2
  Scenario: Reset the area filter
    Given the reader filters by Foundation and Product
    Then only product.brief.md appears
    When the reader clears the area filter
    Then the three foundation documents and two entry points appear
    And neither entry point has an area
    When the reader clears all filters
    Then all 19 entries appear once each
