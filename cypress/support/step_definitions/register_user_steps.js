import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor"
import register_user_page from "../pages/register_user_page"
import home_page from "../pages/home_page"

Given("I am on register screen", () => {
   home_page.accessRegister()    
})

Given("I fill my datas of register", () => {
   register_user_page.fillName('Usuário Teste')
   register_user_page.fillEmail("teste@teste.com")
   register_user_page.fillPassword("123456")
})

When("I click on Register", () => {
    register_user_page.doRegister()
})

When("I fill name", () => {
    register_user_page.fillName('Usuário Teste')
})

When("I fill invalid e-mail", () => {
    register_user_page.fillEmail("invalidEmail")
})

When("I fill e-mail {string}", (email) => {
    register_user_page.fillEmail(email)
})

When("I fill password {string}", (password) => {
    register_user_page.fillPassword(password)
})

Then("I see the message {string} on register", (message) => {
    register_user_page.checkErrorMessage(message)
})

Then("I see success message on register", () => {
    register_user_page.checkSuccessMessage('Usuário Teste')
})

