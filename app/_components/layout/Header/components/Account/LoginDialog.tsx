import { XIcon } from 'lucide-react';
import Image from 'next/image';

import { LoginForm } from '@/app/login/_components/LoginForm';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle
} from '@/components/ui/dialog';
import { IconButton } from '@/components/ui/icon-button';
import juniSmile from '@/public/illustrations/mascot/juni-face-smile.webp';
import juniWink from '@/public/illustrations/mascot/juni-face-wink.webp';
import juniWow from '@/public/illustrations/mascot/juni-face-wow.webp';

interface LoginDialogProps {
  returnTo: string | null;
  finalFocus: () => HTMLElement | null;
  onClose: () => void;
}

export const LoginDialog = ({ finalFocus, returnTo, onClose }: LoginDialogProps) => (
  <Dialog
    open={returnTo !== null}
    onOpenChange={(open) => {
      if (!open) onClose();
    }}
  >
    <DialogContent
      className='inset-x-0 top-auto bottom-0 z-60 max-h-dvh max-w-none translate-0 gap-0 overflow-y-auto rounded-t-32 rounded-b-none px-5 pt-12 pb-8 text-center min-[861px]:inset-x-auto min-[861px]:top-1/2 min-[861px]:bottom-auto min-[861px]:left-1/2 min-[861px]:w-115 min-[861px]:-translate-1/2 min-[861px]:rounded-32 min-[861px]:px-10 sm:max-w-none'
      finalFocus={finalFocus}
      overlayClassName='z-60 bg-black/50 backdrop-blur-sm'
      showCloseButton={false}
    >
      <DialogClose
        render={
          <IconButton
            rounded
            className='absolute top-4 right-4 bg-muted focus-visible:ring-foreground'
            variant='ghost'
          />
        }
        aria-label='Закрыть окно входа'
      >
        <XIcon aria-hidden='true' className='size-4' />
      </DialogClose>
      <div aria-hidden='true' className='mb-6 flex items-center justify-center'>
        <Image
          alt=''
          className='size-17 rounded-full bg-[#ffe3d9] min-[861px]:size-24'
          sizes='(min-width: 861px) 96px, 68px'
          src={juniWow}
        />
        <Image
          alt=''
          className='z-10 -mx-3 size-24 rounded-full bg-[#ffe3d9] ring-4 ring-background min-[861px]:size-32'
          sizes='(min-width: 861px) 128px, 96px'
          src={juniSmile}
        />
        <Image
          alt=''
          className='size-17 rounded-full bg-[#ffe3d9] min-[861px]:size-24'
          sizes='(min-width: 861px) 96px, 68px'
          src={juniWink}
        />
      </div>
      <DialogTitle className='text-[30px]/tight font-extrabold min-[861px]:text-[36px]'>
        Привет, чемпион
      </DialogTitle>
      <DialogDescription className='mt-3 mb-7 text-[18px]/7 text-foreground/75'>
        Войди, чтобы добавлять свои проекты в профиль.
      </DialogDescription>
      <LoginForm oauth={null} returnTo={returnTo} />
      <p className='mt-6 text-[14px] text-foreground/75'>
        Впервые здесь? Аккаунт создастся при первом входе.
      </p>
    </DialogContent>
  </Dialog>
);
