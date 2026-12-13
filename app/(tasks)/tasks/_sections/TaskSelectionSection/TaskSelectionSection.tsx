'use client';

import { Tabs } from '@base-ui/react/tabs';
import { ArrowUpRight, Code2, Database, ListChecks } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useIntl } from 'react-intl';

import { FigmaIcon } from '@/components/icons';
import { Button, Typography } from '@/components/ui';
import { IntlText } from '@/intl';

import { TASKS } from '../../_constants';

const TASK_MASCOTS = {
  games: '/illustrations/mascot/knight.webp',
  pizza: '/illustrations/mascot/chef.webp',
  cars: '/illustrations/mascot/racer.webp',
  cinema: '/illustrations/mascot/wizard.webp',
  delivery: '/illustrations/mascot/courier.webp'
};

export const TaskSelectionSection = () => {
  const intl = useIntl();
  const [selectedTaskId, setSelectedTaskId] = useState<keyof typeof TASKS>('games');

  const tasks = Object.values(TASKS);

  return (
    <section>
      <Tabs.Root
        value={selectedTaskId}
        onValueChange={(value) => setSelectedTaskId(value as keyof typeof TASKS)}
      >
        <Tabs.List
          aria-label={intl.formatMessage({ id: 'label.taskSelection' })}
          className='mb-10 flex w-full justify-between gap-1 sm:mb-14 sm:justify-start sm:gap-4'
        >
          {tasks.map((task) => (
            <Tabs.Tab
              key={task.id}
              aria-label={intl.formatMessage({ id: `select.task.${task.id}` })}
              className='group relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary outline-none focus-visible:ring-3 focus-visible:ring-ring sm:size-19'
              value={task.id}
            >
              <span
                aria-hidden='true'
                className='absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-40 group-data-active:opacity-100'
                style={{ backgroundColor: task.tabColor }}
              />
              <task.icon
                aria-hidden='true'
                className='relative size-7 transition-transform duration-300 group-hover:scale-110 sm:size-10'
              />
            </Tabs.Tab>
          ))}
        </Tabs.List>

        <div className='relative isolate min-h-250 overflow-hidden rounded-[32px] bg-secondary p-6 sm:min-h-170 sm:p-12'>
          <div
            aria-hidden='true'
            className='pointer-events-none absolute inset-0 overflow-hidden rounded-[32px] dark:invert'
            style={{ backgroundImage: "url('/images/textures/ts.svg')" }}
          />

          <div
            aria-hidden='true'
            className='relative mx-auto mb-4 h-72 w-full sm:absolute sm:right-[-4%] sm:bottom-[-38%] sm:mb-0 sm:h-[125%] sm:w-[52%]'
          >
            {tasks.map((task) => (
              <motion.div
                key={task.id}
                animate={{
                  opacity: selectedTaskId === task.id ? 1 : 0,
                  y: selectedTaskId === task.id ? 0 : 20
                }}
                className='absolute inset-0 size-full'
                initial={false}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                <Image
                  fill
                  alt=''
                  className='object-contain object-bottom-right'
                  loading='eager'
                  src={TASK_MASCOTS[task.id]}
                />
              </motion.div>
            ))}
          </div>

          {tasks.map((task) => (
            <Tabs.Panel
              keepMounted
              key={task.id}
              className='relative z-10 outline-none sm:max-w-[42%]'
              value={task.id}
            >
              <div className='flex flex-col gap-6 sm:gap-8'>
                <AnimatePresence initial={false}>
                  {selectedTaskId === task.id && (
                    <motion.div
                      key={task.id}
                      animate={{ opacity: 1, y: 0 }}
                      className='flex min-h-72 flex-col gap-6 sm:gap-8'
                      initial={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                      <Typography
                        pixelify
                        as='h2'
                        className='text-[42px] uppercase sm:w-[120%] sm:text-[56px] sm:whitespace-nowrap'
                        variant='heading-xl'
                      >
                        <IntlText path={task.title} />
                      </Typography>
                      <Typography
                        as='p'
                        className='text-[18px]/7 text-foreground/70'
                        variant='body-lg'
                      >
                        <IntlText path={task.description} />
                      </Typography>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className='grid gap-0 rounded-24 bg-background px-5 py-2 sm:grid-cols-2 sm:gap-2 sm:p-3'>
                  {[
                    {
                      label: 'button.requirements',
                      href: task.href,
                      icon: ListChecks
                    },
                    {
                      label: 'button.backendApi',
                      href: task.backend,
                      icon: Database
                    },
                    {
                      label: 'button.figmaDesign',
                      href: task.design,
                      icon: FigmaIcon
                    },
                    {
                      label: 'button.projects',
                      href: '/projects',
                      icon: Code2
                    }
                  ].map((material) => (
                    <a
                      key={material.label}
                      className='flex min-h-14 items-center gap-3 border-b border-border-soft text-[16px] font-semibold last:border-b-0 hover:text-action-primary focus-visible:rounded-full focus-visible:ring-3 focus-visible:ring-ring sm:justify-center sm:rounded-full sm:border sm:border-border-soft sm:px-3'
                      href={material.href}
                      rel='noopener noreferrer'
                      target='_blank'
                    >
                      <material.icon aria-hidden='true' className='size-5 shrink-0' />
                      <IntlText path={material.label as MessagePath} />
                      <ArrowUpRight
                        aria-hidden='true'
                        className='ml-auto size-4 text-muted-fg sm:hidden'
                      />
                    </a>
                  ))}
                </div>

                <Button asChild className='w-full' size='lg'>
                  <Link href={task.href}>
                    <IntlText path='button.startTask' />
                  </Link>
                </Button>
              </div>
            </Tabs.Panel>
          ))}
        </div>
      </Tabs.Root>
    </section>
  );
};
