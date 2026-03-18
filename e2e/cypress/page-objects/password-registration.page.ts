const API_URL = 'https://zbra-frontend-challenge.azurewebsites.net/api/PasswordValidation';

export class PasswordRegistrationPage {
  visit(): void {
    cy.visit('/');
  }

  getTitle(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="form-title"]');
  }

  getForm(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="registration-form"]');
  }

  getNameInput(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="name-input"]');
  }

  getEmailInput(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="email-input"]');
  }

  getPasswordInput(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="password-input"]');
  }

  getNameError(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="name-error"]');
  }

  getEmailError(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="email-error"]');
  }

  getPasswordError(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="password-error"]');
  }

  getChecklistOutput(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="checklist-output"]');
  }

  getChecklistItems(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="checklist-item"]');
  }

  getPassingChecklistItems(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="checklist-item"].checklist__item--pass');
  }

  getFailingChecklistItems(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="checklist-item"].checklist__item--fail');
  }

  getSubmitButton(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="submit-button"]');
  }

  getSuccessMessage(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="success-message"]');
  }

  getErrorMessage(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="error-message"]');
  }

  getSubmissionLiveRegion(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="submission-status"]');
  }

  typeName(value: string): void {
    this.getNameInput().type(value);
  }

  typeEmail(value: string): void {
    this.getEmailInput().type(value);
  }

  typePassword(value: string): void {
    this.getPasswordInput().type(value);
  }

  clearPassword(): void {
    this.getPasswordInput().clear();
  }

  clearEmail(): void {
    this.getEmailInput().clear();
  }

  submitForm(): void {
    this.getSubmitButton().click();
  }

  fillValidForm(name = 'João Silva', email = 'joao@zbra.com.br', password = '222222'): void {
    this.typeName(name);
    this.typeEmail(email);
    this.typePassword(password);
  }

  interceptApiSuccess(): void {
    cy.intercept('POST', API_URL, { statusCode: 201, body: '' }).as('submitPassword');
  }

  interceptApiError500(): void {
    cy.intercept('POST', API_URL, { statusCode: 500, body: {} }).as('submitPassword');
  }

  interceptApiOffline(): void {
    cy.intercept('POST', API_URL, { forceNetworkError: true }).as('submitPassword');
  }

  interceptApiSlow(delayMs = 3000): void {
    cy.intercept('POST', API_URL, req => {
      req.reply({ delay: delayMs, statusCode: 201, body: '' });
    }).as('submitPassword');
  }

  waitForApiCall(): Cypress.Chainable {
    return cy.wait('@submitPassword');
  }
}
