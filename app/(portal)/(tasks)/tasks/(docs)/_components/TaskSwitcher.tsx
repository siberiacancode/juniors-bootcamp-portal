'use client';

import type { ComponentProps } from 'react';

import { useDisclosure, useMediaQuery } from '@siberiacancode/reactuse';
import { ArrowRightIcon, CheckIcon, ChevronsUpDownIcon } from 'lucide-react';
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
  LinkButton,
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
  const drawer = useDisclosure();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const choice = CHOICES.find((choice) => choice.id === id)!;
  const Icon = choice.icon;

  const trigger = (
    <>
      <NavigationMenuCardIcon className='size-12 rounded-16 group-data-popup-open/card:bg-background lg:max-xl:size-10'>
        <Icon aria-hidden='true' className='size-7' />
      </NavigationMenuCardIcon>
      <span className='flex min-w-0 flex-1 flex-col'>
        <Typography
          as='span'
          className='truncate font-bold'
          variant={isDesktop ? 'body-sm' : 'body-md'}
        >
          {title}
        </Typography>
        <NavigationMenuCardDescription className='truncate'>
          <IntlText path={`header.tasks.${choice.label}.description`} />
        </NavigationMenuCardDescription>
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
          className='aria-[current=page]:bg-muted max-lg:p-2.5'
          render={<Link href={`/tasks/${choiceId}`} onNavigate={drawer.close} />}
        >
          <NavigationMenuCardIcon
            aria-hidden
            className='max-lg:size-11 max-lg:group-aria-[current=page]/card:bg-background'
          >
            <Icon className='size-6 max-lg:size-7' />
          </NavigationMenuCardIcon>
          <span className='flex min-w-0 flex-1 flex-col'>
            <NavigationMenuCardTitle className='max-lg:text-[16px]/6 max-lg:tracking-normal'>
              <IntlText path={`header.tasks.${label}.title`} />
            </NavigationMenuCardTitle>
            <NavigationMenuCardDescription>
              <IntlText path={`header.tasks.${label}.description`} />
            </NavigationMenuCardDescription>
          </span>
          {!isDesktop && choiceId === id && (
            <CheckIcon aria-hidden className='size-4 shrink-0' strokeWidth={2.5} />
          )}
        </NavigationMenuCard>
      ))}
    </>
  );

  return (
    <div className={cn('w-full min-w-0', className)} data-slot='task-switcher' {...props}>
      {!isDesktop && (
        <Drawer open={drawer.opened} onOpenChange={drawer.toggle}>
          <DrawerTrigger
            aria-label={intl.formatMessage({ id: 'label.taskSelect' })}
            className='group/card flex w-full items-center gap-3 rounded-[22px] bg-secondary p-2 pr-4 text-left hover:bg-muted'
          >
            {trigger}
          </DrawerTrigger>
          <DrawerContent className='rounded-t-[30px]'>
            <DrawerHeader className='px-5.5 pt-1.5 pb-2.5'>
              <DrawerTitle>
                <IntlText path='page.task.switcher.title' />
              </DrawerTitle>
            </DrawerHeader>
            <div className='flex flex-col gap-0.5 overflow-y-auto px-3 pb-3.5'>{content}</div>
            <div className='px-3 pb-5'>
              <LinkButton
                className='w-full text-[16px] font-bold'
                href='/tasks'

                size='lg'
                onNavigate={drawer.close}
              >
                <IntlText path='button.allTasks' />
                <ArrowRightIcon aria-hidden className='size-4' />
              </LinkButton>
            </div>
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
                className='group/card h-auto min-h-14 w-full justify-start gap-3 rounded-16! p-1.5 text-left data-popup-open:inset-ring-2 data-popup-open:inset-ring-border-soft lg:max-xl:gap-1.5 [&>svg:last-child]:hidden'
              >
                {trigger}
              </NavigationMenuTrigger>
              <NavigationMenuContent className='w-60 xl:w-65'>
                <div className='px-2 pt-2 pb-1 text-[12px]/4 tracking-wide text-muted-fg'>
                  <IntlText path='navigation.tasks' />
                </div>
                {content}
                <NavigationMenuAction render={<Link href='/tasks' onNavigate={drawer.close} />}>
                  <IntlText path='button.allTasks' />
                  <ArrowRightIcon aria-hidden='true' className='size-4' />
                </NavigationMenuAction>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      )}
    </div>
  );
};
