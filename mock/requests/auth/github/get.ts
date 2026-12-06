import { rest } from 'mock-config-server';
import { randomUUID } from 'node:crypto';

import { TRANSACTION_COOKIE, TRANSACTION_COOKIE_OPTIONS } from '../../../database/accounts';

export const githubStart = rest.get('/auth/github', (params) => {
  const state = randomUUID();
  params.setCookie(TRANSACTION_COOKIE, state, {
    ...TRANSACTION_COOKIE_OPTIONS,
    maxAge: 10 * 60 * 1000
  });
  params.setHeader('Content-Type', 'text/html; charset=utf-8');
  return `<!doctype html>
<html lang="ru">
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Демо входа через GitHub</title>
  <main>
    <h1>Демо входа через GitHub</h1>
    <form action="/auth/github/callback">
      <input type="hidden" name="state" value="${state}">
      <button name="code" value="demo-free">junior — свободный логин</button>
      <button name="code" value="demo-taken">alex — занятый ник</button>
      <button name="code" value="demo-invalid">juni-dev — логин с дефисом</button>
      <button name="error" value="access_denied">Отменить вход</button>
      <button name="error" value="server_error">Воспроизвести ошибку входа</button>
    </form>
  </main>
</html>`;
});
