import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PublicUser, User } from '../models/user';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class UserService {
  protected readonly http = inject(HttpClient);
  readonly currentUser = signal<PublicUser | null>(null);

  public createAccount(user: User): Observable<User> {
    return this.http.post<User>('/api/users/createAccount', user);
  }

  public login(pseudo: string, password: string): Observable<PublicUser> {
    return this.http
      .post<PublicUser>('/api/users/login', { pseudo, password })
      .pipe(tap((user) => this.currentUser.set(user)));
  }
}
