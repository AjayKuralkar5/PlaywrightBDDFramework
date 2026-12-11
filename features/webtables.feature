@UI @WebTables
Feature: DemoQA Web Tables Testing

  Scenario: Fetch and validate web table records

    Given User opens DemoQA Web Tables page

    When User fetches all web table records

    Then Web table should contain 3 records

    And Web table should contain employee "Cierra" "Vega" in department "Insurance"