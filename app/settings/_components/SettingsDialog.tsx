import type { ReactElement, ReactNode } from 'react';

import { XIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { IconButton } from '@/components/ui/icon-button';

interface SettingsDialogProps {
  children: ReactNode;
  description: ReactNode;
  isOpen: boolean;
  isPending: boolean;
  showCloseButton?: boolean;
  title: string;
  trigger: ReactElement;
  onOpenChange: (open: boolean) => void;
}

export const SettingsDialog = ({
  children,
  description,
  isOpen,
  isPending,
  showCloseButton = true,
  title,
  trigger,
  onOpenChange
}: SettingsDialogProps) => (
  <Dialog open={isOpen} onOpenChange={(open) => !isPending && onOpenChange(open)}>
    <DialogTrigger render={trigger} />
    <DialogContent
      className='top-auto bottom-0 left-0 max-h-[calc(100dvh-1rem)] max-w-none translate-none gap-5 overflow-y-auto rounded-t-32 rounded-b-none p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:top-[min(200px,22dvh)] sm:bottom-auto sm:left-1/2 sm:max-h-[calc(100dvh-min(200px,22dvh)-1rem)] sm:max-w-115 sm:-translate-x-1/2 sm:rounded-32 sm:p-7'
      overlayClassName='bg-black/45 backdrop-blur-none'
      showCloseButton={false}
    >
      <DialogHeader>
        <div className='flex items-center justify-between gap-3'>
          <DialogTitle className='text-[22px]/7 font-extrabold'>{title}</DialogTitle>
          {showCloseButton ? (
            <DialogClose
              aria-label='Закрыть'
              disabled={isPending}
              render={<IconButton rounded size='sm' type='button' variant='ghost' />}
            >
              <XIcon aria-hidden='true' className='size-4' />
            </DialogClose>
          ) : null}
        </div>
        <DialogDescription className='text-[16px]/6 text-foreground/75' render={<div />}>
          {description}
        </DialogDescription>
      </DialogHeader>
      {children}
    </DialogContent>
  </Dialog>
);

export const SettingsDialogActions = ({
  children,
  isPending
}: {
  children: ReactNode;
  isPending: boolean;
}) => (
  <DialogFooter className='mt-2 flex-row justify-end'>
    <DialogClose disabled={isPending} render={<Button type='button' variant='outline' />}>
      Отмена
    </DialogClose>
    {children}
  </DialogFooter>
);
