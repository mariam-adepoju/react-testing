/// <reference types="cypress" />
describe("User Dashboard E2E", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173"); // adjust to your dev URL
  });

  it("increments counter, adds user, and displays fetched data", () => {
    // Counter starts at 0
    cy.get("[data-testid='count']").should("have.text", "0");

    // Increment counter
    cy.contains("Increment").click();
    cy.get("[data-testid='count']").should("have.text", "1");

    // Add user
    cy.get("input[placeholder='Enter name']").type("Jane Doe");
    cy.contains("Add").click();
    cy.contains("Jane Doe").should("exist");

    // Wait for fetched user
    cy.contains("Patricia Lebsack").should("exist");
    cy.contains("Julianne.OConner@kory.org").should("exist");
  });
});
