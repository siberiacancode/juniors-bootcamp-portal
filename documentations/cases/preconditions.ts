import { createPreconditions } from '@siberiacancode/autotest';

export const accountPreconditions = createPreconditions({
  ownerSession: {
    action:
      'Запустить портал с мок-сервером и установить действующую мок-сессию владельца с подключённым GitHub.'
  }
});
