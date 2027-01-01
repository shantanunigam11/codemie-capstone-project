Feature: Calculator basic operations

  Background:
    Given I open the app

  @smoke
  Scenario: Add two numbers
    When I click "button:text-is('7')"
    When I click "button:text-is('+')"
    When I click "button:text-is('8')"
    When I click "button:text-is('=')"
    Then "[data-testid='calculator-display']" should contain text "15"

  @regression
  Scenario: Show error on divide by zero
    When I click "button:text-is('8')"
    When I click "button:text-is('÷')"
    When I click "button:text-is('0')"
    When I click "button:text-is('=')"
    Then "[data-testid='calculator-message']" should contain text "Cannot divide by zero."
