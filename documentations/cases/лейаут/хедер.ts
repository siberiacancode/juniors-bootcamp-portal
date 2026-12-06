import { createPreconditions, createTestCases } from '@siberiacancode/autotest';

import { accountPreconditions } from '../preconditions';

const headerPreconditions = createPreconditions({
  home: { action: 'Открыть главную страницу /.' },
  search: { action: 'Открыть / и нажать кнопку поиска в хедере.' }
});

export const cases = createTestCases([
  {
    name: 'Хедер. Дизайн. Десктоп',
    preconditions: [headerPreconditions.home],
    steps: [
      {
        action:
          'Установить ширину 1440 px и проверить состав и расположение хедера в светлой и тёмной темах.',
        expected: [
          'Логотип jb, «Задания», «Документация», «Тестирование», «Open source», поле поиска, GitHub и переключатель темы расположены в порядке макета; контейнер не шире 1280 px. Внешний вид соответствует 01-closed-light.png и 08-closed-dark.png из .ai/inputs/header-kit.zip.'
        ]
      }
    ]
  },
  {
    name: 'Хедер. Логотип',
    steps: [{ action: 'На внутренней странице нажать логотип jb.', expected: ['Открывается /.'] }]
  },
  {
    name: 'Хедер. Тестирование',
    preconditions: [headerPreconditions.home],
    steps: [{ action: 'Нажать «Тестирование».', expected: ['Открывается /qa.'] }]
  },
  {
    name: 'Хедер. GitHub',
    preconditions: [headerPreconditions.home],
    steps: [
      {
        action: 'Нажать иконку GitHub.',
        expected: ['В новой вкладке открывается https://github.com/siberiacancode.']
      }
    ]
  },
  {
    name: 'Хедер. Меню. Открытие и закрытие',
    preconditions: [headerPreconditions.home],
    steps: [
      {
        action: 'Открыть «Задания» кликом, закрыть по Escape; повторить с кликом вне меню.',
        expected: [
          'После клика меню открыто и триггер активен; Escape и клик вне меню закрывают его.'
        ]
      }
    ]
  },
  {
    name: 'Хедер. Меню. Клавиатура',
    preconditions: [headerPreconditions.home],
    steps: [
      {
        action: 'С клавиатуры открыть выпадающее меню хедера и активировать доступную ссылку.',
        expected: [
          'Триггер и ссылки доступны с клавиатуры; открывается страница выбранного пункта.'
        ]
      }
    ]
  },
  {
    name: 'Хедер. Мобильное меню. Дизайн',
    preconditions: [headerPreconditions.home],
    steps: [
      {
        action:
          'При ширине 390 px открыть бургер и проверить состав и расположение листа в обеих темах.',
        expected: [
          'Меню занимает экран, прокручивается при нехватке высоты; страница за ним не прокручивается.'
        ]
      }
    ]
  },
  {
    name: 'Хедер. Мобильное меню. Закрытие',
    preconditions: [headerPreconditions.home],
    steps: [
      {
        action:
          'При ширине 390 px открыть бургер, закрыть его крестиком, затем открыть снова и выбрать ссылку.',
        expected: [
          'Крестик закрывает меню; после выбора ссылки меню закрывается и открывается выбранная страница.'
        ]
      }
    ]
  },
  {
    name: 'Хедер. Тема',
    preconditions: [headerPreconditions.home],
    steps: [
      {
        action:
          'Переключить тему на десктопе и мобильном экране, открыв меню на обоих экранах и поиск на десктопе.',
        expected: [
          'Выбранная тема применяется к хедеру, меню и десктопному поиску; текст и элементы управления читаемы.'
        ]
      }
    ]
  },
  {
    name: 'Хедер. Навигация. Доступные пункты',
    preconditions: [headerPreconditions.home],
    steps: [
      {
        action:
          'Открыть меню «Задания», «Документация» и «Open source» и последовательно выбрать доступные пункты.',
        expected: [
          'Задания ведут на /tasks/pizza, /tasks/cars, /tasks/cinema и /tasks/delivery; «Все задания» — на /tasks; «Гайды» — на /guides; внешние проекты открывают адреса из LINKS в новой вкладке.'
        ]
      }
    ]
  },
  {
    name: 'Хедер. Навигация. Недоступные пункты',
    preconditions: [headerPreconditions.home],
    steps: [
      {
        action:
          'Открыть меню «Задания» и «Документация», проверить «Магазин игр», «Скиллы» и «Архитектура».',
        expected: [
          'Пункты показаны приглушённым цветом, имеют aria-disabled и не ведут на страницу.'
        ]
      }
    ]
  },
  {
    name: 'Хедер. Поиск. Дизайн',
    preconditions: [headerPreconditions.search],
    steps: [
      {
        action: 'При ширине 1440 px проверить расположение и оформление окна поиска в обеих темах.',
        expected: [
          'Поле ввода, область результатов и подвал с текстом «Поиск от algolia» соответствуют 05-search-empty.png и 11-search-dark.png из .ai/inputs/header-kit.zip.'
        ]
      }
    ]
  },
  {
    name: 'Хедер. Поиск. Открытие',
    preconditions: [headerPreconditions.home],
    steps: [
      {
        action: 'На десктопе открыть поиск кнопкой, закрыть и повторить через Ctrl+K или ⌘K.',
        expected: ['Окно открывается обоими способами на десктопе; фокус установлен в поле ввода.']
      }
    ]
  },
  {
    name: 'Хедер. Поиск. Закрытие и фокус',
    preconditions: [headerPreconditions.search],
    steps: [
      {
        action: 'Закрыть поиск по Escape, затем повторить с кликом по подложке.',
        expected: ['Окно закрывается обоими способами; фокус возвращается к вызвавшему элементу.']
      }
    ]
  },
  {
    name: 'Хедер. Поиск. Состояния',
    preconditions: [headerPreconditions.search],
    steps: [
      {
        action:
          'Проверить пустой запрос, затем ввести запрос с результатами и запрос без совпадений.',
        expected: [
          'При пустом запросе показаны страницы заданий и гайдов из дерева навигации; при вводе виден индикатор загрузки, после ответа Algolia результаты добавляются в группу «Результаты поиска». При отсутствии совпадений показано «Ничего не найдено». В подвале показано «Поиск от algolia».'
        ]
      }
    ]
  },
  {
    name: 'Хедер. Поиск. Выбор результата с клавиатуры',
    preconditions: [headerPreconditions.search],
    steps: [
      {
        action:
          'Ввести запрос с несколькими результатами, выбрать результат стрелками и нажать Enter.',
        expected: [
          'Стрелки меняют выбранный результат; Enter открывает выбранную страницу или раздел.'
        ]
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. Гость. Десктоп',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [headerPreconditions.home],
    steps: [
      {
        action: 'При ширине 1440 и 1024 px проверить хедер в светлой и тёмной темах.',
        expected: ['В области аккаунта видна кнопка «Войти».']
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. Гость. Мобилка',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [headerPreconditions.home],
    steps: [
      {
        action: 'При ширине 390 px открыть бургер и проверить меню в обеих темах.',
        expected: ['Действие «Войти» видно внутри меню.']
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. Дизайн. Десктоп',
    priority: 'Low',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, headerPreconditions.home],
    steps: [
      {
        action: 'При ширине 1440 и 1024 px открыть меню аккаунта в обеих темах.',
        expected: [
          'Триггером служит аватар 40 px. Состав и расположение меню соответствуют .ai/inputs/user-account-flow/01-header/header-user-menu.png.'
        ]
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. Дизайн. Мобилка',
    priority: 'Low',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, headerPreconditions.home],
    steps: [
      {
        action: 'При ширине 390 px открыть бургер в обеих темах и прокрутить меню.',
        expected: [
          'Карточка с аватаром и кнопкой настроек стоит первой, «Выйти» завершает прокручиваемый список. Состав соответствует .ai/inputs/user-account-flow/01-header/header-user-mobile.png.'
        ]
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. Данные',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, headerPreconditions.home],
    steps: [
      {
        action:
          'Открыть область аккаунта и сопоставить её с текущим пользователем из GET /auth/me.',
        expected: ['В области аккаунта показаны его аватар и @ник.']
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. Проверка сессии',
    priority: 'Medium',
    state: 'NotReady',
    steps: [
      {
        action: 'Задержать ответ GET /auth/me и открыть главную страницу.',
        expected: ['До ответа видна нейтральная область аккаунта.']
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. Истечение сессии',
    priority: 'High',
    state: 'NotReady',
    steps: [
      {
        action: 'Открыть главную после истечения ранее выданной мок-сессии.',
        expected: ['GET /auth/me возвращает 401. Хедер предлагает «Войти».']
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. Повтор проверки сессии',
    priority: 'High',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession],
    steps: [
      {
        action: 'Открыть главную при временной ошибке GET /auth/me.',
        expected: ['Хедер сообщает о недоступности сервиса и предлагает повторить проверку.']
      },
      {
        action: 'Восстановить ответ сервиса и повторить проверку.',
        expected: ['Появляется область аккаунта владельца.']
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. Открытие входа',
    priority: 'High',
    state: 'NotReady',
    preconditions: [headerPreconditions.home],
    steps: [
      {
        action: 'Нажать «Войти» в десктопном хедере или в мобильном меню.',
        expected: ['На текущей странице открывается окно входа.']
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. «Профиль»',
    priority: 'High',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, headerPreconditions.home],
    steps: [
      {
        action:
          'Открыть меню аккаунта и выбрать «Профиль». На мобильном выбрать карточку пользователя.',
        expected: ['Меню закрывается и открывается /u/<ник> текущего пользователя.']
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. «Мои проекты»',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, headerPreconditions.home],
    steps: [
      {
        action: 'На десктопе выбрать «Мои проекты» в меню аккаунта.',
        expected: ['Меню закрывается и открывается /u/<ник>#projects текущего пользователя.']
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. «Настройки»',
    priority: 'High',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, headerPreconditions.home],
    steps: [
      {
        action: 'Выбрать «Настройки» в десктопном меню или кнопку настроек в мобильной карточке.',
        expected: ['Меню закрывается и открывается /settings.']
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. Меню. Escape',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, headerPreconditions.home],
    steps: [
      {
        action:
          'На десктопе с клавиатуры открыть меню аккаунта, переместить фокус по пунктам и нажать Escape.',
        expected: [
          'Пункты доступны с клавиатуры. Меню закрывается, фокус возвращается к кнопке с аватаром.'
        ]
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. Меню. Клик снаружи',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, headerPreconditions.home],
    steps: [
      {
        action: 'На десктопе открыть меню аккаунта и нажать за его пределами.',
        expected: ['Меню закрывается.']
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. Выход из своего профиля',
    priority: 'High',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession],
    steps: [
      {
        action:
          'Открыть свой профиль с проектом на проверке и выбрать «Выйти» в хедере. Проверить ответ, cookie и данные аккаунта в клиентском кеше.',
        expected: [
          'POST /auth/logout возвращает 204, cookie сессии и данные владельца в кеше очищены. Хедер предлагает «Войти». Профиль переключается на публичный вид, проект на проверке и действия владельца скрыты.'
        ]
      }
    ]
  },
  {
    name: 'Хедер. Аккаунт. Выход из настроек',
    priority: 'High',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession],
    steps: [
      {
        action: 'Открыть /settings и выбрать «Выйти» в хедере.',
        expected: [
          'Портал открывает /login. Повторное открытие /settings без входа ведёт на /login.'
        ]
      }
    ]
  }
]);
