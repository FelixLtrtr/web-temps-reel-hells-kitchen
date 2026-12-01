import { Routes } from '@angular/router';
import { CardBoard } from './components/card-board/card-board';
import { Connection } from './components/connection/connection';
import { OrderCreation } from './components/order-creation/order-creation';
import { Messagerie } from './components/messagerie/messagerie';
import { CreateAccount } from './components/create-account/create-account';

export const routes: Routes = [
  { path: '', redirectTo: '/tableau-des-commandes', pathMatch: 'full' },
  { path: 'tableau-des-commandes', component: CardBoard },
  { path: 'connexion', component: Connection },
  { path: 'inscription', component: CreateAccount },
  { path: 'nouvelle-commande', component: OrderCreation},
  { path: 'messagerie', component: Messagerie },
  { path: '**', component: CardBoard}
];
