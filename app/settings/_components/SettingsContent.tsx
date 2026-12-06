'use client';

import { GithubIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { AccountAvatar } from '@/features/account/AccountAvatar';

import { DeleteAccountDialog } from './DeleteAccountDialog';
import { EditAvatarDialog } from './EditAvatarDialog';
import { EditUsernameDialog } from './EditUsernameDialog';
import { useSettings } from './useSettings';

const ROW_CLASS_NAME =
  'flex flex-col items-start gap-3 border-t border-border-soft py-5 sm:flex-row sm:items-center sm:justify-between';
const DESCRIPTION_CLASS_NAME = 'mt-1 text-[15px]/5.5 text-foreground/70';

export const SettingsContent = () => {
  const { state } = useSettings();
  const { deletion, github, session, user } = state;

  return (
    <main className='content-container px-5 pt-8 pb-24 sm:pt-16 sm:pb-36 xl:px-9'>
      <header>
        <h1 className='text-[32px]/tight font-extrabold sm:text-[38px]/tight'>Настройки</h1>
        {user ? (
          <p className='mt-2 text-[18px]/7 text-foreground/70'>Проверь данные своего аккаунта</p>
        ) : null}
      </header>
      {user ? (
        <div key={user.id} className='mt-10 space-y-10 sm:mt-14 sm:space-y-14'>
          <section aria-labelledby='settings-profile'>
            <h2 className='mb-4 text-[20px]/7 font-extrabold' id='settings-profile'>
              Профиль
            </h2>
            <div className='flex items-center justify-between gap-3 border-t border-border-soft py-5'>
              <div>
                <h3 className='font-bold'>Аватар</h3>
                <p className={DESCRIPTION_CLASS_NAME}>Лицо Джуни или первая буква ника</p>
              </div>
              <div className='flex shrink-0 items-center gap-3'>
                <AccountAvatar className='bg-secondary' user={user} />
                <EditAvatarDialog user={user} />
              </div>
            </div>
            <div className={`${ROW_CLASS_NAME} border-b`}>
              <div>
                <h3 className='font-bold'>Ник</h3>
                <p className={DESCRIPTION_CLASS_NAME}>Адрес твоего профиля и имя в галерее</p>
              </div>
              <div className='flex items-center gap-3'>
                <span className='wrap-anywhere'>
                  {user.username ? `@${user.username}` : 'Не задан'}
                </span>
                <EditUsernameDialog user={user} />
              </div>
            </div>
          </section>
          <section aria-labelledby='settings-accounts'>
            <h2 className='mb-4 text-[20px]/7 font-extrabold' id='settings-accounts'>
              Аккаунты
            </h2>
            <div className={`${ROW_CLASS_NAME} border-b`}>
              <div className='flex items-center gap-4'>
                <span className='grid size-12 shrink-0 place-items-center rounded-full bg-secondary'>
                  <GithubIcon aria-hidden='true' className='size-5' />
                </span>
                <div>
                  <h3 className='font-bold'>GitHub</h3>
                  <p className={DESCRIPTION_CLASS_NAME}>Вход и проекты в профиле</p>
                </div>
              </div>
              {github.isError ? (
                <div className='flex flex-wrap items-center gap-2'>
                  <p role='status'>Не удалось загрузить логин GitHub.</p>
                  <Button
                    disabled={github.isFetching}
                    size='sm'
                    type='button'
                    variant='outline'
                    onClick={() => void github.refetch()}
                  >
                    Попробовать снова
                  </Button>
                </div>
              ) : (
                <span
                  className='font-overpass-mono font-bold wrap-anywhere'
                  role={github.isPending ? 'status' : undefined}
                >
                  {github.isPending
                    ? 'Загружаем…'
                    : github.data?.username
                      ? `@${github.data.username}`
                      : 'Логин не указан'}
                </span>
              )}
            </div>
          </section>
          <section
            aria-labelledby='settings-delete'
            className='flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between'
          >
            <div>
              <h2 className='font-bold' id='settings-delete'>
                Удалить аккаунт
              </h2>
              <p className={DESCRIPTION_CLASS_NAME}>
                Профиль, ник и проекты в галерее удалятся навсегда
              </p>
            </div>
            <DeleteAccountDialog mutation={deletion} user={user} />
          </section>
        </div>
      ) : session.isError ? (
        <div className='mt-6 flex flex-col items-start gap-4'>
          <p role='status'>Проверка сессии недоступна.</p>
          <Button
            disabled={session.isFetching}
            type='button'
            variant='outline'
            onClick={() => void session.refetch()}
          >
            Попробовать снова
          </Button>
        </div>
      ) : (
        <p className='mt-6' role='status'>
          {deletion.isPending || deletion.isSuccess ? 'Удаляем аккаунт…' : 'Проверяем сессию…'}
        </p>
      )}
    </main>
  );
};
