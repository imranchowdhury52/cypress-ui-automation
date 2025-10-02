class DashboardPage {

  verifyDashboard() {
    cy.contains("h6", "Dashboard").should("be.visible")
  }

  openUserMenu() {
    cy.get('.oxd-userdropdown-tab').click()
  }

  clickLogout() {
    cy.contains("Logout").click()
  }
}

export default DashboardPage
