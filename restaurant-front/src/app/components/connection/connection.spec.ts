import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { Connection } from './connection';
import { UserService } from '../../shared/services/user.service';

describe('Connection', () => {
  let component: Connection;
  let fixture: ComponentFixture<Connection>;
  let httpTestingController: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Connection],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
      ],
    }).compileComponents();

    httpTestingController = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Connection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  afterEach(() => httpTestingController.verify());

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('authenticates with the entered credentials and stores the public user', () => {
    fixture.detectChanges();
    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    form.querySelector<HTMLInputElement>('[name="pseudo"]')!.value = 'alex';
    form.querySelector<HTMLInputElement>('[name="password"]')!.value = 'secret';
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    const request = httpTestingController.expectOne('/api/users/login');
    expect(request.request.body).toEqual({ pseudo: 'alex', password: 'secret' });
    request.flush({ pseudo: 'alex', role: 'Serveur' });

    expect(TestBed.inject(UserService).currentUser()).toEqual({
      pseudo: 'alex',
      role: 'Serveur',
    });
  });

  it('shows an error when the credentials are rejected', () => {
    fixture.detectChanges();
    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    form.querySelector<HTMLInputElement>('[name="pseudo"]')!.value = 'alex';
    form.querySelector<HTMLInputElement>('[name="password"]')!.value = 'wrong';
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    httpTestingController.expectOne('/api/users/login').flush(
      { message: 'Pseudo ou mot de passe incorrect' },
      { status: 401, statusText: 'Unauthorized' },
    );
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent).toContain(
      'Pseudo ou mot de passe incorrect.',
    );
  });
});
