import type { Metadata, Route } from 'next';

import { ArrowRightIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { DocsLayoutContent } from '@/components/docs';
import { GithubIcon } from '@/components/icons';
import { Button, Typography } from '@/components/ui';
import { IntlText } from '@/intl';
import { intl } from '@/intl/server';
import { cn } from '@/lib/utils';
import catalog from '@/public/skills/skills.json' with { type: 'json' };

import { SkillsInstall } from './_components/SkillsInstall';
import { getSkillGroups } from './_helpers/getSkillGroups';

const title = intl.formatMessage({ id: 'page.skills.metadata.title' });
const description = intl.formatMessage({
  id: 'page.skills.metadata.description'
});

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/skills' },
  openGraph: { title, description, url: '/skills' },
  twitter: { card: 'summary_large_image', title, description }
};

const SkillsPage = () => {
  const groups = getSkillGroups(catalog);

  return (
    <DocsLayoutContent className='overflow-visible max-lg:col-span-full max-lg:-mx-5 max-lg:border-t max-lg:border-border-soft max-lg:px-4 max-lg:pt-4 lg:max-w-none'>
      <section
        className='grid scroll-mt-32 overflow-hidden border border-border-soft md:grid-cols-[54.5%_45.5%]'
        id='overview'
      >
        <div className='min-w-0 p-5 md:border-r md:border-border-soft md:p-6 xl:p-10'>
          <Typography
            as='h1'
            className='text-[clamp(1.75rem,10vw,2.5rem)] font-extrabold tracking-tight md:text-[clamp(2rem,4.15vw,4rem)]'
            variant='heading-md'
          >
            <IntlText path='page.skills.title' />
          </Typography>
          <p className='mt-4 text-foreground/75 max-md:text-[14px]/[1.6] md:mt-5 xl:text-[18px]/7'>
            <IntlText path='page.skills.description' />
          </p>
          <div className='mt-6 flex flex-wrap gap-2 md:mt-7'>
            <Button
              asChild
              className='px-4 max-[360px]:px-2 max-[360px]:text-[12px] xl:h-11.5 xl:px-5 xl:text-[16px]'
            >
              <a href='#catalog'>
                <IntlText path='button.skillsCatalog' />
              </a>
            </Button>
            <Button
              asChild
              className='px-4 max-[360px]:px-2 max-[360px]:text-[12px] xl:h-11.5 xl:px-5 xl:text-[16px]'
              variant='secondary'
            >
              <a href='https://github.com/siberiacancode/agent-skills'>
                <GithubIcon /> <IntlText path='button.github' />
              </a>
            </Button>
          </div>
          <SkillsInstall />
        </div>
        <div className='flex justify-center overflow-hidden max-md:aspect-6/5 max-md:border-t max-md:border-border-soft'>
          <Image
            alt=''
            className='mx-auto w-[96%] self-start max-md:-translate-y-2 md:w-full md:translate-x-[3%] md:translate-y-[14%] md:scale-115 md:self-end'
            height={1272}
            sizes='(max-width: 767px) 90vw, 460px'
            src='/illustrations/mascot/robot.webp'
            width={1080}
          />
        </div>
      </section>
      <div className='mt-8 scroll-mt-24 divide-y divide-border-soft' id='catalog'>
        {groups.map((group, index) => (
          <section
            key={group.id}
            className='grid scroll-mt-20 gap-1 py-8 md:grid-cols-[30%_1fr] md:gap-10 md:py-10'
            id={group.id}
          >
            <div>
              <span className='font-mono text-[12px] text-foreground/70'>
                {String(index + 1).padStart(2, '0')}
              </span>
              <Typography
                as='h2'
                className='mt-1 font-extrabold max-md:text-[22px]/7'
                variant='title-md'
              >
                <IntlText path={group.title} />
              </Typography>
              <p className='mt-2 text-foreground/70 max-md:text-[14px]/[1.6]'>
                <IntlText path={group.description} />
              </p>
              {group.recommended && (
                <Link
                  className='mt-4 inline-flex items-center gap-2 text-[14px] hover:underline max-md:text-[13px]'
                  href={group.recommended.url as Route}
                >
                  <IntlText
                    values={{
                      command: <code>{group.recommended.command}</code>
                    }}
                    path='page.skills.recommended'
                  />
                  <ArrowRightIcon className='size-4' />
                </Link>
              )}
            </div>
            <div className='min-w-0 divide-y divide-border-soft'>
              {!!group.items.length &&
                group.items.map((skill) => (
                  <Link
                    key={skill.key}
                    className='group flex scroll-mt-24 items-center gap-3 px-1 py-3 hover:text-primary focus-visible:-outline-offset-2 md:gap-4 md:px-0 md:py-4'
                    href={skill.url as Route}
                    id={skill.key}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        'relative grid size-10.5 shrink-0 place-items-center md:size-12',
                        group.color
                      )}
                    >
                      <span
                        className='absolute inset-0 rounded-full bg-[conic-gradient(currentColor_0deg_75deg,#111_110deg,currentColor_155deg_230deg,white_250deg,currentColor_270deg,#111_300deg,currentColor)] transition group-hover:scale-110 group-hover:brightness-125 motion-safe:animate-[spin_6s_linear_infinite_paused] motion-safe:group-hover:running'
                        style={{ rotate: `${skill.angle}deg` }}
                      />
                      <span className='relative grid size-8.5 place-items-center rounded-full bg-background text-foreground md:size-10 dark:bg-[#161616]'>
                        <skill.icon className='size-4.5 md:size-5' />
                      </span>
                    </span>
                    <div className='min-w-0 flex-1 wrap-anywhere'>
                      <code className='block text-[11px] text-foreground/70 md:inline md:text-[12px]'>
                        {skill.command}
                      </code>
                      <h3 className='text-[18px] font-extrabold max-md:text-[15px]/5'>
                        <IntlText
                          path='page.skills.card.title'
                          values={{ command: skill.command }}
                        />
                      </h3>
                      <p className='mt-1 text-[14px] text-foreground/70 max-md:text-[12px]/[1.45]'>
                        {skill.descriptionPath &&
                        Object.hasOwn(intl.messages, skill.descriptionPath) ? (
                          <IntlText path={skill.descriptionPath as MessagePath} />
                        ) : (
                          skill.description
                        )}
                      </p>
                    </div>
                    <ArrowRightIcon className='hidden size-4 shrink-0 text-foreground/70 transition-transform group-hover:translate-x-1 md:block' />
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </div>
    </DocsLayoutContent>
  );
};

export default SkillsPage;
