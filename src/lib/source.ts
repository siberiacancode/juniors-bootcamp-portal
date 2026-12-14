import { loader } from 'fumadocs-core/source';

import { guides, skills, tasks } from '@/.source/server';

export const guidesSource = loader({
  baseUrl: '/guides',
  source: guides.toFumadocsSource()
});

export const tasksSource = loader({
  source: tasks.toFumadocsSource(),
  baseUrl: '/tasks',
  url: (slugs) => `/tasks/${slugs.join('/')}`
});

export const skillsSource = loader({
  baseUrl: '/skills',
  source: skills.toFumadocsSource()
});
