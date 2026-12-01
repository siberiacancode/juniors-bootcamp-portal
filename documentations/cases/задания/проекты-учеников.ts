import { createTestCases } from '@siberiacancode/autotest';

import { taskPreconditions } from './preconditions';

export const cases = createTestCases([
  {
    name: 'Проекты учеников. Данные',
    priority: 'High',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action: 'Сопоставить карусель /tasks с подготовленным public/projects/projects.json.',
        expected: [
          'Карточки идут в порядке снимка независимо от выбранной вкладки; каждая содержит @username, название, GitHub и иконку framework, включая Reatom; скриншоты отсутствуют даже при preview.'
        ]
      }
    ]
  },
  {
    name: 'Проекты учеников. Пустое название',
    priority: 'Medium',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action: 'Открыть /tasks с проектом, у которого name пустое.',
        expected: ['В карточке вместо пустого названия показано название задания проекта.']
      }
    ]
  },
  {
    name: 'Проекты учеников. Максимум девять проектов',
    priority: 'Medium',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action: 'Открыть /tasks с локальным снимком, содержащим больше девяти проектов.',
        expected: [
          'Карусель показывает ровно первые девять проектов в порядке public/projects/projects.json; проекты начиная с десятого в карусель не входят.'
        ]
      }
    ]
  },
  {
    name: 'Проекты учеников. Ссылка на код',
    priority: 'High',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action: 'Активировать иконку GitHub в карточке проекта.',
        expected: [
          'Ссылка имеет доступное название; в новой вкладке открывается https://github.com/siberiacancode/juniors-bootcamp-examples/tree/main/{path}, где path взят из выбранной записи.'
        ]
      }
    ]
  },
  {
    name: 'Проекты учеников. Ссылка на код. Метрика',
    priority: 'Medium',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action:
          'В production-сборке после согласия на аналитику открыть ссылку GitHub в карточке и проверить отправленную цель.',
        expected: [
          'В Яндекс Метрику отправляется project_code_click с username и task выбранного проекта.'
        ]
      }
    ]
  },
  {
    name: 'Проекты учеников. Посмотреть все проекты',
    priority: 'Medium',
    preconditions: [taskPreconditions.openedTasksPage],
    steps: [
      {
        action: 'Нажать «Посмотреть все проекты».',
        expected: ['Открывается /projects без параметров фильтра.']
      }
    ]
  }
]);
