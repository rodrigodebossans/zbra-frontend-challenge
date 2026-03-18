import { provideZonelessChangeDetection, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { PasswordRegistrationFacade } from '../../../application/password-registration/password-registration.facade';
import { PasswordRegistrationFormComponent } from './password-registration-form.component';

describe('PasswordRegistrationFormComponent', () => {
  let fixture: ComponentFixture<PasswordRegistrationFormComponent>;

  const isLoading = signal(false);
  const isSuccess = signal(false);
  const submissionError = signal<string | null>(null);

  const mockFacade = {
    registrationForm: new FormGroup({
      name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      email: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
      }),
      password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    }),
    passwordValidation: signal(null),
    isLoading,
    isSuccess,
    submissionError,
    submit: jest.fn(),
  };

  beforeEach(async () => {
    isLoading.set(false);
    isSuccess.set(false);
    submissionError.set(null);
    mockFacade.registrationForm.reset();

    await TestBed.configureTestingModule({
      imports: [PasswordRegistrationFormComponent],
      providers: [provideZonelessChangeDetection()],
    })
      .overrideComponent(PasswordRegistrationFormComponent, {
        set: { providers: [{ provide: PasswordRegistrationFacade, useValue: mockFacade }] },
      })
      .compileComponents();

    fixture = TestBed.createComponent(PasswordRegistrationFormComponent);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  describe('filterPasswordInput', () => {
    let passwordInput: HTMLInputElement;

    beforeEach(() => {
      passwordInput = fixture.nativeElement.querySelector('[data-cy="password-input"]');
    });

    it('should keep the control value unchanged when input contains only digits', () => {
      passwordInput.value = '123456';
      passwordInput.dispatchEvent(new Event('input'));

      expect(mockFacade.registrationForm.controls.password.value).toBe('123456');
    });

    it('should strip non-numeric characters and update the control', () => {
      passwordInput.value = '1a2b3c';
      passwordInput.dispatchEvent(new Event('input'));

      expect(mockFacade.registrationForm.controls.password.value).toBe('123');
    });

    it('should set the control to empty string when input is purely non-numeric', () => {
      passwordInput.value = 'abc';
      passwordInput.dispatchEvent(new Event('input'));

      expect(mockFacade.registrationForm.controls.password.value).toBe('');
    });

    it('should handle pasted content with mixed characters', () => {
      passwordInput.value = '1-2-3';
      passwordInput.dispatchEvent(new Event('input'));

      expect(mockFacade.registrationForm.controls.password.value).toBe('123');
    });
  });
});
