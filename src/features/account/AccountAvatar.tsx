import type { CurrentUser } from '@/generated/api/juniorsbootcamp-service/types.gen';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

const AVATAR_COLORS = ['#ffe7a3', '#cdebff', '#ffd6cc', '#ddf5c2', '#e9ddff'];

interface AccountAvatarProps {
  className?: string;
  fallbackClassName?: string;
  user: Pick<CurrentUser, 'avatar' | 'username'> & Partial<Pick<CurrentUser, 'name'>>;
}

export const AccountAvatar = ({ className, fallbackClassName, user }: AccountAvatarProps) => {
  const initial = (user.username || user.name || '?').charAt(0).toUpperCase();

  return (
    <Avatar aria-hidden='true' className={className}>
      {user.avatar ? <AvatarImage alt='' src={user.avatar} /> : null}
      <AvatarFallback
        className={cn('font-bold text-(--color-neutral-900)', fallbackClassName)}
        style={{ backgroundColor: AVATAR_COLORS[initial.charCodeAt(0) % AVATAR_COLORS.length] }}
      >
        {initial}
      </AvatarFallback>
    </Avatar>
  );
};
