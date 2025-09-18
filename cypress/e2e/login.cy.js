import LoginPage from "../pages/loginPage"
import DashboardPage from "../pages/dashboardPage"

describe("Login Tests", () => {

  const loginPage = new LoginPage()
  const dashboardPage = new DashboardPage()

  it("Valid Login", () => {

    loginPage.visit()
    loginPage.login("Admin", "admin123")

    dashboardPage.verifyDashboard()
  })

  it("Invalid Login", () => {

    loginPage.visit()
    loginPage.login("Admin", "wrongpassword")

    cy.contains("Invalid credentials").should("be.visible")
  })

})



