import type { z } from 'zod';

import { zodResolver } from '@hookform/resolvers/zod';
import { ResponseError } from '@siberiacancode/fetches';
import { useForm } from 'react-hook-form';

import { usePostProfileProjectMutation } from '@/tmp/api/juniorsbootcamp-service/hooks';
import { addProfileProjectFormSchema } from '@/tmp/api/juniorsbootcamp-service/profile-project';

interface UseAddProfileProjectParams {
  ownerId: string;
  username: string;
  onClose: () => void;
}

export const useAddProfileProject = ({
  ownerId,
  username,
  onClose
}: UseAddProfileProjectParams) => {
  const mutation = usePostProfileProjectMutation(username, ownerId);
  const form = useForm<
    z.input<typeof addProfileProjectFormSchema>,
    undefined,
    z.output<typeof addProfileProjectFormSchema>
  >({
    resolver: zodResolver(addProfileProjectFormSchema),
    defaultValues: { repository: '', task: '' }
  });

  const close = () => {
    form.reset();
    onClose();
  };

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await mutation.mutateAsync(values);
      close();
    } catch (error) {
      if (error instanceof ResponseError && error.response.status === 422) {
        const data: unknown = error.response.data;
        const isForeignRepository =
          typeof data === 'object' &&
          data !== null &&
          'code' in data &&
          data.code === 'REPOSITORY_OWNER_MISMATCH';
        form.setError('repository', {
          message: isForeignRepository
            ? 'Укажите репозиторий своего GitHub-аккаунта.'
            : 'Репозиторий недоступен. Проверьте имя и убедитесь, что он публичный.'
        });
        return;
      }
      form.setError('root', { message: 'Не удалось отправить проект. Попробуйте снова.' });
    }
  });

  return { form, functions: { close, onSubmit } };
};
