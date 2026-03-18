import { HttpErrorResponse } from '@angular/common/http';
import { ApplicationRef, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EMPTY, of, throwError } from 'rxjs';

import { PasswordValidationApiService } from '../../core/services/password-validation-api.service';
import { PASSWORD_VALIDATION_RULES } from '../../domain/password/password-rules.token';
import { PasswordValidationEngine } from '../../domain/password/password-validation.engine';
import { PasswordAdjacentEqualRule } from '../../domain/password/rules/password-adjacent-equal.rule';
import { PasswordNonDecreasingRule } from '../../domain/password/rules/password-non-decreasing.rule';
import { PasswordRangeRule } from '../../domain/password/rules/password-range.rule';
import { PasswordSixDigitsRule } from '../../domain/password/rules/password-six-digits.rule';
import { PasswordRegistrationFacade } from './password-registration.facade';

describe('PasswordRegistrationFacade', () => {
  let facade: PasswordRegistrationFacade;
  let mockApiService: { submit: jest.Mock };
  let appRef: ApplicationRef;

  afterEach(() => {
    jest.clearAllMocks();
  });

  beforeEach(() => {
    mockApiService = { submit: jest.fn().mockReturnValue(EMPTY) };

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        PasswordRegistrationFacade,
        PasswordValidationEngine,
        { provide: PASSWORD_VALIDATION_RULES, useClass: PasswordSixDigitsRule, multi: true },
        { provide: PASSWORD_VALIDATION_RULES, useClass: PasswordRangeRule, multi: true },
        { provide: PASSWORD_VALIDATION_RULES, useClass: PasswordAdjacentEqualRule, multi: true },
        { provide: PASSWORD_VALIDATION_RULES, useClass: PasswordNonDecreasingRule, multi: true },
        { provide: PasswordValidationApiService, useValue: mockApiService },
      ],
    });

    facade = TestBed.inject(PasswordRegistrationFacade);
    appRef = TestBed.inject(ApplicationRef);
  });

  describe('registrationForm', () => {
    it('should be invalid when empty', () => {
      expect(facade.registrationForm.invalid).toBe(true);
    });

    it('should be valid with correct values', () => {
      facade.registrationForm.setValue({
        name: 'João Silva',
        email: 'joao@zbra.com.br',
        password: '222222',
      });
      expect(facade.registrationForm.valid).toBe(true);
    });

    it('should be invalid with malformed email', () => {
      facade.registrationForm.setValue({
        name: 'João Silva',
        email: 'not-an-email',
        password: '222222',
      });
      expect(facade.registrationForm.controls.email.hasError('email')).toBe(true);
    });

    it('should be invalid when password fails validation rules', () => {
      facade.registrationForm.setValue({
        name: 'João Silva',
        email: 'joao@zbra.com.br',
        password: '12345',
      });
      expect(facade.registrationForm.controls.password.hasError('passwordInvalid')).toBe(true);
    });
  });

  describe('submit()', () => {
    it('should not call the API when form is invalid', () => {
      facade.submit();
      expect(mockApiService.submit).not.toHaveBeenCalled();
    });

    it('should call the API with form values when form is valid', async () => {
      mockApiService.submit.mockReturnValue(of(undefined));
      facade.registrationForm.setValue({
        name: 'João Silva',
        email: 'joao@zbra.com.br',
        password: '222222',
      });
      facade.submit();
      appRef.tick();
      expect(mockApiService.submit).toHaveBeenCalledWith({
        name: 'João Silva',
        email: 'joao@zbra.com.br',
        password: '222222',
      });
    });
  });

  describe('isSuccess', () => {
    it('should be false initially', () => {
      expect(facade.isSuccess()).toBe(false);
    });

    it('should be true after a successful submission', async () => {
      mockApiService.submit.mockReturnValue(of(undefined));
      facade.registrationForm.setValue({
        name: 'João Silva',
        email: 'joao@zbra.com.br',
        password: '222222',
      });
      facade.submit();
      appRef.tick();
      await Promise.resolve();
      await Promise.resolve();
      expect(facade.isSuccess()).toBe(true);
    });
  });

  describe('submissionError', () => {
    it('should be null initially', () => {
      expect(facade.submissionError()).toBeNull();
    });

    it('should return a generic message on unknown error', async () => {
      mockApiService.submit.mockReturnValue(throwError(() => new Error('unknown')));
      facade.registrationForm.setValue({
        name: 'João Silva',
        email: 'joao@zbra.com.br',
        password: '222222',
      });
      facade.submit();
      appRef.tick();
      await Promise.resolve();
      await Promise.resolve();
      expect(facade.submissionError()).toBe('Falha ao enviar resultado. Tente novamente.');
    });

    it('should return offline message on HTTP status 0', async () => {
      mockApiService.submit.mockReturnValue(throwError(() => new HttpErrorResponse({ status: 0 })));
      facade.registrationForm.setValue({
        name: 'João Silva',
        email: 'joao@zbra.com.br',
        password: '222222',
      });
      facade.submit();
      appRef.tick();
      await Promise.resolve();
      await Promise.resolve();
      expect(facade.submissionError()).toBe('Sem conexão com a internet. Verifique sua conexão.');
    });

    it('should return HTTP error message with the status code', async () => {
      mockApiService.submit.mockReturnValue(
        throwError(() => new HttpErrorResponse({ status: 500 })),
      );
      facade.registrationForm.setValue({
        name: 'João Silva',
        email: 'joao@zbra.com.br',
        password: '222222',
      });
      facade.submit();
      appRef.tick();
      await Promise.resolve();
      await Promise.resolve();
      expect(facade.submissionError()).toBe(
        'Erro 500: Falha ao enviar resultado. Tente novamente.',
      );
    });
  });
});
