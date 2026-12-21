import {HTTP_INTERCEPTORS, HttpClient, provideHttpClient, withInterceptorsFromDi} from '@angular/common/http';
import {TestBed} from '@angular/core/testing';
import {ApiInjector, MockApiInterface} from '@yunzhi/ng-mock-api';
import {getTestScheduler} from 'jasmine-marbles';
import {MockApiTestingInterceptor} from './mock-api.testing.interceptor';

class UserApi implements MockApiInterface {
  getInjectors(): ApiInjector[] {
    return [new ApiInjector({method: 'GET', url: 'angular22/user', result: 'mock user'})];
  }
}

describe('MockApiTestingInterceptor with Angular 22 HttpClient', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptorsFromDi()),
        {
          provide: HTTP_INTERCEPTORS,
          useClass: MockApiTestingInterceptor.forRoot([UserApi]),
          multi: true
        }
      ]
    });
  });

  it('delivers the mocked response when the marble scheduler is flushed', () => {
    let result: string | undefined;
    TestBed.inject(HttpClient).get<string>('angular22/user').subscribe(value => result = value);
    expect(result).toBeUndefined();
    getTestScheduler().flush();
    expect(result).toBe('mock user');
  });
});
