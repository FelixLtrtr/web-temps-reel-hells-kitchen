import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Messagerie } from './messagerie';
import { UserService } from '../../shared/services/user.service';

describe('Messagerie', () => {
  let component: Messagerie;
  let fixture: ComponentFixture<Messagerie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Messagerie],
    }).compileComponents();

    fixture = TestBed.createComponent(Messagerie);
    component = fixture.componentInstance;
    TestBed.inject(UserService).currentUser.set({
      id: 42,
      pseudo: 'Alice',
      role: 'Manager',
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('sends a trimmed message and clears the form', () => {
    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    const input = form.querySelector('input[name="message"]') as HTMLInputElement;
    input.value = '  Bonjour équipe  ';
    fixture.detectChanges();

    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    expect(component.listeMessages).toEqual([
      {
        idMessage: 1,
        idUser: 42,
        name: 'Alice',
        status: 'Envoyé',
        body: 'Bonjour équipe',
      },
    ]);
    expect(input.value).toBe('');
    expect(fixture.nativeElement.textContent).toContain('Bonjour équipe');
  });
});
