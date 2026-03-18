import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { environment } from '../../../environments/environment';
import { PasswordValidationApiService } from './password-validation-api.service';

describe('PasswordValidationApiService', () => {
  let service: PasswordValidationApiService;
  let httpMock: HttpTestingController;

  const baseUrl = `${environment.apiBaseUrl}/PasswordValidation`;
  const validRequest = { name: 'João Silva', email: 'joao@zbra.com.br', password: '222222' };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(PasswordValidationApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should POST to the correct endpoint', () => {
    service.submit(validRequest).subscribe();
    const req = httpMock.expectOne(baseUrl);
    expect(req.request.method).toBe('POST');
    req.flush(null, { status: 201, statusText: 'Created' });
  });

  it('should send the request body as JSON', () => {
    service.submit(validRequest).subscribe();
    const req = httpMock.expectOne(baseUrl);
    expect(req.request.body).toEqual(validRequest);
    req.flush(null, { status: 201, statusText: 'Created' });
  });

  it('should complete the observable on HTTP 201', done => {
    service.submit(validRequest).subscribe({ complete: done });
    httpMock.expectOne(baseUrl).flush(null, { status: 201, statusText: 'Created' });
  });

  it('should propagate HTTP 500 errors without swallowing them', done => {
    service.submit(validRequest).subscribe({
      error: err => {
        expect(err.status).toBe(500);
        done();
      },
    });
    httpMock.expectOne(baseUrl).flush(null, { status: 500, statusText: 'Internal Server Error' });
  });

  it('should propagate network errors without swallowing them', done => {
    service.submit(validRequest).subscribe({
      error: err => {
        expect(err.status).toBe(0);
        done();
      },
    });
    httpMock.expectOne(baseUrl).error(new ProgressEvent('error'));
  });
});
