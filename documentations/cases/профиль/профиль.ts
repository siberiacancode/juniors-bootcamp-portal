import { createTestCases } from '@siberiacancode/autotest';

import { accountPreconditions } from '../preconditions';

export const cases = createTestCases([
  {
    name: 'Профиль. Дизайн',
    priority: 'Low',
    state: 'NotReady',
    steps: [
      {
        action:
          'Открыть профиль владельцем при 1440 px, гостем при 1024 px и профиль при 390 px. Проверить оба цветовых режима.',
        expected: [
          'Шапка и действия соответствуют .ai/inputs/user-account-flow/03-profile/profile-own.png, profile-other.png и profile-mobile.png.'
        ]
      }
    ]
  },
  {
    name: 'Профиль. Данные',
    priority: 'High',
    state: 'NotReady',
    steps: [
      {
        action:
          'Открыть /u/<ник> напрямую гостем с профилем, у которого логин GitHub отличается от ника.',
        expected: [
          'Аватар и @ник совпадают с данными запрошенного профиля. Плашка показывает логин GitHub из данных этого профиля. Счётчик соответствует количеству доступных этому посетителю проектов.'
        ]
      }
    ]
  },
  {
    name: 'Профиль. Ссылка на GitHub',
    priority: 'Medium',
    state: 'NotReady',
    steps: [
      {
        action: 'Открыть публичный профиль и активировать ссылку с логином GitHub.',
        expected: ['Открывается https://github.com/<логин GitHub> владельца.']
      }
    ]
  },
  {
    name: 'Профиль. Копирование ссылки',
    priority: 'Medium',
    state: 'NotReady',
    steps: [
      {
        action:
          'Как гость и как другой вошедший пользователь открыть профиль и выбрать «Скопировать ссылку».',
        expected: [
          'В буфере обмена полный адрес открытого публичного профиля. Портал подтверждает копирование.'
        ]
      }
    ]
  },
  {
    name: 'Профиль. Настройки владельца',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession],
    steps: [
      {
        action: 'Открыть свой профиль, найти кнопку настроек с клавиатуры и активировать её.',
        expected: ['Кнопка имеет доступное название. Открывается /settings.']
      }
    ]
  },
  {
    name: 'Профиль. Неизвестный ник',
    priority: 'High',
    state: 'NotReady',
    steps: [
      {
        action: 'В адресной строке открыть /u/<ник>, подставив отсутствующий в моках ник.',
        expected: ['Портал показывает страницу 404.']
      }
    ]
  },
  {
    name: 'Профиль. Повтор загрузки',
    priority: 'High',
    state: 'NotReady',
    steps: [
      {
        action: 'Открыть существующий профиль при временной ошибке сервиса.',
        expected: ['Портал сообщает об ошибке загрузки и предлагает повторить запрос.']
      },
      {
        action: 'Восстановить успешный ответ и повторить загрузку.',
        expected: ['Портал показывает запрошенный профиль.']
      }
    ]
  },
  {
    name: 'Профиль. Метаданные',
    priority: 'Medium',
    state: 'NotReady',
    steps: [
      {
        action:
          'Открыть публичный профиль и проверить заголовок вкладки и директиву robots в документе.',
        expected: ['В title используется ник открытого профиля. Страница содержит noindex.']
      }
    ]
  },
  {
    name: 'Профиль. Яндекс Метрика. Согласие',
    priority: 'Medium',
    state: 'NotReady',
    steps: [
      {
        action:
          'В production-сборке открыть профиль в браузере без сохранённого согласия и проверить загрузку Метрики.',
        expected: ['Метрика отключена.']
      },
      {
        action: 'Нажать «Принять» в уведомлении о cookies.',
        expected: ['Загружается действующий счётчик Яндекс Метрики.']
      }
    ]
  }
]);
