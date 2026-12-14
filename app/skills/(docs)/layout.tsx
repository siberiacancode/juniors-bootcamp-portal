import type { PropsWithChildren } from 'react';

import { DocsLayout } from '@/components/docs';
import skills from '@/public/skills/skills.json' with { type: 'json' };

import { SkillsSidebar } from './_components/SkillsSidebar';
import { getSkillGroups } from './_helpers/getSkillGroups';

const SkillsLayout = ({ children }: PropsWithChildren) => {
  const skillGroups = getSkillGroups(skills).map(({ id, title, items }) => ({
    id,
    title,
    items: items.map(({ command, description, key, url }) => ({
      command,
      description,
      key,
      url
    }))
  }));

  return (
    <>
      <style>{':root { --width-default: 90rem; }'}</style>

      <DocsLayout className='max-lg:mt-3 max-lg:grid-cols-[minmax(0,1fr)_auto] max-lg:gap-x-0 max-lg:gap-y-2.5 lg:my-10 xl:gap-x-11'>
        <SkillsSidebar groups={skillGroups} />
        {children}
      </DocsLayout>
    </>
  );
};

export default SkillsLayout;
