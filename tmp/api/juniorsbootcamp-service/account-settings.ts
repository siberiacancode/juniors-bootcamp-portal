import { z } from 'zod';

import { USERNAME_PATTERN } from '../../../src/features/account/username';

export const ACCOUNT_ID_HEADER = 'x-account-id';

export const JUNI_AVATARS = [
  '/illustrations/mascot/juni-face-smile.webp',
  '/illustrations/mascot/juni-face-wow.webp',
  '/illustrations/mascot/juni-face-wink.webp'
] as const;

export const accountAvatarSchema = z.object({
  avatar: z.enum(JUNI_AVATARS).nullable()
});

export const accountUsernameSchema = z.object({
  username: z.string().regex(USERNAME_PATTERN, 'Используй от 3 до 20 латинских букв, цифр и _.')
});
