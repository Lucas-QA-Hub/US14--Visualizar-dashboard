class LoginPage {
  acessar() {
    cy.visit("/web/index.php/auth/login");
  }

  preencherUsuario(usuario) {
    cy.get('input[name="username"]').type(usuario);
  }

  preencherSenha(senha) {
    cy.get('input[name="password"]').type(senha);
  }

  clicarLogin() {
    cy.get('button[type="submit"]').click();
  }

  fazerLogin(usuario, senha) {
    this.preencherUsuario(usuario);
    this.preencherSenha(senha);
    this.clicarLogin();
  }

  
}

export default new LoginPage();