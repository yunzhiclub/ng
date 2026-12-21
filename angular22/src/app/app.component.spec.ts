import {Router} from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import {appConfig} from './app.config';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: appConfig.providers,
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'angular22' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('angular22');
  });

  it('renders the default page and the dashboard and theme destinations', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    for (const path of ['/', '/theme', '/sub/dashboard', '/sub/theme', '/dashboard']) {
      await router.navigateByUrl(path);
      fixture.detectChanges();
      expect(router.url).toBe(path === '/' ? '/dashboard' : path);
      expect(fixture.nativeElement.querySelector('h1')?.textContent)
        .toContain(path.endsWith('theme') ? '模板页' : 'hello 0');
    }
  });
});
