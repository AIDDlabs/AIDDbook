# Product scope: [Features](../../../AGENTS.md#features)
@F0006
Feature: Changes guide
  Readers learn when a change needs a Spec, and what the Spec and the Feature do in each step.

  @SC0020
  Scenario: Know when a change needs a Spec
    Given a reader opens Changes from the menu
    Then the page asks one question: when does a change need a Spec?
    And it tells that most changes do not need one
    And it shows two reasons to write a Spec: the change does not fit in the conversation, or a person must approve it before the work
    And it tells that the agent proposes the answer and the user can correct it

  @SC0034
  Scenario: Know the two documents of a change
    Given a reader opens Changes from the menu
    Then the first section tells that the Spec is what changes now, and the Feature is how the product must behave
    And it tells that the Spec is temporary, and the Feature stays
    And it tells how the two documents are related, and its cards select the preview below them

  @SC0026
  Scenario: Approve a change before the code
    Given a reader opens Changes from the menu
    Then it tells what draft, approved, and done mean, and names no role
    And it tells that no work starts in draft
    And it tells that the approval of a Spec includes the Scenarios that the Spec names
    And a link opens the Spec preview on the same page

  @SC0027
  Scenario: Know which document stays after the delivery
    Given a reader opens Changes from the menu
    Then the page shows the Spec and the Feature in the four steps of the subsection Lifecycle: Agree, Develop, Verify, and Deliver
    And the Feature changes before the work
    And the Spec closes after verification, to archive or delete
    And the Feature stays current, to find regressions

  @SC0028
  Scenario: Specify behavior without a Feature
    Given a reader opens Changes from the menu
    Then the page tells that the Spec starts with the profile Standard, and the Feature with the profile Full
    And it tells that Features are recommended
    And it tells to write the behavior in EARS in the Spec if there is no Feature
    And it tells that this Spec stays as the living document
