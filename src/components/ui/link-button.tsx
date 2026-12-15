'use client';

import type { ButtonProps } from '@siberiacancode/uikit';
import type { LinkProps } from 'next/link';

import Link from 'next/link';

import { buttonVariants } from './uikit';

type LinkButtonProps<Route> = LinkProps<Route> & Pick<ButtonProps, 'size' | 'variant'>;

export const LinkButton = <Route,>({
  className,
  size,
  variant,
  ...props
}: LinkButtonProps<Route>) => (
  <Link className={buttonVariants({ className, size, variant })} {...props} />
);
