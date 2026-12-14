'use client';

import { GitBranch, PencilRuler, Plug } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';

import { Typography } from '@/components/ui';
import { LINKS } from '@/constants';
import { IntlText } from '@/intl';
import { cn } from '@/lib/utils';

const MATERIALS = [
  { id: 'api', icon: Plug },
  { id: 'design', icon: PencilRuler },
  { id: 'solutions', icon: GitBranch }
] as const;

export const BentoSection = () => (
  <motion.section
    className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2'
    id='inside'
    initial={{ opacity: 0, y: 20 }}
    transition={{ duration: 0.6, ease: 'easeOut' }}
    viewport={{ once: true }}
    whileInView={{ opacity: 1, y: 0 }}
  >
    <div className='flex flex-col gap-6 sm:col-span-2 lg:col-span-1 lg:pr-6'>
      <Typography
        pixelify
        as='h2'
        className='text-[40px] leading-[1.05] md:text-[clamp(40px,4.4vw,60px)]'
        variant='heading-xl'
      >
        <IntlText
          values={{
            accent: (text) => (
              <em className='relative inline-block not-italic'>
                {text}
                <svg
                  aria-hidden='true'
                  className='pointer-events-none absolute bottom-[-0.19em] left-0 h-[0.19em] w-full text-accent-tertiary'
                  fill='none'
                  preserveAspectRatio='none'
                  stroke='currentColor'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2.6}
                  viewBox='0 0 180 12'
                >
                  <motion.path
                    d='M2 5 Q87 0 178 4 M10 10 Q76 6 169 9'
                    initial={{ opacity: 0, pathLength: 0 }}
                    transition={{ delay: 0.3, duration: 0.65, ease: 'easeOut' }}
                    vectorEffect='non-scaling-stroke'
                    viewport={{ once: true }}
                    whileInView={{ opacity: 1, pathLength: 1 }}
                  />
                </svg>
              </em>
            )
          }}
          path='page.home.section.bento.title'
        />
      </Typography>
      <p className='text-[18px]/6.75 font-medium tracking-wide text-foreground/70'>
        <IntlText path='page.home.section.bento.description' />
      </p>
    </div>

    {MATERIALS.map((material) => (
      <div
        key={material.id}
        className={cn(
          'grid min-h-75 content-between gap-y-6 overflow-clip rounded-[28px] bg-secondary p-7 lg:min-h-82.5',
          material.id === 'solutions' && 'sm:col-span-2 sm:grid-cols-[minmax(0,32.5rem)]'
        )}
      >
        <span className='grid size-14 place-items-center rounded-16 bg-background/50 text-foreground/45'>
          <material.icon aria-hidden='true' className='size-6.5' />
        </span>

        <div className='grid gap-2'>
          <h3 className='text-[22px]/7 font-extrabold'>
            <IntlText path={`page.home.section.bento.${material.id}.title`} />
          </h3>
          <p className='text-[16px]/6 font-medium text-foreground/70 [&_a]:font-bold [&_a]:text-foreground [&_a]:underline [&_a]:decoration-[#F14E1D] [&_a]:underline-offset-4 [&_a:hover]:decoration-2'>
            <IntlText
              values={{
                api: (chunks) => (
                  <a href={LINKS.CONTENT.API} rel='noopener noreferrer' target='_blank'>
                    {chunks}
                  </a>
                ),
                design: (chunks) => (
                  <a href={LINKS.CONTENT.DESIGN} rel='noopener noreferrer' target='_blank'>
                    {chunks}
                  </a>
                )
              }}
              path={`page.home.section.bento.${material.id}.description`}
            />
          </p>
        </div>
      </div>
    ))}

    <div className='relative grid min-h-75 grid-cols-[minmax(0,15rem)] content-start overflow-clip rounded-[28px] bg-secondary p-7 max-sm:pb-60 sm:max-lg:col-span-2 sm:max-lg:min-h-80 sm:max-lg:content-center lg:min-h-82.5'>
      <Image
        alt=''
        className='pointer-events-none absolute -right-9 -bottom-21 h-86 w-auto max-w-none sm:max-lg:-bottom-6 lg:max-xl:-right-14 lg:max-xl:-bottom-29'
        height={1272}
        sizes='292px'
        src='/illustrations/mascot/robot.webp'
        width={1080}
      />
      <div className='grid gap-2'>
        <h3 className='text-[22px]/7 font-extrabold'>
          <IntlText path='page.home.section.bento.skills.title' />
        </h3>
        <p className='text-[16px]/6 font-medium text-foreground/70'>
          <IntlText path='page.home.section.bento.skills.description' />
        </p>
      </div>
    </div>
  </motion.section>
);
