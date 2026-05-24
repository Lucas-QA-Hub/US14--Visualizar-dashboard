class DashboardPage {
  validarDashboard() {
    cy.url().should("include", "/dashboard");
    cy.contains("Dashboard").should("be.visible");
  }

clicarAcaoMyActions() {
  cy.get(".orangehrm-todo-list-item")
    .first()
    .should("be.visible")
    .click();
}

  clicarQuickLaunch(acao) {
    cy.contains(".orangehrm-quick-launch-heading", acao)
      .should("be.visible")
      .parents(".orangehrm-quick-launch-card")
      .click();
  }

  validarRedirecionamentoSelfReview() {
    cy.url().should("include", "/performance");
  }

  validarPaginaPerformanceVisivel() {
    cy.contains("Performance").should("be.visible");
  }

  validarRedirecionamentoRecruitment() {
    cy.url().should("include", "/recruitment");
  }

  validarPaginaRecruitmentVisivel() {
    cy.contains("Recruitment").should("be.visible");
  }

  validarRedirecionamentoAssignLeave() {
    cy.url().should("include", "/leave/assignLeave");
  }

  validarPaginaAssignLeaveVisivel() {
    cy.contains("Assign Leave").should("be.visible");
    cy.get("form").should("be.visible");
  }

  validarRedirecionamentoLeaveList() {
    cy.url().should("include", "/leave/viewLeaveList");
  }

  validarPaginaLeaveListVisivel() {
    cy.contains("Leave List").should("be.visible");
    cy.get("form").should("be.visible");
  }

  validarRedirecionamentoTimesheets() {
  cy.url().should("include", "/time/viewEmployeeTimesheet");
}

validarPaginaTimesheetsVisivel() {
  cy.contains("Timesheet").should("be.visible");
}

validarRedirecionamentoApplyLeave() {
  cy.url().should("include", "/leave/applyLeave");
}

validarPaginaApplyLeaveVisivel() {
  cy.contains("Apply Leave").should("be.visible");
  cy.get("form").should("be.visible");
}

validarRedirecionamentoMyLeave() {
  cy.url().should("include", "/leave/viewMyLeaveList");
}

validarPaginaMyLeaveVisivel() {
  cy.contains("My Leave").should("be.visible");
  cy.get("form").should("be.visible");
}

validarRedirecionamentoMyTimesheet() {
  cy.url().should("include", "/time/viewMyTimesheet");
}

validarPaginaMyTimesheetVisivel() {
  cy.contains("Timesheet").should("be.visible");
  cy.get("form").should("be.visible");
}

validarWidgetTimeAtWorkVisivel() {
  cy.contains("Time at Work").should("be.visible");
}

validarHorasTrabalhadas() {
  cy.contains("Today").should("be.visible");
}

validarPunchInOut() {
  cy.get(".oxd-icon-button")
    .should("exist");
}
}

export default new DashboardPage();