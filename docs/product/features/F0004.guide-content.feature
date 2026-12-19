# Product scope: [Brief](../product.brief.md#scope)
@F0004 @S0003
Feature: Guide content
  Readers learn the documents of each area from previews of the AstroBookings example.

  @SC0004
  Scenario: Follow the README references
    Given a reader opens the AIDDbook repository README
    Then the public guide link opens the site
    And the written framework link opens the AIDDbot references on GitHub
    And README.md and AGENTS.md link to the Brief, Blueprint, and Playbook
    And README.md shows badges for the latest release tag, the license, and the public guide
    And the Scope section of the Brief links to the roadmap in both example folders

  @SC0010
  Scenario Outline: Open an area
    When a reader opens <area> from Home
    Then the first document is <foundation>
    And the area links to <diagram> and <collection>

    Examples:
      | area        | foundation               | diagram                 | collection |
      | Product     | product.brief.md         | domain.diagram.md       | features/  |
      | Programming | programming.blueprint.md | architecture.diagram.md | specs/     |
      | Process     | process.playbook.md      | workflow.diagram.md     | requests/  |

  @SC0014
  Scenario: Open an example on GitHub
    Given a reader selects a document in Context or an area guide
    When the reader selects "Example"
    Then the browser opens a new tab or window
    And the original guide stays open
    And GitHub opens the AstroBookings file with the same name and content as the preview
    When the reader selects "Template"
    Then GitHub opens the Catalog template for that document

  @SC0015
  Scenario: Open a shared Spec template
    Given the reader opens the Programming guide
    When the reader selects "Template" for each Spec variant
    Then both links open examples/templates/docs/programming/specs/id.slug.spec.md on GitHub
    And the guide stays open
