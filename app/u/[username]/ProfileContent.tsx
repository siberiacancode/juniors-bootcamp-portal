'use client';

import type { Route } from 'next';
import type { MouseEvent } from 'react';

import { PlusIcon, SettingsIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { useRef, useState } from 'react';

import type { Profile, ProfileProject } from '@/tmp/api/juniorsbootcamp-service/types';

import { GithubIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Empty, EmptyTitle } from '@/components/ui/empty';
import { IconButton } from '@/components/ui/icon-button';
import { AccountAvatar } from '@/features/account/AccountAvatar';
import { useSession } from '@/features/account/session';
import { IntlText } from '@/intl';
import emptyFolder from '@/public/illustrations/empty-folder.png';
import { useGetProfileQuery } from '@/tmp/api/juniorsbootcamp-service/hooks';

import { AddProfileProjectDialog } from './AddProfileProjectDialog';
import { CopyProfileLink } from './CopyProfileLink';
import { DeleteProfileProjectDialog } from './DeleteProfileProjectDialog';
import { ProfileProjectCard } from './ProfileProjectCard';

const SESSION_REFRESH_INTERVAL = 30_000;

interface ProfileViewProps {
  ownerId: string | null;
  profile: Profile;
  username: string;
}

const ProfileView = ({ ownerId, profile, username }: ProfileViewProps) => {
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<ProfileProject | null>(null);
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const projectsHeadingRef = useRef<HTMLHeadingElement>(null);
  const addTriggerRef = useRef<HTMLButtonElement>(null);
  const deleteTriggerRef = useRef<HTMLButtonElement>(null);
  const githubUrl = `https://github.com/${encodeURIComponent(profile.githubLogin)}`;

  const onAddProject = (event: MouseEvent<HTMLButtonElement>) => {
    addTriggerRef.current = event.currentTarget;
    setIsAddingProject(true);
  };

  return (
    <main className='content-container px-5 pt-8 pb-14 sm:pt-14 sm:pb-20 xl:px-9 xl:pt-18'>
      <header className='flex flex-col gap-5 sm:flex-row sm:items-center'>
        <div className='flex min-w-0 flex-1 flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 xl:gap-8'>
          <AccountAvatar
            className='bg-secondary data-[size=md]:size-26 sm:data-[size=md]:size-28 xl:data-[size=md]:size-36'
            fallbackClassName='text-[32px]/none font-extrabold sm:text-[48px]/none'
            user={profile}
          />
          <div className='min-w-0'>
            <h1 className='mb-3 text-[36px]/none font-extrabold wrap-anywhere sm:text-[48px]/none xl:text-[56px]/none'>
              @{profile.username}
            </h1>
            <div className='flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px]/5'>
              <a
                className='inline-flex min-w-0 items-center gap-2 rounded-full bg-secondary px-3 py-2 font-overpass-mono font-bold hover:bg-secondary-hover focus-visible:outline-2'
                href={githubUrl}
                rel='noreferrer'
                target='_blank'
              >
                <GithubIcon aria-hidden='true' className='size-4 shrink-0' />
                <span className='wrap-anywhere'>{profile.githubLogin}</span>
              </a>
              <a
                className='font-bold text-foreground/70 hover:underline focus-visible:outline-2'
                href='#projects'
              >
                <IntlText
                  path='page.profile.projectCount'
                  values={{ count: profile.projects.length }}
                />
              </a>
            </div>
          </div>
        </div>

        {ownerId ? (
          <div className='flex items-center gap-2'>
            <Button
              ref={addButtonRef}
              aria-haspopup='dialog'
              className='grow sm:grow-0'
              size='lg'
              type='button'
              onClick={onAddProject}
            >
              <PlusIcon aria-hidden='true' />
              Добавить проект
            </Button>
            <IconButton asChild rounded size='lg' variant='outline'>
              <Link aria-label='Настройки' href={'/settings' as Route}>
                <SettingsIcon aria-hidden='true' />
              </Link>
            </IconButton>
          </div>
        ) : (
          <CopyProfileLink username={profile.username} />
        )}
      </header>

      <section
        aria-labelledby='projects-heading'
        className='scroll-mt-24 pt-12 sm:pt-14'
        id='projects'
      >
        <h2
          ref={projectsHeadingRef}
          className='mb-6 text-[28px]/none font-extrabold sm:mb-7'
          id='projects-heading'
          tabIndex={-1}
        >
          Проекты
        </h2>
        {profile.projects.length ? (
          <ul className='grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
            {profile.projects.map((project) => (
              <li key={project.id} className='min-w-0'>
                <ProfileProjectCard
                  githubLogin={profile.githubLogin}
                  project={project}
                  onDelete={
                    ownerId
                      ? (trigger) => {
                          deleteTriggerRef.current = trigger;
                          setProjectToDelete(project);
                        }
                      : undefined
                  }
                />
              </li>
            ))}
          </ul>
        ) : (
          <Empty className='bg-secondary py-12'>
            <Image
              alt=''
              className='h-auto w-40 sm:w-52'
              loading='eager'
              sizes='(min-width: 640px) 208px, 160px'
              src={emptyFolder}
            />
            <EmptyTitle className='text-[20px]/7 text-foreground sm:text-[24px]/8'>
              {ownerId ? 'Здесь пока пусто' : 'Пока нет проектов'}
            </EmptyTitle>
            {ownerId ? (
              <Button aria-haspopup='dialog' size='lg' type='button' onClick={onAddProject}>
                <PlusIcon aria-hidden='true' />
                Добавить проект
              </Button>
            ) : null}
          </Empty>
        )}
      </section>
      {ownerId ? (
        <>
          <AddProfileProjectDialog
            finalFocus={() =>
              addTriggerRef.current?.isConnected ? addTriggerRef.current : addButtonRef.current
            }
            githubLogin={profile.githubLogin}
            isOpen={isAddingProject}
            ownerId={ownerId}
            username={username}
            onClose={() => setIsAddingProject(false)}
          />
          <DeleteProfileProjectDialog
            finalFocus={() =>
              deleteTriggerRef.current?.isConnected
                ? deleteTriggerRef.current
                : projectsHeadingRef.current
            }
            ownerId={ownerId}
            project={projectToDelete}
            username={username}
            onClose={(isDeleted) => {
              if (isDeleted) deleteTriggerRef.current = null;
              setProjectToDelete(null);
            }}
          />
        </>
      ) : null}
    </main>
  );
};

interface ProfileContentProps {
  publicProfile?: Profile;
  username: string;
}

export const ProfileContent = ({ publicProfile, username }: ProfileContentProps) => {
  const session = useSession(true, SESSION_REFRESH_INTERVAL);
  const viewerId = session.isSuccess ? session.data?.id : undefined;
  const query = useGetProfileQuery(username, viewerId, publicProfile);

  if (query.isError || (query.isPending && !publicProfile)) {
    return (
      <main
        aria-busy={query.isFetching}
        className='content-container flex flex-col items-start gap-4 py-12'
      >
        {query.isError ? (
          <>
            <p role='status'>Не удалось загрузить профиль.</p>
            <Button
              disabled={query.isFetching}
              type='button'
              variant='outline'
              onClick={() => void query.refetch()}
            >
              Попробовать снова
            </Button>
          </>
        ) : (
          <p role='status'>Загружаем профиль…</p>
        )}
      </main>
    );
  }

  if (query.data === null) notFound();

  const profile = query.data ?? publicProfile;
  if (!profile) return null;

  const ownerId = profile.ownerId === viewerId ? profile.ownerId : null;
  return <ProfileView key={ownerId} ownerId={ownerId} profile={profile} username={username} />;
};
