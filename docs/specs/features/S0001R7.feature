@S0001R7
Feature: Open guide content from an earlier URL
  Scenario Outline: SC1 The earlier URL opens the related section
    When a reader opens <earlier_url>
    Then <page> opens at <section>

    Examples:
      | earlier_url                                | page       | section              |
      | AIDD-Documentation.html                    | Catalog    | #document-types      |
      | AIDD-Documentation.html#foundation         | Foundation | #foundation          |
      | AIDD-Documentation.html#frontmatter        | Catalog    | #frontmatter         |
      | AIDD-Verification.html                     | Change     | #verification        |
      | AIDD-Verification.html#verification-report | Change     | #verification-report |
