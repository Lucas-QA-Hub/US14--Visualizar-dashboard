Feature: Login no OrangeHRM

  Scenario: Login com credenciais válidas
    Given que estou na página de login
    When faço login com usuário "Admin" e senha "admin123"
    Then devo visualizar o Dashboard
