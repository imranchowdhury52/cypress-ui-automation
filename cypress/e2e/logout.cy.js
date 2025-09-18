import LoginPage from "../pages/loginPage"
import DashboardPage from "../pages/dashboardPage"

describe("Logout Test", () => {

  const loginPage = new LoginPage()
  const dashboardPage = new DashboardPage()

  it("User logs out successfully", () => {

    loginPage.visit()
    loginPage.login("Admin", "admin123")

    dashboardPage.verifyDashboard()

    dashboardPage.openUserMenu()
    dashboardPage.clickLogout()

    cy.url().should("include", "login")
  })

})
