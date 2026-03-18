import { PasswordRegistrationPage } from '../page-objects/password-registration.page';

describe('Password Registration Form', () => {
  const page = new PasswordRegistrationPage();

  beforeEach(() => {
    page.visit();
  });

  describe('initial page state', () => {
    it('should render the title "Valide sua senha"', () => {
      page.getTitle().should('be.visible').and('have.text', 'Valide sua senha');
    });

    it('should render all three form fields', () => {
      page.getNameInput().should('exist');
      page.getEmailInput().should('exist');
      page.getPasswordInput().should('exist');
    });

    it('should disable the submit button when the form is empty', () => {
      page.getSubmitButton().should('be.disabled');
    });

    it('should not show field errors before any interaction', () => {
      cy.get('[data-cy="name-error"]').should('not.exist');
      cy.get('[data-cy="email-error"]').should('not.exist');
      cy.get('[data-cy="password-error"]').should('not.exist');
    });

    it('should not show the checklist before typing in the password field', () => {
      page.getChecklistItems().should('not.exist');
    });

    it('should not show success or submission error messages', () => {
      page.getSuccessMessage().should('not.exist');
      page.getErrorMessage().should('not.exist');
    });
  });

  describe('name field', () => {
    it('should show "Nome é obrigatório" error when focused and blurred empty', () => {
      page.getNameInput().focus().blur();
      page.getNameError().should('be.visible').and('have.text', 'Nome é obrigatório');
    });

    it('should not show an error before the field is touched', () => {
      cy.get('[data-cy="name-error"]').should('not.exist');
    });

    it('should hide the error after the field is filled', () => {
      page.getNameInput().focus().blur();
      page.getNameError().should('exist');
      page.typeName('João Silva');
      cy.get('[data-cy="name-error"]').should('not.exist');
    });
  });

  describe('email field', () => {
    it('should show "E-mail é obrigatório" error when focused and blurred empty', () => {
      page.getEmailInput().focus().blur();
      page.getEmailError().should('be.visible').and('have.text', 'E-mail é obrigatório');
    });

    it('should show "Informe um e-mail válido" for a malformed email', () => {
      page.typeEmail('nao-e-email');
      page.getEmailInput().blur();
      page.getEmailError().should('be.visible').and('have.text', 'Informe um e-mail válido');
    });

    it('should not show an error before the field is touched', () => {
      cy.get('[data-cy="email-error"]').should('not.exist');
    });

    it('should hide the error after a valid email is entered', () => {
      page.typeEmail('invalido');
      page.getEmailInput().blur();
      page.getEmailError().should('exist');
      page.clearEmail();
      page.typeEmail('joao@zbra.com.br');
      cy.get('[data-cy="email-error"]').should('not.exist');
    });
  });

  describe('password field and validation checklist', () => {
    it('should display 4 rules when any value is typed', () => {
      page.typePassword('1');
      page.getChecklistItems().should('have.length', 4);
    });

    it('should display the correct messages for all 4 rules', () => {
      page.typePassword('1');
      page
        .getChecklistItems()
        .eq(0)
        .should('contain.text', 'Deve ter exatamente 6 dígitos numéricos');
      page.getChecklistItems().eq(1).should('contain.text', 'Deve estar entre 184759 e 856920');
      page
        .getChecklistItems()
        .eq(2)
        .should('contain.text', 'Deve conter dois dígitos adjacentes iguais');
      page
        .getChecklistItems()
        .eq(3)
        .should('contain.text', 'Os dígitos não devem decrescer da esquerda para a direita');
    });

    it('6-digit rule: should fail for a short password (12345)', () => {
      page.typePassword('12345');
      page.getChecklistItems().eq(0).should('have.class', 'checklist__item--fail');
    });

    it('6-digit rule: should pass for exactly 6 digits (222222)', () => {
      page.typePassword('222222');
      page.getChecklistItems().eq(0).should('have.class', 'checklist__item--pass');
    });

    it('range rule: should pass for 222222', () => {
      page.typePassword('222222');
      page.getChecklistItems().eq(1).should('have.class', 'checklist__item--pass');
    });

    it('adjacent equal rule: should pass for 222222', () => {
      page.typePassword('222222');
      page.getChecklistItems().eq(2).should('have.class', 'checklist__item--pass');
    });

    it('non-decreasing rule: should pass for 222222', () => {
      page.typePassword('222222');
      page.getChecklistItems().eq(3).should('have.class', 'checklist__item--pass');
    });

    it('should mark all 4 rules as passing for 222222', () => {
      page.typePassword('222222');
      page.getPassingChecklistItems().should('have.length', 4);
      page.getFailingChecklistItems().should('have.length', 0);
    });

    it('adjacent equal rule: should fail for 123456', () => {
      page.typePassword('123456');
      page.getChecklistItems().eq(2).should('have.class', 'checklist__item--fail');
    });

    it('non-decreasing rule: should fail for 654321', () => {
      page.typePassword('654321');
      page.getChecklistItems().eq(3).should('have.class', 'checklist__item--fail');
    });

    it('should update the checklist in real time when the password changes', () => {
      page.typePassword('12345');
      page.getPassingChecklistItems().should('have.length.lessThan', 4);
      page.clearPassword();
      page.typePassword('222222');
      page.getPassingChecklistItems().should('have.length', 4);
    });

    it('should show "Senha é obrigatória" when focused and blurred empty', () => {
      page.getPasswordInput().focus().blur();
      page.getPasswordError().should('be.visible').and('have.text', 'Senha é obrigatória');
    });

    it('should have maxlength="6" on the password field', () => {
      page.getPasswordInput().should('have.attr', 'maxlength', '6');
    });

    it('should have inputmode="numeric" on the password field', () => {
      page.getPasswordInput().should('have.attr', 'inputmode', 'numeric');
    });
  });

  describe('submit button enable/disable', () => {
    it('should be disabled with an incomplete form', () => {
      page.typeName('João Silva');
      page.getSubmitButton().should('be.disabled');
    });

    it('should be disabled with an invalid email', () => {
      page.typeName('João Silva');
      page.typeEmail('nao-e-email');
      page.typePassword('222222');
      page.getSubmitButton().should('be.disabled');
    });

    it('should be disabled with a password shorter than 6 digits', () => {
      page.typeName('João Silva');
      page.typeEmail('joao@zbra.com.br');
      page.typePassword('1234');
      page.getSubmitButton().should('be.disabled');
    });

    it('should be disabled with a password that fails business rules (654321)', () => {
      page.typeName('João Silva');
      page.typeEmail('joao@zbra.com.br');
      page.typePassword('654321');
      page.getSubmitButton().should('be.disabled');
    });

    it('should be enabled when the form is valid (222222)', () => {
      page.fillValidForm();
      page.getSubmitButton().should('not.be.disabled');
    });
  });

  describe('successful submission', () => {
    beforeEach(() => {
      page.interceptApiSuccess();
      page.fillValidForm();
    });

    it('should call the POST API with the correct payload', () => {
      page.submitForm();
      page.waitForApiCall().its('request.body').should('deep.equal', {
        name: 'João Silva',
        email: 'joao@zbra.com.br',
        password: '222222',
      });
    });

    it('should display "Resultado enviado com sucesso!" after HTTP 201', () => {
      page.submitForm();
      page.waitForApiCall();
      page
        .getSuccessMessage()
        .should('be.visible')
        .and('have.text', ' Resultado enviado com sucesso! ');
    });

    it('should not display an error message after a successful submission', () => {
      page.submitForm();
      page.waitForApiCall();
      page.getErrorMessage().should('not.exist');
    });

    it('should show "Enviando..." in the button during a slow request', () => {
      page.interceptApiSlow(3000);
      page.submitForm();
      page.getSubmitButton().should('contain.text', 'Enviando...');
      page.waitForApiCall();
    });

    it('should disable form inputs during loading', () => {
      page.interceptApiSlow(3000);
      page.submitForm();
      page.getNameInput().should('be.disabled');
      page.getEmailInput().should('be.disabled');
      page.getPasswordInput().should('be.disabled');
      page.waitForApiCall();
    });

    it('should set aria-busy="true" on the form during loading', () => {
      page.interceptApiSlow(3000);
      page.submitForm();
      page.getForm().should('have.attr', 'aria-busy', 'true');
      page.waitForApiCall();
    });
  });

  describe('HTTP 500 error submission', () => {
    beforeEach(() => {
      page.interceptApiError500();
      page.fillValidForm();
      page.submitForm();
      page.waitForApiCall();
    });

    it('should display "Erro 500: Falha ao enviar resultado. Tente novamente."', () => {
      page
        .getErrorMessage()
        .should('be.visible')
        .and('have.text', 'Erro 500: Falha ao enviar resultado. Tente novamente.');
    });

    it('should not display a success message', () => {
      page.getSuccessMessage().should('not.exist');
    });

    it('should re-enable the submit button after the error', () => {
      page.getSubmitButton().should('not.be.disabled');
    });

    it('should re-enable the form fields after the error', () => {
      page.getNameInput().should('not.be.disabled');
      page.getEmailInput().should('not.be.disabled');
      page.getPasswordInput().should('not.be.disabled');
    });
  });

  describe('network error submission', () => {
    beforeEach(() => {
      page.interceptApiOffline();
      page.fillValidForm();
      page.submitForm();
      page.waitForApiCall();
    });

    it('should display "Sem conexão com a internet. Verifique sua conexão."', () => {
      page
        .getErrorMessage()
        .should('be.visible')
        .and('have.text', 'Sem conexão com a internet. Verifique sua conexão.');
    });

    it('should not display a success message', () => {
      page.getSuccessMessage().should('not.exist');
    });
  });

  describe('accessibility (ARIA)', () => {
    it('should have aria-labelledby="form-title" on the form', () => {
      page.getForm().should('have.attr', 'aria-labelledby', 'form-title');
    });

    it('should not have aria-busy on initial state', () => {
      page.getForm().should('not.have.attr', 'aria-busy');
    });

    it('should have aria-describedby="name-error" on the name input', () => {
      page.getNameInput().should('have.attr', 'aria-describedby', 'name-error');
    });

    it('should have aria-describedby="email-error" on the email input', () => {
      page.getEmailInput().should('have.attr', 'aria-describedby', 'email-error');
    });

    it('should have aria-describedby="password-error password-checklist" on the password input', () => {
      page
        .getPasswordInput()
        .should('have.attr', 'aria-describedby', 'password-error password-checklist');
    });

    it('should set aria-invalid="true" on the name input when touched with an invalid value', () => {
      page.getNameInput().focus().blur();
      page.getNameInput().should('have.attr', 'aria-invalid', 'true');
    });

    it('should not have aria-invalid on the name input before it is touched', () => {
      page.getNameInput().should('not.have.attr', 'aria-invalid');
    });

    it('should set aria-invalid="true" on the email input after an invalid email and blur', () => {
      page.typeEmail('invalido');
      page.getEmailInput().blur();
      page.getEmailInput().should('have.attr', 'aria-invalid', 'true');
    });

    it('should set aria-invalid="true" on the password input after an invalid password and blur', () => {
      page.typePassword('abc');
      page.getPasswordInput().blur();
      page.getPasswordInput().should('have.attr', 'aria-invalid', 'true');
    });

    it('should remove aria-invalid from the name input after a valid value is entered', () => {
      page.getNameInput().focus().blur();
      page.getNameInput().should('have.attr', 'aria-invalid', 'true');
      page.typeName('João Silva');
      page.getNameInput().should('not.have.attr', 'aria-invalid');
    });

    it('checklist output should have aria-live="polite"', () => {
      page.typePassword('222222');
      page.getChecklistOutput().should('have.attr', 'aria-live', 'polite');
    });

    it('checklist output should have aria-label="Validação da senha"', () => {
      page.getChecklistOutput().should('have.attr', 'aria-label', 'Validação da senha');
    });

    it('should have an aria-live="polite" aria-atomic="true" region for submission messages', () => {
      page
        .getSubmissionLiveRegion()
        .should('have.attr', 'aria-live', 'polite')
        .and('have.attr', 'aria-atomic', 'true');
    });
  });
});
