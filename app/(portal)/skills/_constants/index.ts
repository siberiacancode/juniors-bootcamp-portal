import {
  AnchorIcon,
  BookOpenIcon,
  CodeXmlIcon,
  FilePenLineIcon,
  FileTextIcon,
  FlameIcon,
  FlaskConicalIcon,
  FolderPlusIcon,
  GraduationCapIcon,
  LanguagesIcon,
  ListChecksIcon,
  MicIcon,
  RouteIcon,
  SearchCheckIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  TestTubeIcon,
  TicketIcon
} from 'lucide-react';

import { ReactuseIcon } from '@/components/icons';

export const SKILL_GROUPS = {
  start: {
    id: 'start',
    title: 'page.skills.group.start.title',
    description: 'page.skills.group.start.description',
    color: 'text-[#00cce2]',
    skills: [{ key: 'workflow/setup', icon: SlidersHorizontalIcon }]
  },
  workflow: {
    id: 'workflow',
    title: 'page.skills.group.workflow.title',
    description: 'page.skills.group.workflow.description',
    color: 'text-[#ff5018]',
    skills: [
      { key: 'workflow/grill', icon: MicIcon },
      { key: 'workflow/refinement', icon: FileTextIcon },
      { key: 'workflow/tickets', icon: TicketIcon },
      { key: 'workflow/implementation', icon: CodeXmlIcon },
      { key: 'workflow/code-review', icon: SearchCheckIcon },
      { key: 'workflow/mr', icon: SparklesIcon },
      { key: 'workflow/mr-explain', icon: SparklesIcon }
    ]
  },
  docs: {
    id: 'docs',
    title: 'page.skills.group.docs.title',
    description: 'page.skills.group.docs.description',
    color: 'text-[#863afa]',
    skills: [
      { key: 'workflow/docs', icon: FilePenLineIcon },
      { key: 'workflow/docs-init', icon: FolderPlusIcon }
    ]
  },
  tests: {
    id: 'tests',
    title: 'page.skills.group.tests.title',
    description: 'page.skills.group.tests.description',
    color: 'text-[#00b574]',
    skills: [
      { key: 'workflow/testcase-analyze', icon: ListChecksIcon },
      { key: 'workflow/unit-test-analyze', icon: FlaskConicalIcon },
      { key: 'workflow/integration-test-analyze', icon: RouteIcon }
    ]
  },
  practices: {
    id: 'practices',
    title: 'page.skills.group.practices.title',
    description: 'page.skills.group.practices.description',
    color: 'text-[#2654e8]',
    skills: [
      { key: 'practices/juniors-best-practice', icon: GraduationCapIcon },
      { key: 'practices/react-hooks-best-practices', icon: AnchorIcon }
    ]
  },
  packages: {
    id: 'packages',
    title: 'page.skills.group.packages.title',
    description: 'page.skills.group.packages.description',
    color: 'text-[#ef9000]',
    skills: [{ key: 'packages/reactuse', icon: ReactuseIcon }]
  },
  shared: {
    id: 'shared',
    title: 'page.skills.group.shared.title',
    description: 'page.skills.group.shared.description',
    color: 'text-[#ef0066]',
    skills: [
      { key: 'shared/grilling', icon: FlameIcon },
      { key: 'shared/documentation', icon: BookOpenIcon },
      { key: 'shared/language', icon: LanguagesIcon },
      { key: 'shared/testing', icon: TestTubeIcon },
      { key: 'shared/coding', icon: SparklesIcon }
    ]
  }
} as const;

export const OTHER_SKILLS_GROUP = {
  id: 'other',
  title: 'page.skills.group.other.title',
  description: 'page.skills.group.other.description',
  color: 'text-[#75859c]'
} as const;
