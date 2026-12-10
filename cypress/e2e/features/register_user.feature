Feature: Register User
    Eu como cliente
    Quero me cadastrar na aplicação 
    Para fazer um pedido de compra

    Background: Access register screen
        Given I am on register screen

    Scenario: Campo nome vazio
        When I click on Register
        Then I see the message "O campo nome deve ser prenchido" on register

    Scenario: Campo e-mail vazio
        And I fill name
        When I click on Register
        Then I see the message "O campo e-mail deve ser prenchido corretamente" on register

    Scenario: Campo e-mail inválido
        And I fill name
        And I fill invalid e-mail
        When I click on Register
        Then I see the message "O campo e-mail deve ser prenchido corretamente" on register

    Scenario: Campo senha vazia
        And I fill name
        And I fill e-mail "teste@teste.com"
        When I click on Register
        Then I see the message "O campo senha deve ter pelo menos 6 dígitos" on register

    Scenario: Campo senha inválida
        And I fill name
        And I fill e-mail "teste@teste.com"
        And I fill password "123"
        When I click on Register
        Then I see the message "O campo senha deve ter pelo menos 6 dígitos" on register

    Scenario: Cadastro de usuário com sucesso
        And I fill in my registration data
        When I click on Register
        Then I see success message on register