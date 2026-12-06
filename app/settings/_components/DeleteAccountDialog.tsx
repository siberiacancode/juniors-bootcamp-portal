import { useState } from 'react';

import type { CurrentUser } from '@/generated/api/juniorsbootcamp-service/types.gen';
import type { useDeleteAccountMutation } from '@/tmp/api/juniorsbootcamp-service/hooks';

import { Button } from '@/components/ui/button';

import { SettingsDialog, SettingsDialogActions } from './SettingsDialog';

interface DeleteAccountDialogProps {
  mutation: ReturnType<typeof useDeleteAccountMutation>;
  user: CurrentUser;
}

export const DeleteAccountDialog = ({ mutation, user }: DeleteAccountDialogProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const isPending = mutation.isPending || mutation.isSuccess;

  return (
    <SettingsDialog
      trigger={
        <Button
          aria-label='Удалить аккаунт'
          className='bg-danger/10 text-(--color-red-700) hover:bg-danger/20 dark:text-danger'
          type='button'
          variant='ghost'
        >
          Удалить
        </Button>
      }
      description='Профиль, ник и проекты в галерее удалятся навсегда.'
      isOpen={isOpen}
      isPending={isPending}
      showCloseButton={false}
      title='Удалить аккаунт?'
      onOpenChange={(open) => {
        if (open) mutation.reset();
        setIsOpen(open);
      }}
    >
      {mutation.isError ? (
        <p className='text-(--color-red-700) dark:text-danger' role='alert'>
          Не удалось удалить аккаунт.
        </p>
      ) : null}
      <SettingsDialogActions isPending={isPending}>
        <Button
          className='bg-(--color-red-600) hover:bg-(--color-red-700)'
          disabled={isPending}
          type='button'
          variant='danger'
          onClick={() => mutation.mutate(user, { onSuccess: () => window.location.replace('/') })}
        >
          {isPending ? 'Удаляем…' : mutation.isError ? 'Попробовать снова' : 'Удалить'}
        </Button>
      </SettingsDialogActions>
    </SettingsDialog>
  );
};
