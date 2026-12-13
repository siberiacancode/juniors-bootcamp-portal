import type { TaskType } from './tasks';

export type ProjectFramework = 'angular' | 'next' | 'nuxt' | 'react' | 'reatom' | 'vue';

export interface Project {
  framework: ProjectFramework;
  name: string;
  path: string;
  preview?: string;
  task: TaskType;
  username: string;
}
