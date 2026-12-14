import type { Metadata } from 'next';

import type { Project } from '@/types';

import { intl } from '@/intl/server';
import projects from '@/public/projects/projects.json' with { type: 'json' };

import {
  BentoSection,
  FAQSection,
  HeroSection,
  ProjectsSection,
  SubfooterSection
} from './_sections';

export const metadata: Metadata = {
  title: intl.formatMessage({ id: 'page.home.metadata.title' }),
  description: intl.formatMessage({ id: 'page.home.metadata.description' })
};

const HomePage = () => (
  <>
    <main className='content-container'>
      <HeroSection />

      <div className='flex flex-col gap-14 sm:gap-24 lg:px-3 lg:pt-24'>
        <BentoSection />

        {!!projects.length && <ProjectsSection projects={(projects as Project[]).slice(0, 9)} />}

        <FAQSection />
      </div>
    </main>

    <SubfooterSection />
  </>
);

export default HomePage;
