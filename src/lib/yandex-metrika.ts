import { createYandexMetrika } from '@siberiacancode/yandex-metrika';

import type { ProjectFramework, TaskApi, TaskLevel, TaskType } from '@/types';

const YANDEX_METRIKA_COUNTER_ID = 108002818;

interface GuideBadgeClickEvent {
  eventName: 'reachGoal';
  params: {
    tag: string;
  };
  target: 'guide_badge_click';
}

interface GuideSearchInputEvent {
  eventName: 'reachGoal';
  params: {
    search: string;
  };
  target: 'guide_search_input';
}

interface ProjectLinkClickEvent {
  eventName: 'reachGoal';
  params: {
    task: TaskType;
    username: string;
  };
  target: 'project_code_click';
}

interface ProjectContributeClickEvent {
  eventName: 'reachGoal';
  params: {
    placement: 'gallery' | 'subfooter';
  };
  target: 'project_contribute_click';
}

interface ProjectTaskFilterClickEvent {
  eventName: 'reachGoal';
  params: {
    task: TaskType;
  };
  target: 'project_task_filter_click';
}

interface ProjectFrameworkFilterClickEvent {
  eventName: 'reachGoal';
  params: {
    framework: ProjectFramework;
  };
  target: 'project_framework_filter_click';
}

interface TaskLevelChangeEvent {
  eventName: 'reachGoal';
  params: {
    level: TaskLevel;
  };
  target: 'task_level_change';
}

interface TaskApiChangeEvent {
  eventName: 'reachGoal';
  params: {
    api: TaskApi;
  };
  target: 'task_api_change';
}

export const yandexMetrika = createYandexMetrika<
  | GuideBadgeClickEvent
  | GuideSearchInputEvent
  | ProjectContributeClickEvent
  | ProjectFrameworkFilterClickEvent
  | ProjectLinkClickEvent
  | ProjectTaskFilterClickEvent
  | TaskApiChangeEvent
  | TaskLevelChangeEvent
>(YANDEX_METRIKA_COUNTER_ID);
