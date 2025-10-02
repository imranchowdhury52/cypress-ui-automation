class LoginPage {

  visit() {
    cy.visit("/")
  }

  enterUsername(username) {
    cy.get('input[name="username"]').type(username)
  }

  enterPassword(password) {
    cy.get('input[name="password"]').type(password)
  }

  clickLogin() {
    cy.get('.orangehrm-login-button').click()
  }

  login(username, password) {
    this.enterUsername(username)
    this.enterPassword(password)
    this.clickLogin()
  }
}

export default LoginPage
