'use client';

import type { ComponentProps } from 'react';

import { useMediaQuery } from '@siberiacancode/reactuse';
import { ArrowRightIcon, ChevronsUpDownIcon } from 'lucide-react';
import Link from 'next/link';
import { useIntl } from 'react-intl';

import {
  MotorScooterIcon,
  PackageIcon,
  PizzaIcon,
  PopcornIcon,
  VideoGameIcon
} from '@/components/icons';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  NavigationMenu,
  NavigationMenuAction,
  NavigationMenuCard,
  NavigationMenuCardDescription,
  NavigationMenuCardIcon,
  NavigationMenuCardTitle,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  Typography
} from '@/components/ui';
import { IntlText } from '@/intl';
import { cn } from '@/lib/utils';

interface TaskSwitcherProps extends ComponentProps<'div'> {
  id: string;
  title: string;
}

const CHOICES = [
  {
    id: 'games',
    icon: VideoGameIcon,
    label: 'game'
  },
  {
    id: 'pizza',
    icon: PizzaIcon,
    label: 'pizza'
  },
  {
    id: 'cars',
    icon: MotorScooterIcon,
    label: 'cars'
  },
  {
    id: 'cinema',
    icon: PopcornIcon,
    label: 'cinema'
  },
  {
    id: 'delivery',
    icon: PackageIcon,
    label: 'delivery'
  }
] as const;

export const TaskSwitcher = ({ id, title, className, ...props }: TaskSwitcherProps) => {
  const intl = useIntl();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const choice = CHOICES.find((choice) => choice.id === id)!;
  const Icon = choice.icon;

  const trigger = (
    <>
      <NavigationMenuCardIcon className='size-11 rounded-16'>
        <Icon aria-hidden='true' className='size-6' />
      </NavigationMenuCardIcon>
      <span className='flex min-w-0 flex-1 flex-col'>
        <Typography as='span' className='truncate font-bold' variant='body-sm'>
          {title}
        </Typography>
        <Typography as='span' className='truncate text-[12px]/4 text-muted-fg' variant='caption'>
          <IntlText path={`header.tasks.${choice.label}.description`} />
        </Typography>
      </span>
      <ChevronsUpDownIcon aria-hidden='true' className='size-4 shrink-0 text-muted-fg' />
    </>
  );

  const content = (
    <>
      {CHOICES.map(({ id: choiceId, icon: Icon, label }) => (
        <NavigationMenuCard
          key={choiceId}
          aria-current={choiceId === id ? 'page' : undefined}
          className='aria-[current=page]:bg-muted'
          render={<Link href={`/tasks/${choiceId}`} />}
        >
          <NavigationMenuCardIcon>
            <Icon aria-hidden='true' className='size-6' />
          </NavigationMenuCardIcon>
          <span className='flex min-w-0 flex-col'>
            <NavigationMenuCardTitle>
              <IntlText path={`header.tasks.${label}.title`} />
            </NavigationMenuCardTitle>
            <NavigationMenuCardDescription>
              <IntlText path={`header.tasks.${label}.description`} />
            </NavigationMenuCardDescription>
          </span>
        </NavigationMenuCard>
      ))}
      <NavigationMenuAction render={<Link href='/tasks' />}>
        <IntlText path='button.allTasks' />
        <ArrowRightIcon aria-hidden='true' className='size-4' />
      </NavigationMenuAction>
    </>
  );

  return (
    <div className={cn('w-full min-w-0', className)} data-slot='task-switcher' {...props}>
      {!isDesktop && (
        <Drawer>
          <DrawerTrigger
            aria-label={intl.formatMessage({ id: 'label.taskSelect' })}
            className='group/card flex w-full items-center gap-3 rounded-16 bg-secondary p-3 text-left hover:bg-muted'
          >
            {trigger}
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>
                <IntlText path='page.task.switcher.title' />
              </DrawerTitle>
            </DrawerHeader>
            <div className='overflow-y-auto px-5 pb-5'>{content}</div>
          </DrawerContent>
        </Drawer>
      )}

      {isDesktop && (
        <NavigationMenu
          className='w-full max-w-none'
          onValueChange={(_, eventDetails) => {
            if (eventDetails.reason === 'trigger-hover') eventDetails.cancel();
          }}
        >
          <NavigationMenuList className='w-full'>
            <NavigationMenuItem className='w-full' value='tasks'>
              <NavigationMenuTrigger
                aria-label={intl.formatMessage({ id: 'label.taskSelect' })}
                className='group/card h-auto min-h-14 w-full justify-start gap-3 rounded-16! p-3 text-left transition-none! [&>svg:last-child]:hidden'
              >
                {trigger}
              </NavigationMenuTrigger>
              <NavigationMenuContent className='w-60 xl:w-65'>{content}</NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      )}
    </div>
  );
};
