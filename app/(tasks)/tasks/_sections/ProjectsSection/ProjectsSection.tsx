'use client';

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
    <section
      aria-label={intl.formatMessage({ id: 'page.projects.galleryLabel' })}
      className='grid grid-cols-1 gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-10'
    >
      <Typography
        pixelify
        as='h2'
        className='max-w-170 text-[48px] uppercase sm:text-[80px]'
        variant='heading-xl'
      >
        <IntlText path='page.tasks.section.projects.title' />
      </Typography>

      {!!projects.length && (
        <Carousel
          options={{
            align: 'start',
            containScroll: 'trimSnaps',
            breakpoints: { '(min-width: 1024px)': { slidesToScroll: 3 } }
          }}
          aria-label={intl.formatMessage({ id: 'page.projects.galleryLabel' })}
          className='min-w-0 sm:col-span-2 sm:row-start-2'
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
                      <ProjectCardTitle>{title}</ProjectCardTitle>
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
        </Carousel>
      )}

      <Button asChild className='w-full sm:col-start-2 sm:row-start-1 sm:mb-2 sm:w-auto' size='lg'>
        <Link href='/projects'>
          <IntlText path='button.allProjects' />
        </Link>
      </Button>
    </section>
  );
};
