/// <reference types="Cypress" />
import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("el usuario navega a la sección about", () => {
  cy.visit("/about");
});

Then("debería ver un carousel con las imágenes de los compañeros", () => {
  cy.get('[data-testid="about-carousel"]').should("be.visible");
  cy.get('[data-testid="carousel-item"]').should("have.length.greaterThan", 1);
});

Then("debería ver un texto con el nombre de cada uno", () => {
  cy.get('[data-testid="carousel-item"]').each(($item) => {
    cy.wrap($item)
      .find('[data-testid="member-name"]')
      .should("exist")
      .invoke("text")
      .should("not.be.empty");
  });
});

Then("debería ver una descripción sobre cada uno", () => {
  cy.get('[data-testid="carousel-item"]').each(($item) => {
    cy.wrap($item)
      .find('[data-testid="member-description"]')
      .should("exist")
      .invoke("text")
      .should("not.be.empty");
  });
});

Then("debería ver una imagen de cada uno", () => {
  cy.get('[data-testid="carousel-item"]').each(($item) => {
    cy.wrap($item)
      .find('[data-testid="member-image"]')
      .should("exist")
      .and(($img) => {
        expect($img.attr("src")).to.not.be.empty;
        expect($img.prop("complete")).to.be.true;
        expect($img.prop("naturalWidth")).to.be.greaterThan(0);
      });
  });
});