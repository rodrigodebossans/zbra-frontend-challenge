import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { PasswordValidationResult } from '../../../domain/password/password-validation.engine';

@Component({
  selector: 'app-password-checklist',
  templateUrl: './password-checklist.component.html',
  styleUrl: './password-checklist.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PasswordChecklistComponent {
  readonly validation = input.required<PasswordValidationResult | null>();
}
