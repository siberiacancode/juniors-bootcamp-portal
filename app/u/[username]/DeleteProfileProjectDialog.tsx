import { useRef } from 'react';

import type { ProfileProject } from '@/tmp/api/juniorsbootcamp-service/types';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { useDeleteProfileProjectMutation } from '@/tmp/api/juniorsbootcamp-service/hooks';

interface DeleteProfileProjectDialogProps {
  ownerId: string;
  project: ProfileProject | null;
  username: string;
  finalFocus: () => HTMLElement | null;
  onClose: (isDeleted: boolean) => void;
}

export const DeleteProfileProjectDialog = ({
  finalFocus,
  ownerId,
  project,
  username,
  onClose
}: DeleteProfileProjectDialogProps) => {
  const mutation = useDeleteProfileProjectMutation(username, ownerId);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <Dialog
      open={!!project}
      onOpenChange={(open) => {
        if (!open && !mutation.isPending) {
          mutation.reset();
          onClose(false);
        }
      }}
    >
      <DialogContent
        className='max-h-[calc(100dvh-2rem)] gap-6 overflow-y-auto rounded-32 p-7 sm:top-[min(140px,16dvh)] sm:max-w-115 sm:-translate-x-1/2 sm:translate-y-0'
        finalFocus={finalFocus}
        initialFocus={cancelButtonRef}
        overlayClassName='bg-black/45 backdrop-blur-none'
        showCloseButton={false}
      >
        <DialogHeader>
          <DialogTitle className='text-[22px]/7 font-extrabold wrap-anywhere'>
            Удалить {project?.repository}?
          </DialogTitle>
          <DialogDescription className='text-[16px]/6 text-foreground/75'>
            Проект исчезнет из профиля. Репозиторий останется на GitHub.
          </DialogDescription>
        </DialogHeader>
        {mutation.isError ? (
          <p className='text-(--color-red-700) dark:text-danger' role='alert'>
            Не удалось удалить проект. Попробуйте снова.
          </p>
        ) : null}
        <DialogFooter>
          <DialogClose
            ref={cancelButtonRef}
            disabled={mutation.isPending}
            render={<Button type='button' variant='outline' />}
          >
            Отмена
          </DialogClose>
          <Button
            disabled={mutation.isPending}
            type='button'
            variant='danger'
            onClick={() =>
              project && mutation.mutate(project.id, { onSuccess: () => onClose(true) })
            }
          >
            {mutation.isPending ? 'Удаляем…' : 'Удалить'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
