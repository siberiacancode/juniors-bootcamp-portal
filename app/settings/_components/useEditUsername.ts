import { zodResolver } from '@hookform/resolvers/zod';
import { ResponseError } from '@siberiacancode/fetches';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';

import type { CurrentUser } from '@/generated/api/juniorsbootcamp-service/types.gen';

import { USERNAME_PATTERN } from '@/features/account/username';
import { accountUsernameSchema } from '@/tmp/api/juniorsbootcamp-service/account-settings';
import { usePatchAccountUsernameMutation } from '@/tmp/api/juniorsbootcamp-service/hooks';

export const useEditUsername = ({ user }: { user: CurrentUser }) => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const mutation = usePatchAccountUsernameMutation(user);
  const form = useForm({
    resolver: zodResolver(accountUsernameSchema),
    defaultValues: { username: user.username ?? '' },
    mode: 'onChange'
  });
  const username = useWatch({ control: form.control, name: 'username' });
  const canSubmit =
    USERNAME_PATTERN.test(username) && username.toLowerCase() !== user.username?.toLowerCase();

  return {
    form,
    state: { canSubmit, isOpen, isPending: form.formState.isSubmitting },
    functions: {
      onOpenChange: (open: boolean) => {
        if (open) form.reset({ username: user.username ?? '' });
        setIsOpen(open);
      },
      onSubmit: form.handleSubmit(async (body) => {
        if (!canSubmit) return;
        try {
          await mutation.mutateAsync(body);
          setIsOpen(false);
          router.refresh();
        } catch (error) {
          if (error instanceof ResponseError && error.response.status === 409) {
            form.setError('username', { message: 'Этот ник уже занят.' }, { shouldFocus: true });
            return;
          }
          if (error instanceof ResponseError && error.response.status === 400) {
            form.setError(
              'username',
              { message: 'Укажи новый ник из 3–20 латинских букв, цифр и _.' },
              { shouldFocus: true }
            );
            return;
          }
          form.setError('root', { message: 'Не удалось изменить ник. Попробуй снова.' });
        }
      })
    }
  };
};
