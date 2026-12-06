import { z } from 'zod';

import type { ProjectTask } from '@/types/projects';

export const PROFILE_PROJECT_TASKS = [
  'games',
  'pizza',
  'cars',
  'cinema',
  'delivery'
] as const satisfies readonly ProjectTask[];

export const addProfileProjectFormSchema = z.object({
  repository: z
    .string()
    .trim()
    .min(1, 'Введите имя репозитория.')
    .regex(/^(?!\.{1,2}$)[\w.-]{1,100}$/, 'Введите имя репозитория без ссылки и логина.'),
  task: z.string().pipe(z.enum(PROFILE_PROJECT_TASKS, { error: 'Выберите задание.' }))
});
