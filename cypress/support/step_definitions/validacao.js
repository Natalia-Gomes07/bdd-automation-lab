const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");

Given("que o ambiente está configurado", () => {
    cy.log("Ambiente configurado");
});

When("executo um cenário BDD", () => {
    cy.log("Cenário em execução");
});

Then("a integração deve funcionar", () => {
    expect(true).to.equal(false);
});