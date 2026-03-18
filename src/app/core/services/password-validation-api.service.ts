import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import {
  PasswordRegistrationRequest,
  PasswordValidationApiResponse,
} from '../models/password-registration-request.model';

@Injectable({ providedIn: 'root' })
export class PasswordValidationApiService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = environment.apiBaseUrl;

  submit(request: PasswordRegistrationRequest): Observable<PasswordValidationApiResponse> {
    return this.http.post<PasswordValidationApiResponse>(
      `${this.apiBaseUrl}/PasswordValidation`,
      request,
    );
  }
}
