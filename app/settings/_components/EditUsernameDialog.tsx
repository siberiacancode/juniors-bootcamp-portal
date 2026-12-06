import { PencilIcon } from 'lucide-react';
import { useId } from 'react';

import type { CurrentUser } from '@/generated/api/juniorsbootcamp-service/types.gen';

import { Button } from '@/components/ui/button';
import { IconButton } from '@/components/ui/icon-button';
import { Input } from '@/components/ui/input';

import { SettingsDialog, SettingsDialogActions } from './SettingsDialog';
import { useEditUsername } from './useEditUsername';

interface EditUsernameDialogProps {
  user: CurrentUser;
}

export const EditUsernameDialog = ({ user }: EditUsernameDialogProps) => {
  const { form, functions, state } = useEditUsername({ user });
  const id = useId();
  const errors = form.formState.errors;

  return (
    <SettingsDialog
      description={
        <p className='rounded-20 bg-(--color-yellow-100) px-4 py-3 text-[15px]/5.5 text-(--color-yellow-900) dark:bg-(--color-yellow-900)/40 dark:text-(--color-yellow-100)'>
          Публичный адрес профиля изменится. Старая ссылка на профиль и раздел проектов перестанет
          работать.
        </p>
      }
      trigger={
        <IconButton rounded aria-label='Изменить ник' type='button' variant='ghost'>
          <PencilIcon aria-hidden='true' className='size-4' />
        </IconButton>
      }
      isOpen={state.isOpen}
      isPending={state.isPending}
      title='Изменить ник'
      onOpenChange={functions.onOpenChange}
    >
      <form className='grid gap-5' onSubmit={functions.onSubmit}>
        <div>
          <label className='font-bold' htmlFor={id}>
            Ник
          </label>
          <p className='mt-0.5 mb-2 text-[13px] text-foreground/70' id={`${id}-hint`}>
            От 3 до 20 символов, латиница, цифры и _
          </p>
          <div className='relative'>
            <span
              aria-hidden='true'
              className='pointer-events-none absolute inset-y-0 left-4 flex items-center text-foreground/65'
            >
              @
            </span>
            <Input
              aria-describedby={errors.username ? `${id}-hint ${id}-error` : `${id}-hint`}
              aria-invalid={!!errors.username}
              autoCapitalize='none'
              autoComplete='off'
              className='bg-surface pl-8 font-overpass-mono text-[16px]'
              id={id}
              readOnly={state.isPending}
              spellCheck={false}
              {...form.register('username')}
            />
          </div>
          {errors.username ? (
            <p
              className='mt-2 text-(--color-red-700) dark:text-danger'
              id={`${id}-error`}
              role='alert'
            >
              {errors.username.message}
            </p>
          ) : null}
        </div>
        {errors.root?.message ? (
          <p className='text-(--color-red-700) dark:text-danger' role='alert'>
            {errors.root.message}
          </p>
        ) : null}
        <SettingsDialogActions isPending={state.isPending}>
          <Button disabled={!state.canSubmit || state.isPending} type='submit'>
            {state.isPending ? 'Сохраняем…' : 'Сменить ник'}
          </Button>
        </SettingsDialogActions>
      </form>
    </SettingsDialog>
  );
};
