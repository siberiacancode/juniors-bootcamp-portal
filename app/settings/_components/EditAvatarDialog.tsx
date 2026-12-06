import { zodResolver } from '@hookform/resolvers/zod';
import { PencilIcon } from 'lucide-react';
import { useState } from 'react';
import { useController, useForm } from 'react-hook-form';

import type { CurrentUser } from '@/generated/api/juniorsbootcamp-service/types.gen';

import { Button } from '@/components/ui/button';
import { IconButton } from '@/components/ui/icon-button';
import { AccountAvatar } from '@/features/account/AccountAvatar';
import {
  accountAvatarSchema,
  JUNI_AVATARS
} from '@/tmp/api/juniorsbootcamp-service/account-settings';
import { usePatchAccountAvatarMutation } from '@/tmp/api/juniorsbootcamp-service/hooks';

import { SettingsDialog, SettingsDialogActions } from './SettingsDialog';

const AVATAR_OPTIONS = [
  { avatar: null, label: 'Первая буква ника' },
  { avatar: JUNI_AVATARS[0], label: 'Джуни улыбается' },
  { avatar: JUNI_AVATARS[1], label: 'Джуни удивляется' },
  { avatar: JUNI_AVATARS[2], label: 'Джуни подмигивает' }
];

interface EditAvatarDialogProps {
  user: CurrentUser;
}

export const EditAvatarDialog = ({ user }: EditAvatarDialogProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const mutation = usePatchAccountAvatarMutation(user);
  const form = useForm({
    resolver: zodResolver(accountAvatarSchema),
    defaultValues: { avatar: null }
  });
  const { field } = useController({ control: form.control, name: 'avatar' });
  const isPending = mutation.isPending;

  return (
    <SettingsDialog
      trigger={
        <IconButton rounded aria-label='Изменить аватар' type='button' variant='ghost'>
          <PencilIcon aria-hidden='true' className='size-4' />
        </IconButton>
      }
      description='Выбери лицо Джуни или оставь первую букву ника.'
      isOpen={isOpen}
      isPending={isPending}
      title='Изменить аватар'
      onOpenChange={(open) => {
        if (open) {
          mutation.reset();
          form.reset({
            avatar: accountAvatarSchema.shape.avatar.safeParse(user.avatar).data ?? null
          });
        }
        setIsOpen(open);
      }}
    >
      <form
        className='grid gap-5'
        onSubmit={form.handleSubmit((body) =>
          mutation.mutate(body, { onSuccess: () => setIsOpen(false) })
        )}
      >
        <AccountAvatar
          className='mx-auto bg-secondary data-[size=md]:size-28'
          fallbackClassName='text-[40px]/none'
          user={{ ...user, avatar: field.value }}
        />
        <fieldset className='flex justify-center gap-2' disabled={isPending}>
          <legend className='sr-only'>Варианты аватара</legend>
          {AVATAR_OPTIONS.map(({ avatar, label }) => (
            <label key={label} className='cursor-pointer rounded-full'>
              <input
                checked={field.value === avatar}
                className='peer sr-only'
                name={field.name}
                type='radio'
                onChange={() => {
                  mutation.reset();
                  field.onChange(avatar);
                }}
              />
              <span className='sr-only'>{label}</span>
              <AccountAvatar
                className='bg-secondary ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ring data-[size=md]:size-13'
                user={{ ...user, avatar }}
              />
            </label>
          ))}
        </fieldset>
        {mutation.isError ? (
          <p className='text-(--color-red-700) dark:text-danger' role='alert'>
            Не удалось изменить аватар. Попробуй снова.
          </p>
        ) : null}
        <SettingsDialogActions isPending={isPending}>
          <Button disabled={isPending || field.value === user.avatar} type='submit'>
            {isPending ? 'Сохраняем…' : 'Сохранить'}
          </Button>
        </SettingsDialogActions>
      </form>
    </SettingsDialog>
  );
};
