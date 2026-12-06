import { LinkIcon } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';

interface CopyProfileLinkProps {
  username: string;
}

export const CopyProfileLink = ({ username }: CopyProfileLinkProps) => {
  const [message, setMessage] = useState('');

  const onCopy = async () => {
    try {
      const url = new URL(`/u/${encodeURIComponent(username)}`, window.location.origin);
      await navigator.clipboard.writeText(url.href);
      setMessage('Ссылка скопирована');
    } catch {
      setMessage('Не удалось скопировать ссылку');
    }
  };

  return (
    <div className='relative'>
      <Button
        className='w-full sm:w-auto'
        size='lg'
        type='button'
        variant='outline'
        onClick={onCopy}
      >
        <LinkIcon aria-hidden='true' />
        Скопировать ссылку
      </Button>
      <span
        className='mt-1 block text-[14px]/5 text-foreground/70 empty:mt-0 sm:absolute sm:right-0 sm:whitespace-nowrap'
        role='status'
      >
        {message}
      </span>
    </div>
  );
};
