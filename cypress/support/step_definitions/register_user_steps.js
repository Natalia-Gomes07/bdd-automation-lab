import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor"
import { faker } from '@faker-js/faker'

import register_user_page from "../pages/register_user_page"
import home_page from "../pages/home_page"

// Dados de teste compartilhados entre os steps
let userName

Given("I am on register screen", () => {
   home_page.accessRegister()    
})

Given("I fill in my registration data", () => {
    userName = faker.person.firstName()

    register_user_page.fillName(userName)
    register_user_page.fillEmail(faker.internet.email())
    register_user_page.fillPassword(faker.internet.password({ length: 8 }))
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
    register_user_page.checkSuccessMessage(userName)
})

