import type { Metadata } from 'next';

import type { Project } from '@/types';

import { intl } from '@/intl/server';
import projects from '@/public/projects/projects.json' with { type: 'json' };

import {
  FAQSection,
  HeroSection,
  HowToPassSection,
  PhilosophySection,
  ProjectsSection,
  TaskSelectionSection
} from './_sections';

export const metadata: Metadata = {
  title: intl.formatMessage({ id: 'page.tasks.metadata.title' }),
  description: intl.formatMessage({ id: 'page.tasks.metadata.description' })
};

const TasksPage = () => (
  <main className='content-container mt-10 mb-18 flex flex-col gap-18 sm:mt-12 sm:mb-24 sm:gap-22'>
    <div className='flex flex-col gap-10 sm:gap-14'>
      <HeroSection />
      <TaskSelectionSection />
    </div>

    <PhilosophySection />
    <HowToPassSection />
    {!!projects.length && <ProjectsSection projects={(projects as Project[]).slice(0, 9)} />}

    <FAQSection />
  </main>
);

export default TasksPage;
