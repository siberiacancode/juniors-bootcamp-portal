import { createPreconditions, createTestCases } from '@siberiacancode/autotest';

import { accountPreconditions } from '../preconditions';

const profileProjectPreconditions = createPreconditions({
  ownProfile: { action: 'Открыть свой публичный профиль.' },
  newProject: { action: 'Открыть свой профиль и нажать «Добавить проект».' },
  ownProject: { action: 'Открыть свой профиль с добавленным проектом.' }
});

export const cases = createTestCases([
  {
    name: 'Проекты профиля. Список. Данные',
    priority: 'High',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, profileProjectPreconditions.ownProfile],
    steps: [
      {
        action:
          'Открыть список с одобренными проектами и проектами на проверке. Сопоставить карточки с данными мок-профиля, включая репозитории без описания или известного стека.',
        expected: [
          'Количество карточек совпадает с числом проектов владельца. На карточке показаны задание и имя репозитория, название задания и описание из GitHub при наличии. Для известного стека показана его иконка. У проектов на проверке есть отметка «На проверке».'
        ]
      }
    ]
  },
  {
    name: 'Проекты профиля. Список. Видимость',
    priority: 'High',
    state: 'NotReady',
    steps: [
      {
        action:
          'Открыть один и тот же профиль с одобренными и ожидающими проверки проектами гостем и затем другим вошедшим пользователем.',
        expected: [
          'Оба посетителя видят только одобренные проекты и счётчик доступных им проектов. Действия владельца скрыты.'
        ]
      }
    ]
  },
  {
    name: 'Проекты профиля. Список. Дизайн',
    priority: 'Low',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, profileProjectPreconditions.ownProfile],
    steps: [
      {
        action:
          'При 1440, 1024 и 390 px открыть профиль с несколькими проектами и проверить сетку в обеих темах.',
        expected: [
          'Состав сетки соответствует референсам .ai/inputs/user-account-flow/03-profile/profile-own.png и profile-mobile.png. Сетка содержит три колонки на десктопе, две на планшете и одну на телефоне.'
        ]
      }
    ]
  },
  {
    name: 'Проекты профиля. Пустой список. Владелец. Дизайн',
    priority: 'Low',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession],
    steps: [
      {
        action: 'Открыть свой профиль без проектов.',
        expected: [
          'Показана иллюстрация папки и «Добавить проект» по референсу .ai/inputs/user-account-flow/03-profile/profile-empty.png.'
        ]
      }
    ]
  },
  {
    name: 'Проекты профиля. Пустой список. Посетитель. Дизайн',
    priority: 'Low',
    state: 'NotReady',
    steps: [
      {
        action: 'Открыть гостем профиль без одобренных проектов.',
        expected: ['Показаны иллюстрация папки и «Пока нет проектов». Действия владельца скрыты.']
      }
    ]
  },
  {
    name: 'Проекты профиля. Карточка. Ссылка на репозиторий',
    priority: 'Medium',
    state: 'NotReady',
    steps: [
      {
        action: 'Открыть одобренный проект из карточки в публичном профиле.',
        expected: ['Открывается репозиторий на GitHub, указанный в данных этой карточки.']
      }
    ]
  },
  {
    name: 'Проекты профиля. «Добавить проект». Открытие',
    priority: 'High',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, profileProjectPreconditions.ownProfile],
    steps: [
      {
        action: 'Нажать «Добавить проект».',
        expected: ['Открывается форма с полем репозитория и списком заданий.']
      }
    ]
  },
  {
    name: 'Проекты профиля. Добавление проекта. Дизайн',
    priority: 'Low',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, profileProjectPreconditions.newProject],
    steps: [
      {
        action: 'Проверить открытую форму при 1440, 1024 и 390 px в обеих темах.',
        expected: [
          'Оформление соответствует .ai/inputs/user-account-flow/03-profile/add-project-form.png и add-project-mobile.png. На телефоне открыта нижняя шторка.'
        ]
      }
    ]
  },
  {
    name: 'Проекты профиля. Добавление проекта. Данные формы',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, profileProjectPreconditions.newProject],
    steps: [
      {
        action: 'Проверить префикс поля и открыть список заданий.',
        expected: [
          'Префикс github.com/<логин GitHub>/ использует логин подключённого GitHub. Доступны задания портала с ID games, pizza, cars, cinema и delivery.'
        ]
      }
    ]
  },
  {
    name: 'Проекты профиля. Добавление проекта. Отправка',
    priority: 'High',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, profileProjectPreconditions.newProject],
    steps: [
      {
        action:
          'Ввести имя своего публичного репозитория, выбрать задание и нажать «Отправить на проверку».',
        expected: [
          'В профиле владельца появляется карточка выбранного задания и репозитория с отметкой «На проверке».'
        ]
      },
      {
        action: 'Обновить профиль, сохраняя ту же мок-сессию.',
        expected: ['Новая карточка остаётся в списке.']
      }
    ]
  },
  {
    name: 'Проекты профиля. Добавление проекта. Валидация',
    priority: 'High',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, profileProjectPreconditions.newProject],
    steps: [
      {
        action:
          'Отправить форму с выбранным заданием для чужого публичного, своего приватного и отсутствующего репозитория в отдельных запусках.',
        expected: [
          'Для каждого репозитория форма остаётся открытой и сохраняет имя и выбранное задание. Портал сообщает причину отклонения. Список проектов остаётся прежним.'
        ]
      }
    ]
  },
  {
    name: 'Проекты профиля. Добавление проекта. Повтор отправки',
    priority: 'High',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, profileProjectPreconditions.newProject],
    steps: [
      {
        action:
          'Отправить форму со своим публичным репозиторием и заданием при временном сбое сервиса.',
        expected: ['Форма сохраняет введённые значения. Портал предлагает повторить отправку.']
      },
      {
        action: 'Восстановить сервис и повторить отправку с сохранёнными значениями.',
        expected: ['Владелец видит карточку нового проекта на проверке.']
      }
    ]
  },
  {
    name: 'Проекты профиля. Добавление проекта. Escape',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, profileProjectPreconditions.newProject],
    steps: [
      {
        action: 'Переместить фокус в форму с клавиатуры и нажать Escape.',
        expected: ['Форма закрывается, фокус возвращается к «Добавить проект».']
      }
    ]
  },
  {
    name: 'Проекты профиля. Меню карточки. «Открыть на GitHub»',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, profileProjectPreconditions.ownProject],
    steps: [
      {
        action: 'С клавиатуры открыть меню ⋯ и выбрать «Открыть на GitHub».',
        expected: [
          'Кнопка меню имеет доступное название. Открывается GitHub-репозиторий этой карточки.'
        ]
      }
    ]
  },
  {
    name: 'Проекты профиля. Удаление проекта. Отмена',
    priority: 'Medium',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, profileProjectPreconditions.ownProject],
    steps: [
      {
        action: 'Выбрать «Удалить проект» в меню карточки и отменить действие в диалоге.',
        expected: ['Диалог закрывается, карточка остаётся в профиле.']
      }
    ]
  },
  {
    name: 'Проекты профиля. Удаление проекта. Подтверждение',
    priority: 'High',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, profileProjectPreconditions.ownProject],
    steps: [
      {
        action: 'Выбрать «Удалить проект» и подтвердить удаление. Задержать успешный ответ мока.',
        expected: ['Карточка остаётся видимой до ответа и исчезает после успешного ответа.']
      },
      {
        action: 'Обновить профиль в той же мок-сессии.',
        expected: ['Список загружается без удалённой карточки.']
      }
    ]
  },
  {
    name: 'Проекты профиля. Удаление проекта. Ошибка',
    priority: 'High',
    state: 'NotReady',
    preconditions: [accountPreconditions.ownerSession, profileProjectPreconditions.ownProject],
    steps: [
      {
        action: 'Подтвердить удаление проекта при временном сбое сервиса.',
        expected: ['Карточка остаётся в профиле.']
      }
    ]
  },
  {
    name: 'Проекты профиля. Изменение без прав владельца',
    priority: 'High',
    state: 'NotReady',
    steps: [
      {
        action:
          'В демо повторить запросы добавления и удаления проекта без сессии и от имени другого пользователя для чужого профиля.',
        expected: [
          'Мок-сервис отклоняет запросы, состав проектов исходного профиля остаётся прежним.'
        ]
      }
    ]
  }
]);
