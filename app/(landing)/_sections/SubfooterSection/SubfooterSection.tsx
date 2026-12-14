import * as motion from 'motion/react-client';
import Image from 'next/image';
import Link from 'next/link';

import { IntlText } from '@/intl';

export const SubfooterSection = () => (
  <motion.section
    className='content-container mt-24 mb-14 min-[861px]:mt-60 min-[861px]:mb-24'
    initial={{ opacity: 0, y: 20 }}
    transition={{ duration: 0.6, ease: 'easeOut' }}
    viewport={{ once: true }}
    whileInView={{ opacity: 1, y: 0 }}
  >
    <div className='relative isolate mx-auto flex max-w-302 rounded-[40px] bg-[#161616] text-white min-[861px]:min-h-110 dark:bg-secondary'>
      <div
        aria-hidden='true'
        className='absolute inset-0 -z-10 rounded-[inherit] bg-[url(/images/textures/ts.svg)] invert'
      />
      <div className='flex min-w-0 flex-1 flex-col items-start justify-center gap-6 px-7 py-10 min-[861px]:py-16 min-[861px]:pr-8 min-[861px]:pl-16'>
        <h2 className='max-w-155 text-[clamp(28px,5vw,64px)] leading-[1.05] font-extrabold tracking-[-0.01em] sm:text-[clamp(40px,5vw,64px)]'>
          <IntlText path='page.home.section.subfooter.title' />
        </h2>
        <p className='max-w-120 text-[18px]/6.75 font-medium tracking-[0.02em] opacity-75'>
          <IntlText path='page.home.section.subfooter.description' />
        </p>
        <div className='mt-2 flex w-full items-center justify-between'>
          <Link
            className='inline-flex h-13 items-center rounded-full bg-white px-6 text-[14px] font-medium tracking-wide text-[#121212] hover:bg-[#e6e6e6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
            href='/tasks'
          >
            <IntlText path='label.taskSelect' />
          </Link>
          <motion.div
            aria-hidden='true'
            className='pointer-events-none hidden items-start gap-3 min-[861px]:flex'
            initial='hidden'
            viewport={{ once: true, amount: 0.6 }}
            whileInView='visible'
          >
            <motion.span
              className='-rotate-4 font-pixelify-sans text-[19px] whitespace-nowrap'
              transition={{ delay: 0.85, duration: 0.35 }}
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            >
              <IntlText path='page.home.section.subfooter.hint' />
            </motion.span>
            <svg
              aria-hidden='true'
              className='mt-4 h-7 w-18 lg:w-27'
              fill='none'
              preserveAspectRatio='none'
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2.6}
              viewBox='0 0 110 28'
            >
              <motion.path
                variants={{
                  hidden: { opacity: 0, pathLength: 0 },
                  visible: { opacity: 1, pathLength: 1 }
                }}
                d='M2 2 Q52 38 107 14'
                transition={{ delay: 0.3, duration: 0.38, ease: 'easeOut' }}
                vectorEffect='non-scaling-stroke'
              />
              <motion.path
                variants={{
                  hidden: { opacity: 0, pathLength: 0 },
                  visible: { opacity: 1, pathLength: 1 }
                }}
                d='M93 6 L107 14 L97 26'
                transition={{ delay: 0.68, duration: 0.17, ease: 'easeOut' }}
                vectorEffect='non-scaling-stroke'
              />
            </svg>
          </motion.div>
        </div>
      </div>
      <div className='pointer-events-none relative hidden w-[40%] max-w-md [clip-path:inset(-10rem_0_0)] min-[861px]:block'>
        <Image
          alt=''
          className='absolute right-0 -bottom-2 h-auto w-full'
          height={1000}
          sizes='(max-width: 860px) 0px, (max-width: 1192px) 40vw, 448px'
          src='/illustrations/mascot/hoodie.webp'
          width={815}
        />
      </div>
    </div>
  </motion.section>
);
