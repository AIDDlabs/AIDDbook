# Product scope: [Features](../../../AGENTS.md#features)
# The profile Full contains Features.
# Name the file with the Feature ID, for example F0001.sign-in.feature. Do not use an ID again.
# If the language is not English, write "# language: {code}" as the first line, for example "# language: es", and use the Gherkin keywords of that language.
# Write each value of a rule here, such as a limit. Other documents link to it, and the code defines it in one place.
# The tests write the value again: a test that reads it from the code cannot find an incorrect value.
# Write or change this file before the code. It stays current after the delivery. A Gherkin tool is not necessary.
@{id}
Feature: {feature-name}
  As a {role}
  I want {capability}
  So that {benefit}

  # A Rule is optional. Use RuleSpeak, for example: A booking must be canceled only if the launch is more than 24 hours away.
  Rule: {subject} must {obligation} only if {condition}

    # A Scenario is one case that proves the Rule. Do not repeat it in a Spec. Its ID is unique in the project, for example SC0001.
    @{scenario-id}
    Scenario: {scenario-name}
      Given {initial-state}
      When {action}
      Then {observable-result}
