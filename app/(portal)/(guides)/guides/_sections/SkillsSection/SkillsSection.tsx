import Image from 'next/image';

import { IntlText } from '@/intl';

import { SkillsInstall } from './components/SkillsInstall';

export const SkillsSection = () => (
  <section className='mb-16 grid border border-border-soft md:mb-20 md:grid-cols-[minmax(0,1fr)_36.5%]'>
    <div className='min-w-0 px-5 py-6 lg:px-9 lg:py-7'>
      <h2 className='text-[24px]/8 font-bold md:text-[32px]/10'>
        <IntlText path='page.guides.install.title' />
      </h2>
      <div className='mt-2 max-w-140'>
        <p className='mb-5 text-[14px]/5 font-medium tracking-wide text-surface md:text-[16px]/6 dark:text-muted-fg'>
          <IntlText path='page.guides.install.description' />
        </p>
        <SkillsInstall />
      </div>
    </div>
    <div className='relative overflow-hidden border-border-soft max-md:aspect-3/2 max-md:border-t md:border-l'>
      <Image
        alt=''
        className='absolute top-[-4%] left-1/2 w-[85%] max-w-none -translate-x-1/2 md:top-1/2 md:left-[54%] md:w-[105%] md:translate-y-[-38%]'
        height={1272}
        loading='eager'
        sizes='(max-width: 767px) 85vw, 460px'
        src='/illustrations/mascot/robot.webp'
        width={1080}
      />
    </div>
  </section>
);
