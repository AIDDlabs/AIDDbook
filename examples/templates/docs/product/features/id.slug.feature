# Product scope: [Brief](../product.brief.md#scope)
# Name the file with the Feature ID, for example F0001.sign-in.feature. Do not use an ID again.
# Add the Spec ID as a second tag only if a Spec exists.
@{id} @{spec-id}
Feature: {feature-name}
  As a {role}
  I want {capability}
  So that {benefit}

  # Each Scenario is part of the behavior contract. Its ID is unique in the project, for example SC0001.
  @{scenario-id}
  Scenario: {scenario-name}
    Given {initial-state}
    When {action}
    Then {observable-result}
