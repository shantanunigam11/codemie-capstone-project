Feature: Calculator basic operations
  Background:
    Given I open the app

  @smoke
  Scenario: User can add two numbers
    When I click "button:text-is('7')"
    When I click "button:text-is('+')"
    When I click "button:text-is('3')"
    When I click "button:text-is('=')"
    Then "#result" should contain text "10"

  @regression
  Scenario: Calculator clear resets the display
    When I click "button:text-is('C')"
    Then "#result" should contain text "0"
