import { provideZonelessChangeDetection } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

import { PasswordChecklistComponent } from './password-checklist.component';

const allRules = [
  { valid: true, message: 'Deve ter exatamente 6 dígitos numéricos' },
  { valid: false, message: 'Deve estar entre 184759 e 856920' },
  { valid: true, message: 'Deve conter dois dígitos adjacentes iguais' },
  { valid: false, message: 'Os dígitos não devem decrescer da esquerda para a direita' },
];

describe('PasswordChecklistComponent', () => {
  let fixture: ComponentFixture<PasswordChecklistComponent>;

  async function setup(validation: { allValid: boolean; ruleResults: typeof allRules } | null) {
    await TestBed.configureTestingModule({
      imports: [PasswordChecklistComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(PasswordChecklistComponent);
    fixture.componentRef.setInput('validation', validation);
    fixture.detectChanges();
    await fixture.whenStable();
  }

  it('should render nothing when validation is null', async () => {
    await setup(null);
    const items = fixture.nativeElement.querySelectorAll('li');
    expect(items.length).toBe(0);
  });

  it('should render all rules regardless of their status', async () => {
    await setup({ allValid: false, ruleResults: allRules });
    const items: NodeListOf<HTMLLIElement> = fixture.nativeElement.querySelectorAll('li');
    expect(items.length).toBe(allRules.length);
  });

  it('should apply pass class to valid rules', async () => {
    await setup({ allValid: false, ruleResults: allRules });
    const items: NodeListOf<HTMLLIElement> = fixture.nativeElement.querySelectorAll('li');
    expect(items[0].classList).toContain('checklist__item--pass');
    expect(items[2].classList).toContain('checklist__item--pass');
  });

  it('should apply fail class to invalid rules', async () => {
    await setup({ allValid: false, ruleResults: allRules });
    const items: NodeListOf<HTMLLIElement> = fixture.nativeElement.querySelectorAll('li');
    expect(items[1].classList).toContain('checklist__item--fail');
    expect(items[3].classList).toContain('checklist__item--fail');
  });

  it('should display all rule messages', async () => {
    await setup({ allValid: false, ruleResults: allRules });
    const items: NodeListOf<HTMLLIElement> = fixture.nativeElement.querySelectorAll('li');
    allRules.forEach((rule, index) => {
      expect(items[index].textContent?.trim()).toBe(rule.message);
    });
  });
});
