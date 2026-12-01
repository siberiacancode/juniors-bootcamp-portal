import { createTestCases } from '@siberiacancode/autotest';

import { taskPreconditions } from './preconditions';

export const cases = createTestCases([
  {
    name: 'Выбор задания. Выбор по умолчанию',
    priority: 'High',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action: 'Открыть /tasks и проверить вкладки и выбранную карточку.',
        expected: [
          'Пять вкладок идут в порядке: магазин игр, пиццерия, аренда машин, кинотеатр, доставка; выбрана вкладка магазина игр и показана его карточка.'
        ]
      }
    ]
  },
  {
    name: 'Выбор задания. Переключение вкладок',
    priority: 'High',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action: 'Поочерёдно выбрать пяти вкладки после магазина игр.',
        expected: [
          'Для каждой вкладки без перезагрузки показаны соответствующие название, описание, материалы и действие; выбранная вкладка семантически отмечена.'
        ]
      }
    ]
  },
  {
    name: 'Выбор задания. Материалы',
    priority: 'High',
    state: 'NeedsWork',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action:
          'Для выбранного задания открыть «Требования», «Бэкенд API», «Макет в Figma» и «Проекты».',
        expected: [
          'Каждая кнопка открывает соответствующий ресурс задания по адресам, которые должны быть переданы отдельно; «Проекты» открывает /projects.'
        ]
      }
    ]
  },
  {
    name: 'Выбор задания. Начать задание',
    priority: 'High',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action: 'Для каждого из пяти готовых заданий нажать «Начать задание».',
        expected: ['Открывается соответствующая существующая страница /tasks/<id>.']
      }
    ]
  }
]);
