'use client';

import { useDidUpdate, useInterval, useMediaQuery } from '@siberiacancode/reactuse';
import * as motion from 'motion/react-client';
import { useState } from 'react';

import { MascotDefaultIllustration } from '@/components/illustrations';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Typography
} from '@/components/ui';
import { IntlText } from '@/intl';
import { cn } from '@/lib/utils';

import type { Skill } from './types';

import { SkillProgress } from './components';
import { SKILL_AUTO_CHANGE_DELAY_SECONDS, SKILLS } from './constants';

export const SkillsSection = () => {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [activeSkillTitle, setActiveSkillTitle] = useState<Skill>(SKILLS[0].title);
  const activeSkill = SKILLS.find((skill) => skill.title === activeSkillTitle) ?? SKILLS[0];

  const interval = useInterval(() => {
    setActiveSkillTitle((skillTitle) => {
      const skillIndex = SKILLS.findIndex((skill) => skill.title === skillTitle);

      return SKILLS[(skillIndex + 1) % SKILLS.length].title;
    });
  }, SKILL_AUTO_CHANGE_DELAY_SECONDS * 1000);

  useDidUpdate(() => {
    interval.pause();
    const timeoutId = window.setTimeout(interval.resume);

    return () => window.clearTimeout(timeoutId);
  }, [activeSkillTitle]);

  return (
    <motion.section
      transition={{
        duration: 0.6
      }}
      className='relative grid gap-6 pt-52 lg:grid-cols-[minmax(0,560px)_1fr] lg:items-start lg:pt-0'
      id='skills'
      initial={{ opacity: 0, y: '20%' }}
      viewport={{ once: true }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <motion.div
        aria-hidden
        transition={{
          delay: 0.35,
          duration: 0.75,
          ease: [0.16, 1, 0.3, 1]
        }}
        className='pointer-events-none absolute top-0 left-1/2 z-0 -translate-x-1/2 select-none lg:-top-48 lg:right-22 lg:left-auto lg:translate-x-0'
        initial={{ opacity: 0, scale: 0.94, x: 24, y: 24, rotate: 4 }}
        viewport={{ once: true }}
        whileInView={{ opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 }}
      >
        <MascotDefaultIllustration className='h-67 w-auto' />
      </motion.div>

      <Accordion
        className='z-10'
        value={[activeSkillTitle]}
        onValueChange={([title]) => {
          const skill = SKILLS.find((item) => item.title === title);
          if (skill) setActiveSkillTitle(skill.title);
        }}
      >
        {SKILLS.map((skill) => (
          <AccordionItem
            key={skill.title}
            className={cn(
              isDesktop
                ? 'flex flex-col rounded-32 border-0 bg-secondary px-10 py-8'
                : 'rounded-32 border-0 bg-secondary p-6',
              'data-open:bg-(--color-olive-100) data-open:text-action-primary'
            )}
            value={skill.title}
          >
            <AccordionTrigger className='items-center text-inherit'>
              <Typography as='span' variant={isDesktop ? 'title-lg' : 'title-md'}>
                <IntlText path={skill.title} />
              </Typography>
            </AccordionTrigger>
            <AccordionContent className={cn('pt-2', !isDesktop && 'flex flex-col gap-6')}>
              {!isDesktop && (
                <div
                  className={cn(
                    'relative grid size-full gap-4 rounded-32 bg-secondary p-8',
                    'mt-6 bg-background p-6 sm:p-8'
                  )}
                >
                  <div className='grid h-52 overflow-hidden rounded-32 bg-background sm:h-64'>
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      key={skill.video}
                      aria-hidden='true'
                      className='size-full object-cover'
                      preload='metadata'
                      src={skill.video}
                    />
                  </div>

                  {activeSkillTitle === skill.title && (
                    <SkillProgress
                      key={activeSkillTitle}
                      className='right-4 bottom-4 size-6'
                      dotClassName='size-5'
                    />
                  )}
                </div>
              )}
              {isDesktop ? (
                <IntlText path={skill.description} />
              ) : (
                <Typography as='span' variant='body-sm'>
                  <IntlText path={skill.description} />
                </Typography>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className='z-10 hidden overflow-hidden lg:flex lg:self-start'>
        <div className='relative flex w-full items-center justify-center rounded-32 bg-secondary p-8'>
          <div className='h-80 w-full overflow-hidden rounded-32 bg-background xl:h-96'>
            <video
              autoPlay
              loop
              muted
              playsInline
              key={activeSkillTitle}
              aria-hidden='true'
              className='size-full object-cover'
              preload='metadata'
              src={activeSkill.video}
            />
          </div>

          <SkillProgress key={activeSkillTitle} />
        </div>
      </div>
    </motion.section>
  );
};
