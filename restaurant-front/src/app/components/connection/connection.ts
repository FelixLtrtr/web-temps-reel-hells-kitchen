import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { UserService } from '../../shared/services/user.service';

@Component({
  selector: 'app-connection',
  imports: [],
  templateUrl: './connection.html',
})
export class Connection {
  protected readonly loginError = signal<string | null>(null);
  protected readonly isSubmitting = signal(false);
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);

  connexion(event: SubmitEvent): void {
    event.preventDefault();

    const formData = new FormData(event.currentTarget as HTMLFormElement);
    const pseudo = String(formData.get('pseudo') ?? '').trim();
    const password = String(formData.get('password') ?? '');

    if (!pseudo || !password || this.isSubmitting()) {
      return;
    }

    this.loginError.set(null);
    this.isSubmitting.set(true);
    this.userService.login(pseudo, password).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        void this.router.navigateByUrl('/tableau-des-commandes');
      },
      error: (error: unknown) => {
        this.isSubmitting.set(false);
        this.loginError.set(this.getLoginError(error));
      },
    });
  }

  private getLoginError(error: unknown): string {
    if (error instanceof HttpErrorResponse && error.status === 401) {
      return 'Pseudo ou mot de passe incorrect.';
    }

    return 'Impossible de se connecter. Veuillez réessayer.';
  }
}
