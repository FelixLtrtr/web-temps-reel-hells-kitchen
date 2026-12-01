import { z } from 'zod';

export let Message = z.object({
  idMessage: z.int(),
  idUser: z.int(),
  userPseudo: z.string(),
  body: z.string(),
  sendAt: z.iso.time(),
});

export let MessageInput = Message.omit({ idMessage: true });

export type MessageInput = z.infer<typeof MessageInput>;
export type MessageData = z.infer<typeof Message>;
