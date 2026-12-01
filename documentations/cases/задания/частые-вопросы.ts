import { createTestCases } from '@siberiacancode/autotest';

import { taskPreconditions } from './preconditions';

export const cases = createTestCases([
  {
    name: 'Частые вопросы. Первый ответ по умолчанию',
    priority: 'Medium',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action: 'Открыть /tasks и проверить список вопросов.',
        expected: [
          'Показан вопрос «Как поделиться готовым проектом?»; его ответ раскрыт, а состояние доступно программно.',
          'Показан вопрос «Сколько времени даётся на задание?».',
          'Показан вопрос «Какое задание выбрать?».'
        ]
      }
    ]
  },
  {
    name: 'Частые вопросы. Смена открытого вопроса',
    priority: 'Medium',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action: 'Нажать вопрос «Сколько времени даётся на задание?».',
        expected: [
          'Ответ на вопрос «Сколько времени даётся на задание?» раскрыт, а ответ на первый вопрос закрыт.',
          'Состояние обоих вопросов доступно программно.'
        ]
      }
    ]
  }
]);
