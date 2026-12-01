# Hell's Kitchen - communication en temps réel

## Tableau des commandes

Dans un premier temps, j'ai implémenté le système de rafraichissement automatique du tableau des commandes en utilisant la méthode du polling simple.
Avec ce système, la fonction d'initialisation du composant Angular `card-board` envoyait au backend la même requête de récupération des commandes en base, toutes les 2 secondes.
L'inconvénient de ce système se situait du côté de la charge serveur, car le réseau était rapidement pollué par les requêtes http.

Au final, j'ai remplacé le polling simple par le Server-Sent Events, notamment pour réduire cette charge.
Le système se déclenche à l'initialisation du composant `card-board`, où un `EventSource` est généré puis envoie une requête `/api/orders/getAll`.
En réponse à cette requête, le backend récupère la liste des commandes depuis la base, puis l'expédie vers composant Angular `card-board` sous la forme d'un flux continu d'évènements.
Chaque évènement est envoyé à 1 seconde d'intervalle, et contient en données la liste des commandes. À chaque réception d'évènement, le composant `card-board` extrait les données pour mettre à jour la liste affichée à l'écran.

## Messagerie textuelle

Le fonctionnement du chat textuel repose sur le protocole WebSocket et la bibliothèque Socket.io.
Lors de l'initialisation du composant `messagerie`, un client Socket est créé. Le service de messagerie du frontend déclare deux fonctions :
- `sendMessage()` : le socket émet un évènement `sendMessage` contenant le message, réceptionné dans le backend du côté de la gateway WebSocket. Cette gateway s'abonne à l'évènement puis sauvegarde en base le message.
    Le serveur Socket émet ensuite l'évènement `newMessage` contenant le message envoyé.
- `onNewMessage()` : c'est la fonction à laquelle s'abonne le composant `messagerie`. Elle permet de récupérer un message envoyé par un utilisateur distant.
  `this.socket.on('newMessage', handler)` exécute la fonction `handler` à chaque fois que l'évènement `newMessage` est envoyé du backend, et permet la récupération du nouveau message, avec lequel la liste des messages affichés est mise à jour.

Pour notifier un utilisateur d'un nouveau message, j'ai implémenté l'abonnement du composant Angular `actions` à la fonction `onNewMessage()`, pour afficher une pastille au bouton d'accès à la messagerie lors de la réception d'un nouveau message.