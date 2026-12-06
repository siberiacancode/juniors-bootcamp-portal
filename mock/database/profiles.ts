import type { ProfileProject } from '../../tmp/api/juniorsbootcamp-service/types';

import { JUNI_AVATARS } from '../../tmp/api/juniorsbootcamp-service/account-settings';
import {
  createProfileProjectFake,
  createRepositoryFake
} from '../../tmp/api/juniorsbootcamp-service/fakers';
import { getOrCreateAccount } from './accounts';

const junior = getOrCreateAccount('demo-free', 'junior');
junior.user.avatar = JUNI_AVATARS[0];

export const profileProjects = new Map<string, ProfileProject[]>([
  [
    junior.user.id,
    [
      createProfileProjectFake({
        id: 'pizza-baboon',
        repository: 'pizza-baboon',
        description: 'Каталог пиццы, конструктор и корзина интернет-магазина.',
        framework: 'next'
      }),
      createProfileProjectFake({
        id: 'willy-cinema',
        repository: 'willy-cinema',
        task: 'cinema',
        framework: 'vue'
      }),
      createProfileProjectFake({
        id: 'juniors-rent',
        repository: 'juniors-rent',
        description: 'Поиск и бронирование автомобилей.',
        task: 'cars',
        framework: 'unknown'
      }),
      createProfileProjectFake({
        id: 'board-game-club',
        repository: 'board-game-club',
        description: 'Каталог настольных игр и их подборок.',
        task: 'games',
        status: 'PENDING',
        framework: 'react'
      })
    ]
  ]
]);

export const unavailableProfiles = new Set<string>();

export const unavailableProfileProjects = new Set<string>();

export const deletedProfileProjectOwners = new Map<string, string>();

export const profileRepositories = [
  createRepositoryFake({
    name: 'pixel-shelf',
    description: 'Магазин игр со скидками, фильтрами по жанрам и вишлистом.',
    language: 'TypeScript',
    framework: 'react'
  }),
  createRepositoryFake({ name: 'private-project', isPublic: false }),
  createRepositoryFake({
    owner: 'juni-dev',
    name: 'delivery-demo',
    description: 'Калькулятор стоимости доставки.',
    language: 'JavaScript',
    framework: 'vue'
  }),
  createRepositoryFake({ owner: 'alex', name: 'games-demo' })
];
