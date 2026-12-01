import type { ProjectFramework } from '@/types';

import {
  AngularIcon,
  NextIcon,
  NuxtIcon,
  ReactIcon,
  ReatomIcon,
  VueIcon
} from '@/components/icons';

export const PROJECT_FRAMEWORKS = [
  'react',
  'reatom',
  'next',
  'vue',
  'nuxt',
  'angular'
] as const satisfies readonly ProjectFramework[];

export const PROJECT_FRAMEWORK_ICONS = {
  angular: AngularIcon,
  next: NextIcon,
  nuxt: NuxtIcon,
  react: ReactIcon,
  reatom: ReatomIcon,
  vue: VueIcon
} satisfies Record<ProjectFramework, typeof ReactIcon>;
