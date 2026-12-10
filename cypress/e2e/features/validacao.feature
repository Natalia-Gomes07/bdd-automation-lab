Feature: Validar ambiente BDD

  Scenario: Verificar integração com Cypress
    Given the environment is configured
    When I execute a BDD scenario
    Then the integration should work