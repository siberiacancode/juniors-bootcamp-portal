import { XIcon } from 'lucide-react';
import { Controller } from 'react-hook-form';
import { useIntl } from 'react-intl';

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
import { IconButton } from '@/components/ui/icon-button';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { PROFILE_PROJECT_TASKS } from '@/tmp/api/juniorsbootcamp-service/profile-project';

import { useAddProfileProject } from './useAddProfileProject';

interface AddProfileProjectDialogProps {
  githubLogin: string;
  isOpen: boolean;
  ownerId: string;
  username: string;
  finalFocus: () => HTMLElement | null;
  onClose: () => void;
}

export const AddProfileProjectDialog = ({
  finalFocus,
  githubLogin,
  isOpen,
  ownerId,
  username,
  onClose
}: AddProfileProjectDialogProps) => {
  const intl = useIntl();
  const { form, functions } = useAddProfileProject({ ownerId, username, onClose });
  const { errors, isSubmitting } = form.formState;
  const repositoryPrefix = `github.com/${githubLogin}/`;
  const tasks = PROFILE_PROJECT_TASKS.map((task) => ({
    label: intl.formatMessage({ id: `select.task.${task}` }),
    value: task
  }));

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open && !isSubmitting) functions.close();
      }}
    >
      <DialogContent
        className='inset-x-0 top-auto bottom-0 max-h-dvh max-w-none translate-0 gap-6 overflow-y-auto rounded-t-32 rounded-b-none px-5 pt-7 pb-8 sm:inset-x-auto sm:top-[min(140px,16dvh)] sm:bottom-auto sm:left-1/2 sm:max-h-[calc(100dvh-min(140px,16dvh)-1.5rem)] sm:w-130 sm:max-w-[calc(100%-2rem)] sm:-translate-x-1/2 sm:rounded-32 sm:p-10'
        finalFocus={finalFocus}
        overlayClassName='bg-black/45 backdrop-blur-none'
        showCloseButton={false}
      >
        <DialogHeader>
          <DialogTitle className='pr-10 text-[28px]/tight font-extrabold'>
            Добавить проект
          </DialogTitle>
          <DialogDescription className='text-[16px]/6 text-foreground/75'>
            Подтянем описание и язык из GitHub. Проект появится в профиле со статусом «На проверке».
          </DialogDescription>
        </DialogHeader>
        <form noValidate className='grid gap-5' onSubmit={functions.onSubmit}>
          <div className='grid gap-2'>
            <label className='font-bold' htmlFor='project-repository'>
              Репозиторий
            </label>
            <InputGroup className='bg-background'>
              <InputGroupAddon
                aria-hidden='true'
                className='max-w-[68%] min-w-0 pl-5 font-overpass-mono text-[16px] text-foreground/70'
                title={repositoryPrefix}
              >
                <span className='truncate'>{repositoryPrefix}</span>
              </InputGroupAddon>
              <InputGroupInput
                {...form.register('repository')}
                required
                aria-describedby='project-repository-help'
                aria-invalid={!!errors.repository}
                autoCapitalize='none'
                autoComplete='off'
                className='font-overpass-mono text-[16px]'
                id='project-repository'
                readOnly={isSubmitting}
                spellCheck={false}
              />
            </InputGroup>
            {errors.repository ? (
              <p
                className='text-(--color-red-700) dark:text-danger'
                id='project-repository-help'
                role='alert'
              >
                {errors.repository.message}
              </p>
            ) : (
              <p className='px-5 text-[13px]/5 text-foreground/75' id='project-repository-help'>
                Только публичные репозитории аккаунта @{githubLogin}
              </p>
            )}
          </div>
          <div className='grid gap-2'>
            <label className='font-bold' htmlFor='project-task'>
              Задание
            </label>
            <Controller
              render={({ field }) => (
                <Select
                  required
                  disabled={isSubmitting}
                  items={tasks}
                  value={field.value || null}
                  onValueChange={(value) => field.onChange(value ?? '')}
                >
                  <SelectTrigger
                    ref={field.ref}
                    aria-describedby={errors.task ? 'project-task-error' : undefined}
                    aria-invalid={!!errors.task}
                    className='data-[size=lg]:px-5 data-[size=lg]:text-[16px]/6'
                    id='project-task'
                    size='lg'
                    onBlur={field.onBlur}
                  >
                    <SelectValue placeholder='Выберите задание' />
                  </SelectTrigger>
                  <SelectContent>
                    {tasks.map(({ label, value }) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              control={form.control}
              name='task'
            />
            {errors.task ? (
              <p
                className='text-(--color-red-700) dark:text-danger'
                id='project-task-error'
                role='alert'
              >
                {errors.task.message}
              </p>
            ) : null}
          </div>
          {errors.root?.message ? (
            <p className='text-(--color-red-700) dark:text-danger' role='alert'>
              {errors.root.message}
            </p>
          ) : null}
          <DialogFooter className='mt-1'>
            <DialogClose
              disabled={isSubmitting}
              render={<Button size='lg' type='button' variant='outline' />}
            >
              Отмена
            </DialogClose>
            <Button disabled={isSubmitting} size='lg' type='submit'>
              {isSubmitting ? 'Отправляем…' : 'Отправить на проверку'}
            </Button>
          </DialogFooter>
        </form>
        <DialogClose
          render={
            <IconButton rounded className='absolute top-4 right-4 bg-muted' variant='ghost' />
          }
          aria-label='Закрыть форму добавления проекта'
          disabled={isSubmitting}
        >
          <XIcon aria-hidden='true' className='size-4' />
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
};
