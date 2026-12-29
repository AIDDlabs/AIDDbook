# Product scope: [Features](../../../AGENTS.md#features)
@F0005
Feature: Release
  As the maintainer, I want one command for a release, so that readers always get a version that passed the check.

  @SC0005
  Scenario: One command publishes a release
    Given the owner approved the release
    And main is clean and the changelog has an Unreleased section
    When the maintainer runs the release command with the new version
    Then package.json and the changelog show the version
    And the remote main branch, the gh-pages branch, and the version tag contain the release
    And the command confirms that the public files match the build
    And the source branch stays checked out

  @SC0023
  Scenario: The release command stops before it publishes
    Given the working tree has changes, the version is not new, or a check fails
    When the maintainer runs the release command
    Then the command tells the cause
    And no file, commit, branch, or tag changes

  @SC0024
  Scenario: Continue a release that stopped
    Given a release stopped after its commit
    When the maintainer runs the release command again with the same version
    Then the command completes the missing steps
    And it makes no second release commit
