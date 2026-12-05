/// <reference types="cypress" />
// // Pruebas del footer de la aplicación

describe('Visualización de nombres en el footer', () => {
    beforeEach(() => {
        cy.visit('/')
            // .wait(4000); // esperar para que lapágina se renderice completmente si la conexión es lenta
    });

    it('Se muestran los nombres de los miembros del equipo', () => {
        cy.get('footer').should('exist');
        cy.get('footer').should('contain.text', 'Mikel Azkoiti Adrados');
        cy.get('footer').should('contain.text', 'Hector Martinez Pantoja');
        cy.get('footer').should('contain.text', 'Jose Antonio Diaz Garcia');
    });
});