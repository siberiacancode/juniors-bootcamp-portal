'use client';

import { GithubIcon } from '@/components/icons/brands/GithubIcon';
import { Button } from '@/components/ui/button';
import { AUTH_API_URL } from '@/utils/api/juniorsbootcamp-service';

import type { UseLoginFormParams } from './useLoginForm';

import { useLoginForm } from './useLoginForm';

export const LoginForm = (props: UseLoginFormParams) => {
  const { state, functions } = useLoginForm(props);

  return (
    <form action={`${AUTH_API_URL}/auth/github`} method='get' onSubmit={functions.submit}>
      <div aria-live='polite'>
        {state.error ? <p className='mb-4 text-foreground'>{state.error}</p> : null}
        {state.isChecking || state.isRetrying ? <p>Проверяем сессию…</p> : null}
      </div>
      {state.isChecking ? null : (
        <Button
          className='w-full font-bold focus-visible:ring-foreground'
          disabled={!state.isHydrated || state.isRetrying}
          size='lg'
          type='submit'
        >
          <GithubIcon aria-hidden='true' className='size-5' />
          {state.error ? 'Попробовать снова' : 'Войти через GitHub'}
        </Button>
      )}
    </form>
  );
};
