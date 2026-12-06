import { createPreconditions, createTestCases } from '@siberiacancode/autotest';

import { accountPreconditions } from '../preconditions';

const settingsPreconditions = createPreconditions({
  openSettings: { action: 'Открыть /settings.' },
  editNickname: { action: 'Открыть окно смены ника.' },
  deleteAccount: { action: 'Нажать «Удалить аккаунт».' }
});

export const cases = createTestCases([
  {
    name: 'Настройки. Дизайн',
    priority: 'Low',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, settingsPreconditions.openSettings],
    steps: [
      {
        action: 'Проверить страницу при 1440, 1024 и 390 px в обеих темах.',
        expected: [
          'Аватар, ник, GitHub и «Удалить аккаунт» размещены по .ai/inputs/user-account-flow/04-settings/settings.png и settings-mobile.png.'
        ]
      }
    ]
  },
  {
    name: 'Настройки. Индексация',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, settingsPreconditions.openSettings],
    steps: [
      {
        action: 'Проверить директиву robots в документе.',
        expected: ['Страница содержит noindex.']
      }
    ]
  },
  {
    name: 'Настройки. Данные',
    priority: 'High',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, settingsPreconditions.openSettings],
    steps: [
      {
        action:
          'Сопоставить значения настроек с ответом GET /auth/me и записью GITHUB из GET /auth/identities. Использовать аккаунт, у которого логин GitHub отличается от ника.',
        expected: [
          'Аватар и ник совпадают с данными текущего пользователя. В строке GitHub показан username записи GITHUB в режиме чтения.'
        ]
      }
    ]
  },
  {
    name: 'Настройки. Смена аватара. Дизайн',
    priority: 'Low',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, settingsPreconditions.openSettings],
    steps: [
      {
        action: 'Открыть смену аватара при 1440, 1024 и 390 px в обеих темах.',
        expected: [
          'По .ai/inputs/user-account-flow/04-settings/settings-edit-avatar.png видны предпросмотр, буква ника и три лица Джуни. На телефоне форма открыта нижней шторкой.'
        ]
      }
    ]
  },
  {
    name: 'Настройки. Смена аватара. Сохранение',
    priority: 'High',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, settingsPreconditions.openSettings],
    steps: [
      {
        action: 'В окне смены аватара выбрать лицо Джуни.',
        expected: ['Предпросмотр показывает выбранное лицо.']
      },
      {
        action: 'Сохранить выбор.',
        expected: ['В настройках, профиле и хедере отображается выбранное лицо.']
      },
      {
        action: 'Выбрать и сохранить вариант с буквой.',
        expected: [
          'В настройках, профиле и хедере отображается первая буква текущего ника на цветном фоне.'
        ]
      }
    ]
  },
  {
    name: 'Настройки. Смена аватара. Отмена',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, settingsPreconditions.openSettings],
    steps: [
      {
        action: 'Выбрать другой аватар в окне и нажать «Отмена».',
        expected: ['Окно закрывается, в настройках показан исходный аватар.']
      }
    ]
  },
  {
    name: 'Настройки. Смена ника. Дизайн',
    priority: 'Low',
    state: 'NotReady',
    preconditions: [
      accountPreconditions.ownerSession,
      settingsPreconditions.openSettings,
      settingsPreconditions.editNickname
    ],
    steps: [
      {
        action: 'Проверить окно при 1440, 1024 и 390 px в обеих темах.',
        expected: [
          'Видны поле ника и предупреждение о смене публичной ссылки по .ai/inputs/user-account-flow/04-settings/settings-edit-nick.png. На телефоне открыта нижняя шторка.'
        ]
      }
    ]
  },
  {
    name: 'Настройки. Смена ника. Escape',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, settingsPreconditions.openSettings],
    steps: [
      {
        action:
          'С клавиатуры открыть окно смены ника кнопкой редактирования, переместить фокус в поле и нажать Escape.',
        expected: [
          'У кнопки есть доступное название. Окно закрывается, фокус возвращается к кнопке редактирования ника.'
        ]
      }
    ]
  },
  {
    name: 'Настройки. Смена ника. Валидация формата',
    priority: 'High',
    state: 'NotReady',
    preconditions: [
      accountPreconditions.ownerSession,
      settingsPreconditions.openSettings,
      settingsPreconditions.editNickname
    ],
    steps: [
      {
        action:
          'Поочерёдно ввести 2 и 21 латинский символ, ник с пробелом, с кириллицей и с дефисом. Затем проверить свободные ники из 3 и 20 символов, используя латинские буквы, цифры и _.',
        expected: [
          'Для неподходящих значений у поля показана ошибка, «Сменить ник» недоступна. Для новых ников допустимого формата и длины «Сменить ник» доступна.'
        ]
      }
    ]
  },
  {
    name: 'Настройки. Смена ника. Текущее значение',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [
      accountPreconditions.ownerSession,
      settingsPreconditions.openSettings,
      settingsPreconditions.editNickname
    ],
    steps: [
      {
        action: 'Ввести текущий ник.',
        expected: ['«Сменить ник» недоступна.']
      }
    ]
  },
  {
    name: 'Настройки. Смена ника. Занятый ник',
    priority: 'High',
    state: 'NotReady',
    preconditions: [
      accountPreconditions.ownerSession,
      settingsPreconditions.openSettings,
      settingsPreconditions.editNickname
    ],
    steps: [
      {
        action: 'Ввести ник другого мок-пользователя допустимого формата и нажать «Сменить ник».',
        expected: [
          'У поля показана ошибка занятости. В меню хедера и по исходному публичному адресу сохраняется текущий ник владельца.'
        ]
      }
    ]
  },
  {
    name: 'Настройки. Смена ника. Новый публичный адрес',
    priority: 'High',
    state: 'NotReady',
    preconditions: [
      accountPreconditions.ownerSession,
      settingsPreconditions.openSettings,
      settingsPreconditions.editNickname
    ],
    steps: [
      {
        action: 'Сохранить свободный ник допустимого формата и открыть меню аккаунта.',
        expected: [
          'Меню показывает новый @ник. «Профиль» и «Мои проекты» ведут на /u/<новый ник> и /u/<новый ник>#projects.'
        ]
      },
      {
        action: 'Открыть новый адрес профиля и затем проверить исходный адрес напрямую.',
        expected: [
          'По новому адресу открыт профиль этого пользователя. Исходный адрес возвращает 404.'
        ]
      }
    ]
  },
  {
    name: 'Настройки. Удаление аккаунта. Дизайн',
    priority: 'Low',
    state: 'NotReady',
    preconditions: [
      accountPreconditions.ownerSession,
      settingsPreconditions.openSettings,
      settingsPreconditions.deleteAccount
    ],
    steps: [
      {
        action: 'Проверить открытый диалог на десктопе, планшете и при 390 px в обеих темах.',
        expected: [
          'Диалог соответствует .ai/inputs/user-account-flow/04-settings/settings-delete-account.png и объясняет, что удаляются профиль, ник и проекты профиля. На телефоне открыта нижняя шторка.'
        ]
      }
    ]
  },
  {
    name: 'Настройки. Удаление аккаунта. Отмена',
    priority: 'High',
    state: 'NotReady',
    preconditions: [
      accountPreconditions.ownerSession,
      settingsPreconditions.openSettings,
      settingsPreconditions.deleteAccount
    ],
    steps: [
      {
        action: 'Отменить удаление.',
        expected: ['Диалог закрывается. Сессия активна, публичный профиль доступен.']
      }
    ]
  },
  {
    name: 'Настройки. Удаление аккаунта. Подтверждение',
    priority: 'High',
    state: 'NotReady',
    preconditions: [
      accountPreconditions.ownerSession,
      settingsPreconditions.openSettings,
      settingsPreconditions.deleteAccount
    ],
    steps: [
      {
        action: 'Подтвердить удаление и дождаться ответа сервиса.',
        expected: ['Открывается /. В хедере доступно «Войти».']
      },
      {
        action: 'Открыть прежний адрес профиля и затем /settings.',
        expected: [
          'Публичный профиль по прежнему адресу возвращает 404. При открытии /settings портал переводит на /login.'
        ]
      }
    ]
  },
  {
    name: 'Настройки. Удаление аккаунта. Повтор после ошибки',
    priority: 'High',
    state: 'NotReady',
    preconditions: [
      accountPreconditions.ownerSession,
      settingsPreconditions.openSettings,
      settingsPreconditions.deleteAccount
    ],
    steps: [
      {
        action: 'Подтвердить удаление при временном сбое сервиса.',
        expected: ['Диалог остаётся открыт, видна ошибка и доступно повторное подтверждение.']
      },
      {
        action: 'Восстановить сервис и повторить подтверждение.',
        expected: ['Портал открывает главную, сессия завершается.']
      }
    ]
  }
]);
