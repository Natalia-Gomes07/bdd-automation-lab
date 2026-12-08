
import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor"
import { faker } from '@faker-js/faker'

import home_page from "../pages/home_page"
import login_page from "../pages/login_page"
import register_user_page from "../pages/register_user_page"

let userEmail
let userPassword

Given("I am on login screen", () => {
    home_page.accessLogin()
})

Given("I fill e-mail", () => {
    login_page.fillEmail('teste@teste.com')
})

Given("I have a registered user", () => {
    const userName = faker.person.firstName()
    userEmail = faker.internet.email()
    userPassword = faker.internet.password({ length: 8})

    home_page.accessRegister()
    register_user_page.fillName(userName)
    register_user_page.fillEmail(userEmail)
    register_user_page.fillPassword(userPassword)
    register_user_page.doRegister()
    register_user_page.checkSuccessMessage(userName)
})

Given("I fill my credentials", () => {
    login_page.fillEmail(userEmail)
    login_page.fillPassword(userPassword)
})

When("I click on Login", () => {
    login_page.doLogin()
})

Then("I see the message {string}", (message) => {
    login_page.checkErrorMessage(message)
})

Then("I see success message", () => {
    login_page.checkSuccessMessage(userEmail)
})