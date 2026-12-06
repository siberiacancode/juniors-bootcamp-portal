import { Menu } from '@base-ui/react/menu';
import { ClockIcon, ExternalLinkIcon, MoreHorizontalIcon, Trash2Icon } from 'lucide-react';
import { useRef } from 'react';

import type { ProfileProject } from '@/tmp/api/juniorsbootcamp-service/types';
import type { ProjectFramework } from '@/types/projects';

import { GithubIcon } from '@/components/icons';
import { Badge } from '@/components/ui/badge';
import { IconButton } from '@/components/ui/icon-button';
import {
  ProjectCard,
  ProjectCardActions,
  ProjectCardCodeLink,
  ProjectCardContent,
  ProjectCardFramework,
  ProjectCardTitle
} from '@/components/ui/project-card';
import { PROJECT_FRAMEWORK_ICONS } from '@/constants/projects';
import { IntlText } from '@/intl';
import { cn } from '@/lib/utils';

const MENU_ITEM_CLASS =
  'flex min-h-10 cursor-pointer items-center gap-2.5 rounded-12 px-3 text-[14px] outline-none data-highlighted:bg-secondary data-highlighted:outline-1 data-highlighted:-outline-offset-1 data-highlighted:outline-foreground/40';

interface ProfileProjectCardProps {
  githubLogin: string;
  project: ProfileProject;
  onDelete?: (trigger: HTMLButtonElement | null) => void;
}

export const ProfileProjectCard = ({ githubLogin, project, onDelete }: ProfileProjectCardProps) => {
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const FrameworkIcon =
    project.framework && Object.hasOwn(PROJECT_FRAMEWORK_ICONS, project.framework)
      ? PROJECT_FRAMEWORK_ICONS[project.framework as ProjectFramework]
      : null;
  const repositoryUrl = `https://github.com/${encodeURIComponent(githubLogin)}/${encodeURIComponent(project.repository)}`;

  return (
    <ProjectCard className='h-full p-6 sm:p-6'>
      <ProjectCardContent className='min-h-0 flex-1 gap-3 p-0 sm:min-h-0 sm:gap-3 md:min-h-30'>
        <div className='flex items-start justify-between gap-2'>
          <ProjectCardTitle
            className='font-overpass-mono text-[18px]/6 wrap-anywhere sm:text-[18px]/6'
            render={<h3 />}
          >
            <span className='font-normal text-foreground/70'>{project.task}/</span>
            {project.repository}
          </ProjectCardTitle>
          {onDelete ? (
            <Menu.Root>
              <Menu.Trigger
                ref={menuTriggerRef}
                render={
                  <IconButton
                    rounded
                    className='-my-1 hover:bg-background'
                    size='sm'
                    variant='ghost'
                  />
                }
                aria-label={`Действия с проектом ${project.repository}`}
              >
                <MoreHorizontalIcon aria-hidden='true' />
              </Menu.Trigger>
              <Menu.Portal>
                <Menu.Positioner align='end' className='z-50' sideOffset={5}>
                  <Menu.Popup className='w-55 rounded-20 border border-border-soft bg-background p-1.5 shadow-lg outline-none'>
                    <Menu.LinkItem
                      closeOnClick
                      className={MENU_ITEM_CLASS}
                      href={repositoryUrl}
                      rel='noreferrer'
                      target='_blank'
                    >
                      <ExternalLinkIcon aria-hidden='true' className='size-4' />
                      Открыть на GitHub
                    </Menu.LinkItem>
                    <Menu.Item
                      className={cn(MENU_ITEM_CLASS, 'text-(--color-red-700) dark:text-danger')}
                      onClick={() => onDelete(menuTriggerRef.current)}
                    >
                      <Trash2Icon aria-hidden='true' className='size-4' />
                      Удалить проект
                    </Menu.Item>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          ) : null}
        </div>
        {project.description ? (
          <p className='text-[14px]/5 text-foreground/70'>{project.description}</p>
        ) : null}
        <ProjectCardActions className='flex-wrap gap-3 pt-2 text-[13px]/5 text-foreground/70'>
          <ProjectCardCodeLink
            aria-label={`Репозиторий ${project.repository} на GitHub`}
            className='text-foreground [&>svg]:size-5'
            href={repositoryUrl}
            rel='noreferrer'
            target='_blank'
          >
            <GithubIcon aria-hidden='true' />
          </ProjectCardCodeLink>
          {FrameworkIcon ? (
            <ProjectCardFramework
              aria-label={project.framework ?? undefined}
              className='[&>svg]:size-5'
              role='img'
              title={project.framework ?? undefined}
            >
              <FrameworkIcon aria-hidden='true' />
            </ProjectCardFramework>
          ) : null}
          {project.status === 'PENDING' ? (
            <Badge className='px-3 py-1' variant='accent'>
              <ClockIcon aria-hidden='true' />
              На проверке
            </Badge>
          ) : null}
          <span className='ml-auto font-bold'>
            <IntlText path={`select.task.${project.task}`} />
          </span>
        </ProjectCardActions>
      </ProjectCardContent>
    </ProjectCard>
  );
};
