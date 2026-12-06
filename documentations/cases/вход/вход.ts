import { createPreconditions, createTestCases } from '@siberiacancode/autotest';

const loginPreconditions = createPreconditions({
  loginWindow: { action: 'В демо открыть главную страницу гостем и нажать «Войти» в хедере.' }
});

export const cases = createTestCases([
  {
    name: 'Вход. Страница. Дизайн',
    priority: 'Low',
    state: 'NotReady',
    steps: [
      {
        action: 'Открыть /login при 1440, 1024 и 390 px и проверить страницу в обеих темах.',
        expected: [
          'Композиция соответствует .ai/inputs/user-account-flow/02-login/login-page.png и login-page-mobile.png. Показаны Джуни-швейцар, «На главную» и текст о первом входе и проектах. В форме одна кнопка «Войти через GitHub».'
        ]
      }
    ]
  },
  {
    name: 'Вход. Окно. Дизайн',
    priority: 'Low',
    state: 'NotReady',
    preconditions: [loginPreconditions.loginWindow],
    steps: [
      {
        action: 'Проверить окно при 1440, 1024 и 390 px в обеих темах.',
        expected: [
          'На десктопе форма показана поверх страницы, на телефоне открывается нижней шторкой. Оформление соответствует .ai/inputs/user-account-flow/02-login/login-modal.png и login-modal-mobile.png. В форме одна кнопка «Войти через GitHub».'
        ]
      }
    ]
  },
  {
    name: 'Вход. Окно. Escape',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [loginPreconditions.loginWindow],
    steps: [
      {
        action:
          'На десктопе переместить фокус к «Войти через GitHub» с клавиатуры и нажать Escape.',
        expected: [
          'Кнопка доступна с клавиатуры. Окно закрывается, фокус возвращается к «Войти» в хедере.'
        ]
      }
    ]
  },
  {
    name: 'Вход. «На главную»',
    priority: 'Low',
    state: 'NotReady',
    steps: [
      {
        action: 'Открыть /login и нажать «На главную».',
        expected: ['Открывается /.']
      }
    ]
  },
  {
    name: 'Вход. Первый вход. Ник из GitHub',
    priority: 'High',
    state: 'NotReady',
    steps: [
      {
        action:
          'Открыть /login и завершить вход через новый мок-аккаунт GitHub со свободным логином допустимого формата.',
        expected: ['Открывается /u/<ник>. Ник нового аккаунта совпадает с логином GitHub.']
      }
    ]
  },
  {
    name: 'Вход. Первый вход. Выдача уникального ника',
    priority: 'High',
    state: 'NotReady',
    steps: [
      {
        action:
          'Завершить первый вход для каждого из двух мок-аккаунтов GitHub. У первого логин уже занят в портале, у второго логин содержит недопустимый символ.',
        expected: [
          'Для каждого аккаунта открывается его профиль. Выданные ники уникальны и содержат от 3 до 20 латинских букв, цифр или символов _. В ссылке на GitHub сохранён исходный логин.'
        ]
      }
    ]
  },
  {
    name: 'Вход. Возврат на исходную страницу',
    priority: 'High',
    state: 'NotReady',
    steps: [
      {
        action:
          'Открыть /projects?task=pizza, вызвать вход из хедера и завершить его через GitHub на моках.',
        expected: [
          'После проверки сессии открывается /projects?task=pizza с выбранной «Пиццерией».'
        ]
      }
    ]
  },
  {
    name: 'Вход. Возврат в настройки',
    priority: 'High',
    state: 'NotReady',
    steps: [
      {
        action: 'Открыть /settings без сессии.',
        expected: ['Открывается /login.']
      },
      {
        action: 'Войти через GitHub на моках.',
        expected: ['После проверки сессии открывается /settings.']
      }
    ]
  },
  {
    name: 'Вход. Однократный возврат',
    priority: 'High',
    state: 'NotReady',
    steps: [
      {
        action:
          'Завершить вход из окна на /projects. В Network записать адрес возврата от мок-сервиса перед переходом на исходную страницу.',
        expected: ['Открывается /projects.']
      },
      {
        action: 'Повторно открыть записанный адрес возврата с той же сессией.',
        expected: ['Сессия остаётся активной. Переход на сохранённый /projects не повторяется.']
      }
    ]
  },
  {
    name: 'Вход. Отмена',
    priority: 'High',
    state: 'NotReady',
    preconditions: [loginPreconditions.loginWindow],
    steps: [
      {
        action: 'Начать вход через GitHub и отменить его в мок-сценарии.',
        expected: ['Портал показывает сообщение об отмене и «Попробовать снова».']
      }
    ]
  },
  {
    name: 'Вход. Повтор после ошибки',
    priority: 'High',
    state: 'NotReady',
    preconditions: [loginPreconditions.loginWindow],
    steps: [
      {
        action: 'Начать вход через GitHub и воспроизвести ошибку в мок-сценарии.',
        expected: ['Портал показывает сообщение об ошибке и «Попробовать снова».']
      },
      {
        action: 'Восстановить успешный ответ мока, выбрать «Попробовать снова» и завершить вход.',
        expected: ['После проверки сессии открывается исходная страница.']
      }
    ]
  },
  {
    name: 'Вход. Сессия после обновления',
    priority: 'High',
    state: 'NotReady',
    steps: [
      {
        action: 'Войти через GitHub на моках с /login и обновить открывшийся профиль.',
        expected: ['После обновления видны действия владельца и область его аккаунта в хедере.']
      }
    ]
  },
  {
    name: 'Вход. Индексация',
    priority: 'Medium',
    state: 'NotReady',
    steps: [
      {
        action: 'Открыть /login и проверить директиву robots в документе.',
        expected: ['Страница содержит noindex.']
      }
    ]
  }
]);
