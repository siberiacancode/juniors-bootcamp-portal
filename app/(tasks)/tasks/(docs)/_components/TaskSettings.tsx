'use client';

import type { ComponentProps } from 'react';

import { useCookie } from '@siberiacancode/reactuse';
import { ArrowLeftRightIcon, BracesIcon } from 'lucide-react';
import { useIntl } from 'react-intl';

import type { TaskSettings as TaskSettingsValue } from '@/types';

import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui';
import { COOKIES } from '@/constants';
import { IntlText } from '@/intl';
import { cn } from '@/lib/utils';
import { yandexMetrika } from '@/lib/yandex-metrika';

interface TaskSettingsProps extends ComponentProps<'div'> {
  initialValue: TaskSettingsValue;
}

const LEVELS = {
  junior: 'bg-(--color-green-500)',
  middle: 'bg-(--color-orange-500)',
  senior: 'bg-(--color-red-500)'
} as const;

const APIS = {
  rest: {
    title: 'REST',
    description: 'fetch / axios',
    icon: ArrowLeftRightIcon,
    className: ''
  },
  graphQL: {
    title: 'GraphQL',
    description: 'Apollo / urql',
    icon: BracesIcon,
    className: 'text-(--color-pink-600)'
  }
} as const;

export const TaskSettings = ({ initialValue, className, ...props }: TaskSettingsProps) => {
  const intl = useIntl();

  const taskSettingsCookie = useCookie<TaskSettingsValue>(COOKIES.TASK_SETTINGS, {
    initialValue,
    path: '/'
  });

  const ApiIcon = APIS[taskSettingsCookie.value.api].icon;

  return (
    <div
      className={cn(
        'grid min-w-0 grid-cols-2 gap-2 lg:flex lg:items-center lg:justify-start',
        className
      )}
      data-slot='task-settings'
      {...props}
    >
      <Select
        value={taskSettingsCookie.value.level}
        onValueChange={(level) => {
          if (!level || level === taskSettingsCookie.value.level) return;

          taskSettingsCookie.set({ ...taskSettingsCookie.value, level }, { path: '/' });

          yandexMetrika({
            eventName: 'reachGoal',
            target: 'task_level_change',
            params: { level }
          });
        }}
      >
        <SelectTrigger
          aria-label={intl.formatMessage({ id: 'label.taskLevel' })}
          className='min-w-0 rounded-full border-0 bg-secondary px-3 text-[14px] shadow-none outline-none focus:ring-0 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-ring data-popup-open:bg-secondary-hover data-[size=sm]:h-9 lg:w-auto lg:data-[size=sm]:h-8'
          size='sm'
        >
          <span
            aria-hidden='true'
            className={cn('size-2 shrink-0 rounded-full', LEVELS[taskSettingsCookie.value.level])}
          />
          <span className='truncate'>{taskSettingsCookie.value.level}</span>
        </SelectTrigger>
        <SelectContent align='start' className='w-70 max-sm:w-[calc(100vw-2.5rem)]'>
          {Object.entries(LEVELS).map(([level, color]) => (
            <SelectItem key={level} className='rounded-12' value={level}>
              <span aria-hidden='true' className={cn('size-2 shrink-0 rounded-full', color)} />
              <span className='flex flex-col'>
                <span>{level}</span>
                <span className='text-[12px] font-normal text-muted-fg'>
                  <IntlText path={`label.taskLevel.${level}` as MessagePath} />
                </span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={taskSettingsCookie.value.api}
        onValueChange={(api) => {
          if (!api || api === taskSettingsCookie.value.api) return;

          taskSettingsCookie.set({ ...taskSettingsCookie.value, api }, { path: '/' });

          yandexMetrika({
            eventName: 'reachGoal',
            target: 'task_api_change',
            params: { api }
          });
        }}
      >
        <SelectTrigger
          aria-label={intl.formatMessage({ id: 'label.taskApi' })}
          className='min-w-0 rounded-full border-0 bg-secondary px-3 text-[14px] shadow-none outline-none focus:ring-0 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-ring data-popup-open:bg-secondary-hover data-[size=sm]:h-9 lg:w-auto lg:data-[size=sm]:h-8'
          size='sm'
        >
          <ApiIcon
            aria-hidden='true'
            className={cn('size-4 shrink-0', APIS[taskSettingsCookie.value.api].className)}
          />
          <span className='truncate'>{APIS[taskSettingsCookie.value.api].title}</span>
        </SelectTrigger>
        <SelectContent align='start' className='w-70 max-sm:w-[calc(100vw-2.5rem)]'>
          {Object.entries(APIS).map(([api, { title, description, icon: Icon, className }]) => (
            <SelectItem key={api} className='rounded-12' value={api}>
              <Icon aria-hidden='true' className={cn('size-4 shrink-0', className)} />
              <span className='flex flex-col'>
                <span>{title}</span>
                <span className='text-[12px] font-normal text-muted-fg'>{description}</span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
