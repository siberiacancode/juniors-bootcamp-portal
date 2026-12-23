import type { Metadata } from 'next';

import { getGuides } from '@/app/(portal)/(guides)/_helpers';
import { intl } from '@/intl/server';

import { CatalogSection, HeroSection, SkillsSection } from './_sections';

export const metadata: Metadata = {
  title: intl.formatMessage({ id: 'page.guides.metadata.title' }),
  description: intl.formatMessage({ id: 'page.guides.metadata.description' })
};

export const dynamic = 'force-dynamic';

const GuidesPage = async () => {
  const guides = await getGuides();

  return (
    <main className='content-container mt-16 mb-20 max-w-314 max-sm:px-4 sm:mb-30'>
      <HeroSection />
      <SkillsSection />
      <CatalogSection guides={guides} />
    </main>
  );
};

export default GuidesPage;
