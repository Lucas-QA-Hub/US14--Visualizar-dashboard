import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import LoginPage from "../../pages/LoginPage";
import DashboardPage from "../../pages/DashboardPage";

Given("que estou na página de login", () => {
  LoginPage.acessar();
});

Given("que estou logado no OrangeHRM", () => {
  LoginPage.acessar();
  LoginPage.fazerLogin("Admin", "admin123");
  DashboardPage.validarDashboard();
});

When(
  "faço login com usuário {string} e senha {string}",
  (usuario, senha) => {
    LoginPage.fazerLogin(usuario, senha);
  }
);

When(
  'o usuário clicar em {string} no widget "My Actions"',
  () => {
    DashboardPage.clicarAcaoMyActions();
  }
);

When(
  'o usuário clicar em {string} no widget "Quick Launch"',
  (acao) => {
    DashboardPage.clicarQuickLaunch(acao);
  }
);

Then("devo visualizar o Dashboard", () => {
  DashboardPage.validarDashboard();
});

Then("o sistema deve redirecionar para a página de Self Review", () => {
  DashboardPage.validarRedirecionamentoSelfReview();
});

Then("a página Performance deve estar visível", () => {
  DashboardPage.validarPaginaPerformanceVisivel();
});

Then("o sistema deve redirecionar para o módulo Recruitment", () => {
  DashboardPage.validarRedirecionamentoRecruitment();
});

Then("a página Recruitment deve estar visível", () => {
  DashboardPage.validarPaginaRecruitmentVisivel();
});

Then("o sistema deve redirecionar para a página Assign Leave", () => {
  DashboardPage.validarRedirecionamentoAssignLeave();
});

Then("a página Assign Leave deve estar visível", () => {
  DashboardPage.validarPaginaAssignLeaveVisivel();
});

Then("o sistema deve redirecionar para a página Leave List", () => {
  DashboardPage.validarRedirecionamentoLeaveList();
});

Then("a página Leave List deve estar visível", () => {
  DashboardPage.validarPaginaLeaveListVisivel();
});

Then("o sistema deve redirecionar para a página Timesheets", () => {
  DashboardPage.validarRedirecionamentoTimesheets();
});

Then("a página Timesheets deve estar visível", () => {
  DashboardPage.validarPaginaTimesheetsVisivel();
});

Then("o sistema deve redirecionar para a página Apply Leave", () => {
  DashboardPage.validarRedirecionamentoApplyLeave();
});

Then("a página Apply Leave deve estar visível", () => {
  DashboardPage.validarPaginaApplyLeaveVisivel();
});

Then("o sistema deve redirecionar para a página My Leave", () => {
  DashboardPage.validarRedirecionamentoMyLeave();
});

Then("a página My Leave deve estar visível", () => {
  DashboardPage.validarPaginaMyLeaveVisivel();
});

When('o widget "Time at Work" for exibido', () => {
  DashboardPage.validarWidgetTimeAtWorkVisivel();
});

Then("o sistema deve redirecionar para a página My Timesheet", () => {
  DashboardPage.validarRedirecionamentoMyTimesheet();
});

Then("a página My Timesheet deve estar visível", () => {
  DashboardPage.validarPaginaMyTimesheetVisivel();
});

Then("o sistema deve mostrar as informações de horas trabalhadas", () => {
  DashboardPage.validarHorasTrabalhadas();
  DashboardPage.validarPunchInOut();
});