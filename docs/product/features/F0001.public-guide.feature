# Product scope: [Features](../../../AGENTS.md#features)
@F0001
Feature: Public guide

  @SC0001
  Scenario: The project URL shows the home directory
    When a reader opens the AIDDbook project URL
    Then Home and the shared menu link to Foundation, Changes, Tracking, and Catalog in this order
    And the next links lead from Foundation through Changes and Tracking to Catalog
    And the repository layout links to examples/templates/ and examples/AstroBookings/

  @SC0031
  Scenario: Learn what AIDD is
    When a reader opens Home
    Then it tells that AIDD has 9 documents, three profiles, and one way to make changes
    And it tells the purpose of Foundation, Changes, and Tracking

  @SC0032
  Scenario: Adopt AIDD from the home page
    Given a reader is on the home page
    When the reader copies the adoption prompt
    Then the clipboard contains the prompt of the repository README
    And the page confirms the copy
    And the reader can select the prompt without JavaScript

  @SC0038
  Scenario: Start a new project from AIDDbase
    Given a reader wants to start a new project
    When the reader follows the link to AIDDbase from the home page or the README
    Then GitHub offers to create a repository from the template
    And the new repository contains the 9 templates, and no other file

  @SC0045
  Scenario: Understand AIDDbase without other help
    Given a reader knows nothing about AIDD
    When the reader opens the AIDDbase repository on GitHub
    Then the page tells what AIDDbase is, and gives one prompt for a new or an existing project
    And it tells what the agent does, and that it changes nothing before the approval
    And it has no text in braces outside the template of README.md, except one example
    And it does not tell how to update from an earlier version

  @SC0046
  Scenario: Adopt AIDD in a project that has a CLAUDE.md
    Given a project has a CLAUDE.md, and no AGENTS.md
    When a user gives the adoption prompt to an agent
    Then the plan connects CLAUDE.md to AGENTS.md
    And the agent does not create a CLAUDE.md in a project that does not have one

  @SC0039
  Scenario: Select a profile
    When a reader opens Home
    Then it shows the profiles Lite, Standard, and Full in this order
    And Lite has README.md, AGENTS.md, and STATUS.md
    And Standard adds ROADMAP.md and specs/
    And Full adds MANUAL.md, FINDINGS.md, CHANGELOG.md, and docs/
    And it tells that a profile is for a project with software or without it
    And each profile links to an example

  @SC0040
  Scenario: Adopt a profile
    Given a project has no AIDD documents
    When a user gives the adoption prompt to an agent, and names no profile
    Then the agent shows one plan, with the smallest profile that is sufficient and the language, and waits for the answer
    And the project contains only documents of the selected profile
    And AGENTS.md tells the profile

  @SC0041
  Scenario: Go to a higher profile
    Given a project uses the profile Lite
    When the user approves the profile Standard
    Then the goal in the note of NEXT is the first goal of ROADMAP.md
    And README.md, AGENTS.md, and STATUS.md keep their names and their content

  @SC0047
  Scenario: Report a problem or an improvement
    Given a user or an agent finds a problem, or a possible improvement, in AIDD
    When the user reads the README of AIDDbase or of AIDDbook
    Then a link opens a new issue in AIDDbook
    And an agent opens an issue only if the user approves its text
    And the issue contains no data of the project of the user

  @SC0002
  Scenario: Open an explainer and return home
    Given a reader is on the home page
    When the reader opens an explainer from the menu
    Then the explainer opens under the AIDDbook base path
    When the reader selects the AIDDbook brand
    Then the home page opens

  @SC0003
  Scenario: A dark theme selection carries to the next page
    Given the home page uses the light theme
    When a reader selects the dark theme and opens Catalog
    Then Catalog uses the dark theme

  @SC0006
  Scenario: The shared menu opens the lab directory
    Given a reader is on an AIDDbook page
    When the reader selects AIDDlabs in the menu
    Then the lab directory opens
    And the AIDDlabs menu link identifies the current page
    And the shared footer links to the AIDDlabs GitHub organization
    And the shared footer links to the AIDDbook GitHub repository

  @SC0017
  Scenario: The shared footer shows the version
    Given the package.json version is 0.9.9
    When a reader opens any AIDDbook page
    Then the shared footer shows "v0.9.9"
    And the version links to the AIDDbook changelog

  @SC0019
  Scenario: An agent finds the adoption sources in llms.txt
    When an agent opens llms.txt under the AIDDbook base path
    Then the file starts with the AIDDbook heading and a "> " summary
    And the first section links to the templates README
    And each link leads to a repository file or a guide page

  @SC0007
  Scenario Outline: The earlier URL opens the related section
    When a reader opens <earlier_url>
    Then <page> opens at <section>

    Examples:
      | earlier_url                                | page       | section              |
      | AIDD-Context.html                          | Foundation | #foundation          |
      | AIDD-Context.html#agents                   | Foundation | #agents              |
      | AIDD-Product.html                          | Foundation | #product             |
      | AIDD-Product.html#features                 | Changes    | #features            |
      | AIDD-Product.html#roadmap                  | Tracking   | #roadmap             |
      | AIDD-Product.html#glossary                 | Catalog    | #optional            |
      | AIDD-Programming.html                      | Foundation | #programming         |
      | AIDD-Programming.html#specs                | Changes    | #specs               |
      | AIDD-Programming.html#adr                  | Foundation | #programming         |
      | AIDD-Process.html                          | Foundation | #process             |
      | AIDD-Foundation.html#brief                 | Foundation | #product             |
      | AIDD-Foundation.html#blueprint             | Foundation | #programming         |
      | AIDD-Foundation.html#playbook              | Foundation | #process             |
      | AIDD-Foundation.html#documents             | Foundation | #size                |
      | AIDD-Process.html#session                  | Tracking   | #status              |
      | AIDD-Process.html#findings                 | Tracking   | #findings            |
      | AIDD-Process.html#changelog                | Tracking   | #changelog           |
      | AIDD-Change.html#agent-needs               | Foundation | #agents              |
      | AIDD-Tracking.html#session                 | Tracking   | #status              |
      | AIDD-Tracking.html#board                   | Tracking   | #status              |
      | AIDD-Workflow.html                         | Tracking   | #status              |
      | AIDD-Documentation.html                    | Catalog    | #document-types      |
      | AIDD-Documentation.html#foundation         | Foundation | #foundation          |
      | AIDD-Documentation.html#frontmatter        | Catalog    | #document-types      |
      | AIDD-Verification.html                     | Changes    | #living-document     |
      | AIDD-Verification.html#verification-report | Tracking   | #status              |
      | AIDD-Project.html                          | Catalog    | #document-types      |
