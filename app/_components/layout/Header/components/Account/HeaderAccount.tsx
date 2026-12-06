import type { useSession } from '@/features/account/session';
import type { CurrentUser } from '@/generated/api/juniorsbootcamp-service/types.gen';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface HeaderAccount {
  isLoggingOut: boolean;
  profileHref: `/u/${string}` | null;
  session: ReturnType<typeof useSession>;
  user: CurrentUser | null;
  onLogin: (trigger: HTMLButtonElement) => void;
  onLogout: () => void;
}

interface AccountStatusProps {
  className?: string;
  onLogin: HeaderAccount['onLogin'];
  session: HeaderAccount['session'];
}

export const AccountStatus = ({ session, className, onLogin }: AccountStatusProps) => {
  if (session.isPending) {
    return (
      <span
        className={cn('block h-10 w-20 shrink-0 rounded-full bg-muted', className)}
        role='status'
      >
        <span className='sr-only'>Проверяем сессию…</span>
      </span>
    );
  }

  if (session.isError) {
    return (
      <div className='flex flex-wrap items-center gap-x-2 gap-y-1 min-[861px]:max-w-44'>
        <span className='text-[12px] text-foreground/75' role='status'>
          Проверка сессии недоступна.
        </span>
        <Button
          disabled={session.isFetching}
          size='sm'
          type='button'
          variant='secondary'
          onClick={() => void session.refetch()}
        >
          Попробовать снова
        </Button>
      </div>
    );
  }

  return (
    <Button
      aria-haspopup='dialog'
      className={className}
      type='button'
      onClick={(event) => onLogin(event.currentTarget)}
    >
      Войти
    </Button>
  );
};
