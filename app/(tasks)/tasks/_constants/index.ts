import {
  MotorScooterIcon,
  PackageIcon,
  PizzaIcon,
  PopcornIcon,
  VideoGameIcon
} from '@/components/icons/fluent';
import { LINKS } from '@/constants';

export const FAQ_ITEMS = Array.from({ length: 6 }, (_, index) => ({
  question: `page.tasks.section.faq.${index}.question` as MessagePath,
  answer: `page.tasks.section.faq.${index}.answer` as MessagePath
}));

export const TASKS = {
  games: {
    id: 'games',
    tabColor: 'var(--color-purple-100)',
    icon: VideoGameIcon,
    title: 'page.tasks.cards.games.title',
    description: 'page.tasks.cards.games.description',
    href: '/tasks/games',
    backend: LINKS.TASKS.GAMES.BACKEND,
    design: LINKS.TASKS.GAMES.DESIGN
  },
  pizza: {
    id: 'pizza',
    tabColor: 'var(--color-red-100)',
    icon: PizzaIcon,
    title: 'page.tasks.cards.pizza.title',
    description: 'page.tasks.cards.pizza.description',
    href: '/tasks/pizza',
    backend: LINKS.TASKS.PIZZA.BACKEND,
    design: LINKS.TASKS.PIZZA.DESIGN
  },
  cars: {
    id: 'cars',
    tabColor: 'var(--color-blue-100)',
    icon: MotorScooterIcon,
    title: 'page.tasks.cards.cars.title',
    description: 'page.tasks.cards.cars.description',
    href: '/tasks/cars',
    backend: LINKS.TASKS.CARS.BACKEND,
    design: LINKS.TASKS.CARS.DESIGN
  },
  cinema: {
    id: 'cinema',
    tabColor: 'var(--color-pink-100)',
    icon: PopcornIcon,
    title: 'page.tasks.cards.cinema.title',
    description: 'page.tasks.cards.cinema.description',
    href: '/tasks/cinema',
    backend: LINKS.TASKS.CINEMA.BACKEND,
    design: LINKS.TASKS.CINEMA.DESIGN
  },
  delivery: {
    id: 'delivery',
    tabColor: 'var(--color-green-100)',
    icon: PackageIcon,
    title: 'page.tasks.cards.delivery.title',
    description: 'page.tasks.cards.delivery.description',
    href: '/tasks/delivery',
    backend: LINKS.TASKS.DELIVERY.BACKEND,
    design: LINKS.TASKS.DELIVERY.DESIGN
  }
} as const;
