import { TestBed } from '@angular/core/testing';

import { authInterceptor } from './auth.interceptor';
import { HttpInterceptor } from '@angular/common/http';

describe('authInterceptor', () => {
  let service:HttpInterceptor ;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(authInterceptor);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
