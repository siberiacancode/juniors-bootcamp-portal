import { LINKS } from '@/constants';

export const TAGS = [
  {
    href: LINKS.CONTENT.DESIGN,
    title: 'page.tasks.tag.design'
  },
  {
    href: LINKS.CONTENT.API,
    title: 'page.tasks.tag.api'
  },
  {
    href: LINKS.SOCIAL.GITHUB,
    title: 'page.tasks.tag.github'
  }
  // {
  //   href: '',
  //   title: 'page.tasks.tag.actualStack'
  // },
  // {
  //   href: '',
  //   title: 'page.tasks.tag.workWithGit'
  // }
] as const;

export const FAQ_ITEMS = Array.from({ length: 6 }, (_, index) => ({
  question: `page.tasks.section.faq.${index}.question` as MessagePath,
  answer: `page.tasks.section.faq.${index}.answer` as MessagePath
}));

export const TASKS = [
  {
    id: 'games',
    tabColor: 'var(--color-purple-100)',
    emoji: '🎮',
    title: 'page.tasks.cards.games.title',
    description: 'page.tasks.cards.games.description',
    href: '/tasks/games',
    backend: LINKS.TASKS.GAMES.BACKEND,
    design: LINKS.TASKS.GAMES.DESIGN
  },
  {
    id: 'pizza',
    tabColor: 'var(--color-red-100)',
    emoji: '🍕',
    title: 'page.tasks.cards.pizza.title',
    description: 'page.tasks.cards.pizza.description',
    href: '/tasks/pizza',
    backend: LINKS.TASKS.PIZZA.BACKEND,
    design: LINKS.TASKS.PIZZA.DESIGN
  },
  {
    id: 'cars',
    tabColor: 'var(--color-blue-100)',
    emoji: '🏍️',
    title: 'page.tasks.cards.cars.title',
    description: 'page.tasks.cards.cars.description',
    href: '/tasks/cars',
    backend: LINKS.TASKS.CARS.BACKEND,
    design: LINKS.TASKS.CARS.DESIGN
  },
  {
    id: 'cinema',
    tabColor: 'var(--color-pink-100)',
    emoji: '🍿',
    title: 'page.tasks.cards.cinema.title',
    description: 'page.tasks.cards.cinema.description',
    href: '/tasks/cinema',
    backend: LINKS.TASKS.CINEMA.BACKEND,
    design: LINKS.TASKS.CINEMA.DESIGN
  },
  {
    id: 'delivery',
    tabColor: 'var(--color-green-100)',
    emoji: '📦',
    title: 'page.tasks.cards.delivery.title',
    description: 'page.tasks.cards.delivery.description',
    href: '/tasks/delivery',
    backend: LINKS.TASKS.DELIVERY.BACKEND,
    design: LINKS.TASKS.DELIVERY.DESIGN
  }
] as const;
