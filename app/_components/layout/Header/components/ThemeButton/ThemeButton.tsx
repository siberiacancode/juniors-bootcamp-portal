'use client';

import type { ComponentProps, MouseEvent } from 'react';

import { MoonIcon, SunIcon } from 'lucide-react';

import { useTheme } from '@/app/_contexts/theme';
import { IconButton } from '@/components/ui';

type ThemeButtonProps = ComponentProps<typeof IconButton>;

export const ThemeButton = (props: ThemeButtonProps) => {
  const theme = useTheme();

  const onThemeClick = async (event: MouseEvent<HTMLButtonElement>) => {
    const x = event.clientX;
    const y = event.clientY;
    theme.animate(x, y, theme.value === 'dark' ? 'light' : 'dark');
  };

  return (
    <IconButton shape='round' variant='ghost' onClick={onThemeClick} {...props}>
      {theme.value === 'dark' ? <SunIcon /> : <MoonIcon />}
    </IconButton>
  );
};
