import { createTestCases } from '@siberiacancode/autotest';

import { taskPreconditions } from './preconditions';

export const cases = createTestCases([
  {
    name: 'Задания. Дизайн. Десктоп',
    priority: 'Low',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action: 'При десктопной ширине проверить общую компоновку /tasks в светлой и тёмной темах.',
        expected: [
          'По макету .ai/inputs/tasks-page-desktop.png расположены заголовок, выбор задания, «Философия», «Проекты учеников», «Частые вопросы» и общий футер.'
        ]
      }
    ]
  },
  {
    name: 'Задания. Дизайн. Мобилка',
    priority: 'Low',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action: 'При мобильной ширине проверить общую компоновку /tasks в светлой и тёмной темах.',
        expected: [
          'По макету .ai/inputs/tasks-page-mobile.png разделы идут последовательно, текст и действия доступны без перекрытий и горизонтальной прокрутки.'
        ]
      }
    ]
  },
  {
    name: 'Задания. Темы',
    priority: 'Medium',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action: 'Переключить тему общим переключателем в хедере на /tasks.',
        expected: [
          'Страница принимает противоположную тему; карточка, текст, карусель и FAQ читаемы.'
        ]
      }
    ]
  },
  {
    name: 'Задания. Метаданные',
    priority: 'Medium',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action: 'Открыть /tasks и проверить метатеги исходного HTML и Open Graph-изображение.',
        expected: [
          'title и description соответствуют русскоязычным значениям страницы заданий; индексация разрешена; og:image указывает на новое изображение /tasks размером 1200 × 630 px.'
        ]
      }
    ]
  }
]);
