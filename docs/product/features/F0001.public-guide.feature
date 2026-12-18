# Product scope: [Brief](../product.brief.md#scope)
@F0001 @S0001
Feature: Public guide

  @SC0001 @S0001R1
  Scenario: The project URL shows the home directory
    When a reader opens the AIDDbook project URL
    Then Home and the shared menu link to Context, Product, Programming, Process, Changes, and Catalog in this order
    And Home shows Changes and Catalog below the three areas and above the repository tree
    And Get started opens Context with the README.md and AGENTS.md previews
    And the next links lead through Product, Programming, Process, and Changes to Catalog
    And Changes compares the documents for Spec-less, Spec-first, and Spec-anchored
    And the diagram assigns no path by change type

  @SC0002 @S0001R2
  Scenario: Open an explainer and return home
    Given a reader is on the home page
    When the reader opens an explainer from the menu
    Then the explainer opens under the AIDDbook base path
    When the reader selects the AIDDbook brand
    Then the home page opens

  @SC0003 @S0001R3
  Scenario: A dark theme selection carries to the next page
    Given the home page uses the light theme
    When a reader selects the dark theme and opens Catalog
    Then Catalog uses the dark theme

  @SC0004 @S0001R4
  Scenario: Follow the README references
    Given a reader opens the AIDDbook repository README
    Then the public guide link opens the site
    And the written framework link opens the AIDDbot references on GitHub
    And README.md and AGENTS.md link to the Brief, Blueprint, and Playbook
    And each Markdown template states its purpose in a block quote below the title
    And the Scope section of the Brief links to the roadmap in both example folders
    And each Spec links to its Blueprint from Technical context
    And each Feature identifies its Brief scope in a comment

  @SC0005 @S0001R5
  Scenario: The release command publishes the Pages branch
    Given the site passes verification locally
    When the maintainer runs the release command
    Then the remote gh-pages branch contains the static site
    And the source branch stays checked out
    And the remote main branch stays unchanged

  @SC0006 @S0001R6
  Scenario: The shared menu opens the lab directory
    Given a reader is on an AIDDbook page
    When the reader selects AIDDlabs in the menu
    Then the lab directory opens
    And the AIDDlabs menu link identifies the current page
    And the shared footer links to the AIDDlabs GitHub organization
    And the shared footer links to the AIDDbook GitHub repository

  @SC0007 @S0001R7
  Scenario Outline: The earlier URL opens the related section
    When a reader opens <earlier_url>
    Then <page> opens at <section>

    Examples:
      | earlier_url                                | page       | section              |
      | AIDD-Documentation.html                    | Catalog    | #document-types      |
      | AIDD-Documentation.html#foundation         | Context    | #foundation          |
      | AIDD-Documentation.html#frontmatter        | Catalog    | #frontmatter         |
      | AIDD-Verification.html                     | Changes    | #verification        |
      | AIDD-Verification.html#verification-report | Changes    | #verification-report |
      | AIDD-Foundation.html#foundation            | Context    | #foundation          |
      | AIDD-Project.html                          | Catalog    | #document-types      |
      | AIDD-Change.html#verification              | Changes    | #verification        |
      | AIDD-Workflow.html                         | Process    | #workflow            |

  @SC0008 @S0001R8
  Scenario: The home page tree shows the catalog paths
    Given a reader is on the home page
    When the reader opens the repository layout
    Then the tree shows the 19 distinct paths from the Catalog
    And the root contains README.md, AGENTS.md, ROADMAP.md, ISSUELOG.md, CHANGELOG.md, and docs/
    And the tree has no changes/, .aidd/, or diagrams/ folder
    When the reader collapses a folder
    Then the tree hides that folder's contents

  @SC0009 @S0001R9
  Scenario: Find the document for a change
    When a reader opens the Catalog
    And selects Change as the scope
    Then the results are the Request, Spec, and Feature paths
    When the reader selects Temporary as the evolution
    Then the Request and Spec paths remain
    And the Spec shows only the Temporary Spec-first variant
    When the reader selects Process as the area
    Then only the Temporary Request remains

  @SC0010 @S0001R1 @S0001R8
  Scenario Outline: Open an area
    When a reader opens <area> from Home
    Then the first document is <foundation>
    And the area links to <diagram> and <collection>

    Examples:
      | area        | foundation               | diagram                 | collection |
      | Product     | product.brief.md         | domain.diagram.md       | features/  |
      | Programming | programming.blueprint.md | architecture.diagram.md | specs/     |
      | Process     | process.playbook.md      | workflow.diagram.md     | requests/  |

  @SC0011 @S0001R9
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
      | Process     | Project    | Cumulative | 3     | 0     |
      | Product     | Change     | Temporary  | 1     | 1     |
      | Programming | Change     | Temporary  | 1     | 1     |
      | Programming | Change     | Living     | 1     | 1     |
      | Product     | Change     | Living     | 2     | 1     |
      | Process     | Change     | Temporary  | 1     | 0     |

  @SC0012 @S0001R9
  Scenario: Reset the area filter
    Given the reader filters by Foundation and Product
    Then only product.brief.md appears
    When the reader clears the area filter
    Then the three foundation documents and two entry points appear
    And neither entry point has an area
    When the reader clears all filters
    Then all 19 entries appear once each

  @SC0013 @S0001R1 @S0001R9
  Scenario: Record a finding outside a change
    Given a code review finds a defect without a Request
    When a maintainer follows the Process guide
    Then ISSUELOG.md accepts the finding with an ID, type, status, and applicable references
    And the entry remains in the log after resolution
    And the procedure requires no Report

  @SC0014 @S0001R1
  Scenario: Open an example on GitHub
    Given a reader selects a document in Context or an area guide
    When the reader selects "Example"
    Then the browser opens a new tab or window
    And the original guide stays open
    And GitHub opens the AstroBookings file with the same name and content as the preview

  @SC0015 @S0001R1
  Scenario: Open a shared Spec template
    Given the reader opens the Programming guide
    When the reader selects "Template" for each Spec variant
    Then both links open examples/templates/docs/programming/specs/id.slug.spec.md on GitHub
    And the guide stays open

  @SC0016 @S0001R1
  Scenario: Trace requirements to scenarios
    Given a reader opens Changes from the menu
    Then the Request and Feature diagrams each show zero, one, and multiple Specs
    And the Request examples show low, medium, and high impact in that order
    And the verification diagrams show only Spec and Feature files
    And the verification steps link to the daily log
    And findings from Features, Requests, and Specs lead to one project issue log
