import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // it('should hide the connection form after clicking the login button', async () => {
  //   const fixture = TestBed.createComponent(App);
  //   await fixture.whenStable();
  //   const compiled = fixture.nativeElement as HTMLElement;
  //
  //   compiled.querySelector<HTMLSelectElement>('#status')!.value = 'server';
  //   compiled.querySelector<HTMLInputElement>('#username')!.value = 'Sam';
  //   compiled.querySelector<HTMLInputElement>('#password')!.value = 'password';
  //   compiled.querySelector<HTMLFormElement>('app-connection form')!.dispatchEvent(
  //     new Event('submit', { bubbles: true, cancelable: true }),
  //   );
  //   await fixture.whenStable();
  //
  //   expect(compiled.querySelector('app-connection')).toBeNull();
  //   expect(compiled.querySelector('header')).not.toBeNull();
  //   expect(compiled.querySelector('app-footer')?.textContent).toContain('Sam');
  //   expect(compiled.querySelector('app-footer')?.textContent).toContain('Serveur');
  // });
  //
  // it('should render the header and connection form', async () => {
  //   const fixture = TestBed.createComponent(App);
  //   await fixture.whenStable();
  //   const compiled = fixture.nativeElement as HTMLElement;
  //   expect(compiled.querySelector('header')?.textContent).toContain('Restaurant');
  //   expect(compiled.querySelector('app-connection form')).not.toBeNull();
  // });
});
