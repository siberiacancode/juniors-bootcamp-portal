'use client';

import { parseAsStringLiteral, useQueryStates } from 'nuqs';
import { useIntl } from 'react-intl';

import type { Project, ProjectFramework, ProjectTask } from '@/types';

import { PROJECT_FRAMEWORKS } from '@/constants/projects';
import { yandexMetrika } from '@/lib/yandex-metrika';

const PROJECT_TASKS = ['delivery', 'cars', 'cinema', 'pizza', 'games'] as const;

const projectQueryParams = {
  task: parseAsStringLiteral(PROJECT_TASKS),
  framework: parseAsStringLiteral(PROJECT_FRAMEWORKS)
};

export const useGallerySection = (projects: Project[]) => {
  const intl = useIntl();
  const [queryParams, setQueryParams] = useQueryStates(projectQueryParams);
  const selectedTask = queryParams.task ?? 'all';
  const selectedFramework = queryParams.framework ?? 'all';
  const taskOptions = [
    { value: 'all', label: intl.formatMessage({ id: 'select.task.all' }) },
    ...PROJECT_TASKS.map((task) => ({
      value: task,
      label: intl.formatMessage({ id: `select.task.${task}` })
    }))
  ];
  const frameworkOptions = [
    { value: 'all', label: intl.formatMessage({ id: 'select.framework.all' }) },
    ...PROJECT_FRAMEWORKS.map((framework) => ({
      value: framework,
      label: intl.formatMessage({ id: `select.framework.${framework}` })
    }))
  ];

  const filteredProjects = projects.filter(
    (project) =>
      (!queryParams.task || project.task === queryParams.task) &&
      (!queryParams.framework || project.framework === queryParams.framework)
  );

  const onTaskChange = (value: string | null) => {
    if (value === null) return;

    const task = value === 'all' ? null : (value as ProjectTask);
    setQueryParams({ task });

    if (!task) return;

    yandexMetrika({
      eventName: 'reachGoal',
      target: 'project_task_filter_click',
      params: { task }
    });
  };

  const onFrameworkChange = (value: string | null) => {
    if (value === null) return;

    const framework = value === 'all' ? null : (value as ProjectFramework);
    setQueryParams({ framework });
    if (!framework) return;

    yandexMetrika({
      eventName: 'reachGoal',
      target: 'project_framework_filter_click',
      params: { framework }
    });
  };

  const onResetFilters = () => setQueryParams({ task: null, framework: null });

  const onProjectClick = (project: Project) =>
    yandexMetrika({
      eventName: 'reachGoal',
      target: 'project_code_click',
      params: { task: project.task, username: project.username }
    });

  const onContributeClick = () =>
    yandexMetrika({
      eventName: 'reachGoal',
      target: 'project_contribute_click',
      params: { placement: 'gallery' }
    });

  return {
    state: { selectedTask, selectedFramework, filteredProjects, taskOptions, frameworkOptions },
    functions: {
      onContributeClick,
      onFrameworkChange,
      onProjectClick,
      onResetFilters,
      onTaskChange
    }
  };
};
