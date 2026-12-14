'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { useIntl } from 'react-intl';

import type { Project } from '@/types';

import { GithubIcon } from '@/components/icons';
import {
  Button,
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  ProjectCard,
  ProjectCardActions,
  ProjectCardAuthor,
  ProjectCardCodeLink,
  ProjectCardContent,
  ProjectCardFramework,
  ProjectCardTitle,
  Typography
} from '@/components/ui';
import { LINKS } from '@/constants';
import { PROJECT_FRAMEWORK_ICONS } from '@/constants/projects';
import { IntlText } from '@/intl';
import { yandexMetrika } from '@/lib/yandex-metrika';

interface ProjectsSectionProps {
  projects: Project[];
}

export const ProjectsSection = ({ projects }: ProjectsSectionProps) => {
  const intl = useIntl();

  return (
    <motion.section
      className='grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end'
      initial={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <Typography
        pixelify
        as='h2'
        className='text-[clamp(36px,6.6vw,96px)] uppercase md:text-[clamp(36px,6.6vw,96px)]'
        variant='heading-xl'
      >
        <IntlText path='page.home.section.projects.title' />
      </Typography>

      <Carousel
        options={{
          align: 'start',
          containScroll: 'trimSnaps',
          breakpoints: { '(min-width: 1024px)': { slidesToScroll: 3 } }
        }}
        aria-label={intl.formatMessage({ id: 'page.projects.galleryLabel' })}
        className='min-w-0 md:col-span-2 md:row-start-2'
      >
        <CarouselContent>
          {projects.map((project) => {
            const title =
              project.name.trim() || intl.formatMessage({ id: `select.task.${project.task}` });
            const FrameworkIcon = PROJECT_FRAMEWORK_ICONS[project.framework];

            return (
              <CarouselItem
                key={`${project.username}-${project.path}`}
                aria-label={`${project.username}: ${title}`}
                className='basis-[88%] lg:basis-1/3'
              >
                <ProjectCard className='h-full'>
                  <ProjectCardContent>
                    <ProjectCardAuthor>@{project.username}</ProjectCardAuthor>
                    <ProjectCardTitle render={<h3 />}>{title}</ProjectCardTitle>
                    <ProjectCardActions>
                      <ProjectCardCodeLink
                        aria-label={intl.formatMessage(
                          { id: 'page.projects.codeLabel' },
                          { name: title, username: project.username }
                        )}
                        href={`${LINKS.PROJECTS.REPOSITORY}/tree/main/${project.path}`}
                        rel='noopener noreferrer'
                        target='_blank'
                        onClick={() =>
                          yandexMetrika({
                            eventName: 'reachGoal',
                            target: 'project_code_click',
                            params: { task: project.task, username: project.username }
                          })
                        }
                      >
                        <GithubIcon aria-hidden='true' />
                      </ProjectCardCodeLink>
                      <ProjectCardFramework
                        title={intl.formatMessage({
                          id: `select.framework.${project.framework}`
                        })}
                      >
                        <FrameworkIcon aria-hidden='true' />
                      </ProjectCardFramework>
                    </ProjectCardActions>
                  </ProjectCardContent>
                </ProjectCard>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselDots
          activeClassName='w-7 rounded-full bg-foreground'
          inactiveClassName='bg-border-soft'
        />
        <motion.div
          aria-hidden='true'
          className='pointer-events-none mt-3 flex w-fit items-end gap-3 sm:mt-0'
          initial='hidden'
          viewport={{ once: true, amount: 0.6 }}
          whileInView='visible'
        >
          <motion.span
            className='-rotate-4 font-pixelify-sans text-[19px] whitespace-nowrap'
            transition={{ delay: 0.85, duration: 0.35 }}
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          >
            <IntlText path='page.home.section.projects.hint' />
          </motion.span>
          <svg
            aria-hidden='true'
            className='mb-2 h-12 w-16 sm:h-16 sm:w-22'
            fill='none'
            preserveAspectRatio='none'
            stroke='currentColor'
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2.6}
            viewBox='0 0 88 64'
          >
            <motion.path
              variants={{
                hidden: { opacity: 0, pathLength: 0 },
                visible: { opacity: 1, pathLength: 1 }
              }}
              d='M2 60 C36 61 66 40 80 4'
              transition={{ delay: 0.3, duration: 0.38, ease: 'easeOut' }}
              vectorEffect='non-scaling-stroke'
            />
            <motion.path
              variants={{
                hidden: { opacity: 0, pathLength: 0 },
                visible: { opacity: 1, pathLength: 1 }
              }}
              d='M68 16 L80 4 L86 20'
              transition={{ delay: 0.68, duration: 0.17, ease: 'easeOut' }}
              vectorEffect='non-scaling-stroke'
            />
          </svg>
        </motion.div>
      </Carousel>

      <Button asChild className='w-full md:col-start-2 md:row-start-1 md:mb-2 md:w-auto' size='lg'>
        <Link href='/projects'>
          <IntlText path='button.allProjects' />
        </Link>
      </Button>
    </motion.section>
  );
};
