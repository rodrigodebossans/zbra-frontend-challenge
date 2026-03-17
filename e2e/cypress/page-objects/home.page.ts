export class HomePage {
  visit(): void {
    cy.visit('/');
  }

  getHeading(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get<HTMLElement>('h1');
  }

  getWelcomeMessage(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get<HTMLElement>('p').contains('Congratulations');
  }

  getPillGroup(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('.pill-group');
  }

  getPills(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('.pill');
  }

  getPillByTitle(title: string): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('.pill').filter(`:contains("${title}")`);
  }

  getAngularLogo(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('.angular-logo');
  }

  getSocialLinks(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('.social-links');
  }
}