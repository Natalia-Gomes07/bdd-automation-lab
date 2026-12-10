import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor"

Given("the environment is configured", () => {
    cy.log("Ambiente configurado")
})

When("I execute a BDD scenario", () => {
    cy.log("Cenário em execução")
})

Then("the integration should work", () => {
    expect(true).to.equal(true)
})