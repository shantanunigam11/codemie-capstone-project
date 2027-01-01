Feature: Calculator basic operations
  Background:
    Given I open the app

  @smoke
  Scenario: Add two numbers using the calculator UI
    When I click "button:text-is('7')"
    When I click "button:text-is('+')"
    When I click "button:text-is('5')"
    When I click "button:text-is('=')"
    Then "#display" should have value "12"

  @regression
  Scenario: Clear the calculator display
    When I click "button:text-is('C')"
    Then "#display" should have value "0"