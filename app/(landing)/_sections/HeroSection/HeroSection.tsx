'use client';

import { Tabs } from '@base-ui/react/tabs';
import { ArrowUpRight, Database, ListChecks } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useIntl } from 'react-intl';

import { FigmaIcon } from '@/components/icons';
import { TASKS } from '@/constants/tasks';
import { IntlText } from '@/intl';

const TASK_LIST = Object.values(TASKS);

const MATERIALS = [
  { key: 'href', label: 'button.requirements', icon: ListChecks },
  { key: 'backend', label: 'button.backendApi', icon: Database },
  { key: 'design', label: 'button.figmaDesign', icon: FigmaIcon }
] as const;

export const HeroSection = () => {
  const intl = useIntl();
  const [selectedTaskId, setSelectedTaskId] = useState<keyof typeof TASKS>('games');

  return (
    <section className='mb-14 pt-8 sm:mb-24 lg:px-3 lg:pt-26'>
      <motion.div
        className='flex flex-col items-center gap-7 text-center'
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        viewport={{ once: true }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <span className='font-pixelify-sans text-[29px]/9 font-bold tracking-wide'>
          juniorsbootcamp
        </span>
        <h1 className='text-[clamp(28px,9vw,132px)] leading-[.95] font-extrabold uppercase [&>span]:font-pixelify-sans [&>span]:text-[1.13em] [&>span]:leading-0 [&>span]:font-semibold'>
          <IntlText path='page.home.hero.title' />
        </h1>
      </motion.div>
      <Tabs.Root
        className='group/tasks'
        value={selectedTaskId}
        onValueChange={(value) => setSelectedTaskId(value as keyof typeof TASKS)}
      >
        <div className='relative mx-auto -mt-[min(6vw,88px)] h-[min(110vw,440px)] max-w-155 sm:h-[min(85vw,700px)]'>
          {TASK_LIST.map((task) => (
            <motion.div
              key={task.id}
              animate={
                task.id === selectedTaskId
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.94, y: 24 }
              }
              transition={
                task.id === selectedTaskId
                  ? {
                      duration: 0.65,
                      delay: 0.18,
                      ease: [0.2, 1.25, 0.4, 1],
                      opacity: { duration: 0.35, delay: 0.18 }
                    }
                  : { duration: 0.32, ease: 'easeOut' }
              }
              className='absolute inset-0 origin-bottom'
              initial={false}
            >
              <Image
                fill
                alt=''
                className='object-contain object-bottom'
                loading={task.id === 'games' ? 'eager' : 'lazy'}
                sizes='(max-width: 640px) 90vw, 480px'
                src={task.mascot}
              />
            </motion.div>
          ))}
        </div>
        <div className='relative mx-auto mt-5 w-fit'>
          <Tabs.List
            activateOnFocus
            aria-label={intl.formatMessage({ id: 'label.taskSelection' })}
            className='flex justify-center gap-2 sm:gap-3.5'
          >
            {TASK_LIST.map((task, index) => (
              <Tabs.Tab
                key={task.id}
                aria-label={intl.formatMessage({ id: task.title })}
                className='group relative flex size-[min(14vw,56px)] cursor-pointer items-center justify-center rounded-full bg-secondary outline-none focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ring sm:size-15 lg:size-20'
                value={task.id}
              >
                <span
                  aria-hidden='true'
                  className='absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-40 group-data-active:opacity-100'
                  style={{ backgroundColor: task.tabColor }}
                />
                {task.id === selectedTaskId && (
                  <svg
                    aria-hidden='true'
                    className='absolute inset-0 size-full -rotate-90 text-black/30'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='4'
                    viewBox='0 0 80 80'
                  >
                    <circle className='opacity-20' cx='40' cy='40' r='38' />
                    <circle
                      className='animate-[task-progress_5s_linear_forwards] group-has-[[role=tabpanel]:focus-within]/tasks:paused'
                      cx='40'
                      cy='40'
                      pathLength={1}
                      r='38'
                      strokeDasharray={1}
                      strokeDashoffset={1}
                      strokeLinecap='round'
                      onAnimationEnd={() =>
                        setSelectedTaskId(TASK_LIST[(index + 1) % TASK_LIST.length].id)
                      }
                    />
                  </svg>
                )}
                <task.icon
                  aria-hidden='true'
                  className='relative size-8 transition-transform group-hover:scale-110 sm:size-10.5'
                />
              </Tabs.Tab>
            ))}
          </Tabs.List>
          <motion.div
            aria-hidden='true'
            className='pointer-events-none mt-3 hidden items-center justify-center gap-3 min-[861px]:flex min-[1100px]:absolute min-[1100px]:top-1/2 min-[1100px]:left-full min-[1100px]:mt-0 min-[1100px]:ml-4 min-[1100px]:-translate-y-1/2'
            initial='hidden'
            viewport={{ once: true, amount: 0.6 }}
            whileInView='visible'
          >
            <svg
              aria-hidden='true'
              className='h-7 w-14 rotate-40 min-[1100px]:w-21 min-[1100px]:rotate-0'
              fill='none'
              preserveAspectRatio='none'
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2.6}
              viewBox='0 0 86 28'
            >
              <motion.path
                variants={{
                  hidden: { opacity: 0, pathLength: 0 },
                  visible: { opacity: 1, pathLength: 1 }
                }}
                d='M83 19 Q51 -12 3 16'
                transition={{ delay: 0.3, duration: 0.38, ease: 'easeOut' }}
                vectorEffect='non-scaling-stroke'
              />
              <motion.path
                variants={{
                  hidden: { opacity: 0, pathLength: 0 },
                  visible: { opacity: 1, pathLength: 1 }
                }}
                d='M16 4 L3 16 L20 22'
                transition={{ delay: 0.68, duration: 0.17, ease: 'easeOut' }}
                vectorEffect='non-scaling-stroke'
              />
            </svg>
            <motion.span
              className='-rotate-4 font-pixelify-sans text-[19px] whitespace-nowrap'
              transition={{ delay: 0.85, duration: 0.35 }}
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            >
              <IntlText path='page.home.hero.hint' />
            </motion.span>
          </motion.div>
        </div>
        <motion.div
          className='mt-10 grid sm:mt-24'
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          {TASK_LIST.map((task) => (
            <Tabs.Panel
              keepMounted
              key={task.id}
              className='relative isolate col-start-1 row-start-1 flex min-w-0 flex-col gap-10 overflow-hidden rounded-[40px] bg-[#161616] p-6 text-white sm:p-12 lg:min-h-150 lg:flex-row lg:justify-between dark:bg-secondary [[inert]]:invisible'
              hidden={false}
              value={task.id}
            >
              <div
                aria-hidden='true'
                className='absolute inset-0 -z-10 bg-[url(/images/textures/ts.svg)] invert'
              />
              <motion.div
                animate={task.id === selectedTaskId ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                className='@container flex min-w-0 flex-col justify-end gap-5 lg:flex-1'
                initial={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <h2 className='text-[min(11.6cqw,clamp(32px,5.6vw,84px))] leading-none font-extrabold uppercase'>
                  <IntlText path={task.title} />
                </h2>
                <p className='max-w-140 text-[20px]/7.5 font-medium tracking-wide opacity-75 lg:min-h-22.5'>
                  <IntlText path={task.description} />
                </p>
              </motion.div>
              <div className='flex flex-col justify-between gap-5 lg:w-100 lg:shrink-0'>
                <div className='flex flex-col rounded-[28px] bg-white p-4 text-foreground sm:p-6 dark:bg-background'>
                  {MATERIALS.map((material) => (
                    <a
                      key={material.key}
                      className='group flex items-center gap-2 border-b border-border-soft py-4 font-bold first:pt-1 last:border-0 last:pb-1 sm:gap-3.5 sm:px-1 sm:text-[18px]'
                      href={task[material.key]}
                      rel='noopener noreferrer'
                      target='_blank'
                    >
                      <material.icon aria-hidden='true' className='size-5.5 shrink-0' />
                      <IntlText path={material.label} />
                      <span className='ml-auto grid size-10 shrink-0 place-items-center rounded-full border border-border-soft transition-colors group-hover:bg-foreground group-hover:text-background'>
                        <ArrowUpRight aria-hidden='true' className='size-5' />
                      </span>
                    </a>
                  ))}
                </div>
                <Link
                  className='grid h-13 place-items-center rounded-full bg-white text-[14px] font-medium tracking-wide text-[#121212] hover:bg-[#e6e6e6]'
                  href={task.href}
                >
                  <IntlText path='button.startTask' />
                </Link>
              </div>
            </Tabs.Panel>
          ))}
        </motion.div>
      </Tabs.Root>
    </section>
  );
};
