import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
})
export class Header {
  readonly username = input('Utilisateur');
  readonly status = input('Non connecté');
  protected router = inject(Router)
}
