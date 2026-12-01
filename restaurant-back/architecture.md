src/
│
├── auth/
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── jwt.strategy.ts
│   └── ws-jwt.guard.ts
│
├── users/
│   ├── user.entity.ts
│   ├── user-role.enum.ts
│   └── users.service.ts
│
├── orders/
│   ├── dto/
│   │   ├── create-order.dto.ts
│   │   └── update-order.dto.ts
│   │
│   ├── order.entity.ts
│   ├── order-status.enum.ts
│   ├── orders.controller.ts
│   ├── orders.service.ts
│   └── orders.module.ts
│
├── chat/
│   ├── message.entity.ts
│   ├── chat.service.ts
│   └── chat.module.ts
│
├── websocket/
│   ├── websocket.module.ts
│   └── restaurant.gateway.ts
│
├── app.module.ts
└── main.ts