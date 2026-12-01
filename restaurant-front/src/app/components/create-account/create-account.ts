import { Component, inject, signal } from '@angular/core';
import { UserRoleEnum } from '../../shared/enums/user-role.enum';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { User } from '../../shared/models/user';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { UserService } from '../../shared/services/user.service';

@Component({
  selector: 'app-connection',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './create-account.html',
})
export class CreateAccount {
  protected userRoleEnum = UserRoleEnum;
  private role: UserRoleEnum = UserRoleEnum.parse('Serveur');
  protected pseudo: string = '';
  protected password: string = '';
  protected chosenStatus = signal('Définir le rôle');
  protected accountError: string | null = null;
  private router = inject(Router);
  userService: UserService = inject(UserService);

  addRole(role: UserRoleEnum) {
    this.role = role;
    this.chosenStatus.set(role);
  }

  public onSubmit(form: NgForm) {
    if (!form.valid) {
      return;
    }

    this.accountError = null;
    let user: User = User.parse({
      pseudo: form.value.pseudo,
      password: form.value.password,
      role: this.role,
    });

    return this.userService.createAccount(user).subscribe({
      next: () => this.router.navigate(['tableau-des-commandes']),
      error: (error: unknown) => {
        this.accountError = this.getAccountError(error);
      },
    });
  }

  private getAccountError(error: unknown): string {
    if (error instanceof HttpErrorResponse && error.status === 409) {
      const responseMessage = error.error?.message;
      const message = Array.isArray(responseMessage)
        ? responseMessage.join(' ')
        : typeof responseMessage === 'string'
          ? responseMessage
          : '';

      if (message.toLowerCase().includes('pseudonyme')) {
        return 'Ce pseudonyme est déjà pris';
      }
      if (message.toLowerCase().includes('mot de passe')) {
        return 'Ce mot de passe est déjà pris';
      }
    }

    return 'Impossible de créer le compte. Veuillez réessayer.';
  }
}
