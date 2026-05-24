Feature: Dashboard - My Actions e Quick Launch

Scenario: 1 - Verificar redirecionamento de Candidate to Interview
  Given que estou logado no OrangeHRM
  When o usuário clicar em "Candidate to Interview" no widget "My Actions"
  Then o sistema deve redirecionar para o módulo Recruitment
  And a página Recruitment deve estar visível

  Scenario: 2 - Verificar redirecionamento de Candidate to Interview
    Given que estou logado no OrangeHRM
    When o usuário clicar em "Candidate to Interview" no widget "My Actions"
    Then o sistema deve redirecionar para o módulo Recruitment
    And a página Recruitment deve estar visível

  Scenario: 3 - Verificar quick launch Assign Leave
    Given que estou logado no OrangeHRM
    When o usuário clicar em "Assign Leave" no widget "Quick Launch"
    Then o sistema deve redirecionar para a página Assign Leave
    And a página Assign Leave deve estar visível

  Scenario: 4 - Verificar quick launch Leave List
    Given que estou logado no OrangeHRM
    When o usuário clicar em "Leave List" no widget "Quick Launch"
    Then o sistema deve redirecionar para a página Leave List
    And a página Leave List deve estar visível

Scenario: 5 - Verificar quick launch Timesheets
  Given que estou logado no OrangeHRM
  When o usuário clicar em "Timesheets" no widget "Quick Launch"
  Then o sistema deve redirecionar para a página Timesheets
  And a página Timesheets deve estar visível

Scenario: 6 - Verificar quick launch Apply Leave
  Given que estou logado no OrangeHRM
  When o usuário clicar em "Apply Leave" no widget "Quick Launch"
  Then o sistema deve redirecionar para a página Apply Leave
  And a página Apply Leave deve estar visível

Scenario: 7 - Verificar quick launch My Leave
  Given que estou logado no OrangeHRM
  When o usuário clicar em "My Leave" no widget "Quick Launch"
  Then o sistema deve redirecionar para a página My Leave
  And a página My Leave deve estar visível

  Scenario: 8 - Verificar quick launch My Timesheet
  Given que estou logado no OrangeHRM
  When o usuário clicar em "My Timesheet" no widget "Quick Launch"
  Then o sistema deve redirecionar para a página My Timesheet
  And a página My Timesheet deve estar visível

Scenario: 9 - Verificar informações do widget Time at Work
  Given que estou logado no OrangeHRM
  When o widget "Time at Work" for exibido
  Then o sistema deve mostrar as informações de horas trabalhadas