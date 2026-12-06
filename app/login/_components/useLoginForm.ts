import type { FormEvent } from 'react';

import { useEffect, useRef, useSyncExternalStore } from 'react';

import { consumeLoginReturnPath, saveLoginReturnPath } from '@/features/account/github-login';
import { useSession } from '@/features/account/session';
import { USERNAME_PATTERN } from '@/features/account/username';

export interface UseLoginFormParams {
  oauth: 'cancelled' | 'error' | 'success' | null;
  returnTo: string | null;
}

const subscribeToHydration = () => () => {};

export const useLoginForm = ({ oauth, returnTo }: UseLoginFormParams) => {
  // До гидратации браузер отправит форму без сохранения адреса возврата.
  const isHydrated = useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false
  );
  const isCallback = oauth === 'success';
  const session = useSession(isCallback);
  const hasRedirectedRef = useRef(false);
  const username = isCallback && session.isSuccess ? session.data?.username : undefined;
  const hasUsername = typeof username === 'string' && USERNAME_PATTERN.test(username);
  const canRedirect = hasUsername && !session.isFetching;

  useEffect(() => {
    if (!canRedirect || hasRedirectedRef.current) return;
    hasRedirectedRef.current = true;
    window.location.replace(consumeLoginReturnPath() ?? `/u/${username}`);
  }, [canRedirect, username]);

  const needsSessionRetry = isCallback && (session.isError || (!!session.data && !hasUsername));
  const isChecking = isCallback && (session.isPending || hasUsername);
  let error: string | undefined;

  if (oauth === 'cancelled') error = 'Вход через GitHub отменён.';
  if (oauth === 'error') error = 'Не удалось войти через GitHub.';
  if (isCallback && session.isSuccess && session.data === null) {
    error = 'Сессия не подтверждена. Войдите через GitHub ещё раз.';
  }
  if (isCallback && session.isError) error = 'Проверка сессии недоступна.';
  if (isCallback && session.isSuccess && session.data && !hasUsername) {
    error = 'У аккаунта пока нет ника.';
  }

  return {
    state: { error, isChecking, isHydrated, isRetrying: needsSessionRetry && session.isFetching },
    functions: {
      submit: (event: FormEvent<HTMLFormElement>) => {
        if (needsSessionRetry) {
          event.preventDefault();
          void session.refetch();
        } else if (!oauth) {
          saveLoginReturnPath(returnTo);
        }
      }
    }
  };
};
