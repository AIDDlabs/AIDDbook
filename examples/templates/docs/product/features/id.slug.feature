# Product scope: [Brief](../product.brief.md#scope)
# Use the Feature ID from the file name. Remove unused Spec and requirement tags.
@{id} @{spec-id}
Feature: {feature-name}
  As a {role}
  I want {capability}
  So that {benefit}

  # Use a full requirement ID, for example S0001R1.
  @{scenario-id} @{requirement-id}
  Scenario: {scenario-name}
    Given {initial-state}
    When {action}
    Then {observable-result}
