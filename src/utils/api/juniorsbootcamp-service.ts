import fetches from '@siberiacancode/fetches';

export const AUTH_API_URL = process.env.NEXT_PUBLIC_AUTH_API_URL?.replace(/\/+$/, '') ?? '';

export const instance = fetches.create({
  baseURL: AUTH_API_URL
});
