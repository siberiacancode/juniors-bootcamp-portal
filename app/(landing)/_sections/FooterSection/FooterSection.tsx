import type { CSSProperties } from 'react';

import { ArrowUp } from 'lucide-react';
import * as motion from 'motion/react-client';

import { LINKS } from '@/constants';
import { SOCIALS } from '@/constants/socials';
import { IntlText } from '@/intl';
import { intl } from '@/intl/server';

export const BLOBS = [
  { x: 35, radius: 56, from: 93, to: -89, duration: 11.6, delay: -9.7 },
  { x: 108, radius: 50, from: 70, to: -83, duration: 10.5, delay: -3.9 },
  { x: 179, radius: 62, from: 96, to: -75, duration: 9.8, delay: -0.1 },
  { x: 220, radius: 56, from: 84, to: -80, duration: 7.3, delay: -5.5 },
  { x: 281, radius: 70, from: 68, to: -82, duration: 10.3, delay: 0 },
  { x: 380, radius: 50, from: 70, to: -80, duration: 11.4, delay: -3.3 },
  { x: 451, radius: 70, from: 100, to: -77, duration: 12.1, delay: -2.2 },
  { x: 518, radius: 50, from: 84, to: -71, duration: 12.8, delay: -0.3 },
  { x: 563, radius: 50, from: 81, to: -71, duration: 7.8, delay: -6.4 },
  { x: 637, radius: 70, from: 81, to: -86, duration: 10.7, delay: -3.3 },
  { x: 713, radius: 62, from: 71, to: -60, duration: 10.9, delay: -5.1 },
  { x: 755, radius: 56, from: 61, to: -68, duration: 12.8, delay: -10.8 },
  { x: 815, radius: 62, from: 97, to: -90, duration: 8.6, delay: -3.9 },
  { x: 910, radius: 70, from: 72, to: -83, duration: 12.7, delay: -9.6 },
  { x: 986, radius: 62, from: 82, to: -57, duration: 8.4, delay: -2.1 },
  { x: 1034, radius: 70, from: 83, to: -72, duration: 11.2, delay: -0.4 },
  { x: 1121, radius: 44, from: 92, to: -51, duration: 7.5, delay: -2.7 },
  { x: 1156, radius: 56, from: 94, to: -85, duration: 12.5, delay: -3.9 }
] as const;

const CURRENT_YEAR = new Date().getFullYear();

export const FooterSection = () => (
  <footer className='content-container relative flex flex-col items-center gap-9 pt-14 pb-8 sm:pt-24 sm:pb-10 lg:px-9'>
    <div className='flex flex-col items-center gap-3 text-center'>
      <a className='font-pixelify-sans text-[29px]/9 font-bold tracking-wide' href='#top'>
        juniorsbootcamp
      </a>
      <p className='text-[18px]/6.5 font-medium tracking-wide text-[#6b6b6b] dark:text-muted-fg'>
        <IntlText path='page.home.footer.description' />
      </p>
    </div>
    <div className='flex gap-2.5'>
      {SOCIALS.map((social) => (
        <a
          key={social.href}
          aria-label={intl.formatMessage({ id: social.alt })}
          className='grid size-11 place-items-center rounded-full border border-foreground/10 transition-colors hover:bg-foreground/10 dark:border-foreground/15'
          href={social.href}
          rel='noopener noreferrer'
          target='_blank'
        >
          <social.Icon aria-hidden='true' className='size-4.5' />
        </a>
      ))}
    </div>
    <svg
      aria-label='Juniors Bootcamp'
      className='mt-10 block h-auto w-full overflow-visible'
      data-slot='lava-wordmark'
      role='img'
      viewBox='0 0 1200 158'
    >
      <defs>
        <filter height='220%' id='jbGoo' width='120%' x='-10%' y='-60%'>
          <feGaussianBlur in='SourceGraphic' result='blur' stdDeviation='9' />
          <feColorMatrix
            in='blur'
            type='matrix'
            values='1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11'
          />
        </filter>
        <clipPath id='jbClip'>
          <text x='600' y='116'>
            Juniors Bootcamp
          </text>
        </clipPath>
        <mask height='260' id='jbHole' maskUnits='userSpaceOnUse' width='1300' x='-50' y='-50'>
          <rect fill='white' height='260' width='1300' x='-50' y='-50' />
          <text fill='black' x='600.8' y='117'>
            Juniors Bootcamp
          </text>
        </mask>
      </defs>
      <g clipPath='url(#jbClip)'>
        <rect className='fill-[#eaeae6] dark:fill-secondary' height='158' width='1240' x='-20' />
        <g fill='var(--color-orange-600)' filter='url(#jbGoo)'>
          {BLOBS.map((blob) => (
            <circle
              key={blob.x}
              style={
                {
                  '--from': `${blob.from}px`,
                  '--to': `${blob.to}px`,
                  animationDuration: `${blob.duration}s`,
                  animationDelay: `${blob.delay}s`
                } as CSSProperties
              }
              cx={blob.x}
              cy={80}
              r={blob.radius}
            />
          ))}
        </g>
        <rect fill='black' fillOpacity={0.05} height='158' mask='url(#jbHole)' width='1200' />
      </g>
    </svg>
    <div className='flex w-full flex-col items-start justify-between gap-4 border-t border-foreground/10 pt-6 pr-16 text-[14px]/5.5 font-medium tracking-wide text-[#6b6b6b] md:flex-row md:items-center md:pr-0 dark:border-foreground/15 dark:text-muted-fg'>
      <span>
        <IntlText path='footer.copyright' values={{ year: CURRENT_YEAR }} />
      </span>
      <span>
        <svg
          aria-hidden='true'
          className='mr-1.5 inline-block h-8 w-8.5 -rotate-10 align-middle'
          fill='none'
          stroke='var(--color-orange-600)'
          strokeLinecap='round'
          strokeLinejoin='round'
          viewBox='0 0 30 28'
        >
          <motion.path
            d='M15.5 25C9 20.2 2.6 15.6 3.2 9.4 3.6 5.2 7.2 3.2 10.4 4.3c2.3.8 4 2.8 5 5 1.1-2.6 3.1-4.6 5.7-5.2 3.7-.8 6.9 1.7 6.6 5.8-.4 5.6-6.4 10.4-12.6 15.4'
            initial={{ opacity: 0, pathLength: 0 }}
            strokeWidth='2.2'
            transition={{ delay: 0.2, duration: 0.85, ease: 'easeInOut' }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, pathLength: 1 }}
          />
          <motion.path
            d='M14.6 23.8C8.8 19.4 4.4 15.2 4.8 9.8c.3-3.4 3-5 5.6-4.2 2 .6 3.6 2.6 4.6 4.8M24 5.2c-1.2-.3-2.4-.2-3.4.2'
            initial={{ opacity: 0, pathLength: 0 }}
            strokeOpacity='.6'
            strokeWidth='1.3'
            transition={{ delay: 1, duration: 0.4, ease: 'easeOut' }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, pathLength: 1 }}
          />
        </svg>
        Built by{' '}
        <a
          className='hover:text-foreground'
          href={LINKS.SOCIAL.GITHUB}
          rel='noopener noreferrer'
          target='_blank'
        >
          siberiacancode
        </a>
        {' · '}
        <a
          className='hover:text-foreground'
          href={LINKS.CONTENT.SOURCE}
          rel='noopener noreferrer'
          target='_blank'
        >
          <IntlText path='page.home.footer.source' />
        </a>
      </span>
      <a
        aria-label={intl.formatMessage({ id: 'button.scrollToTop' })}
        className='group absolute right-4 bottom-6 inline-flex items-center gap-3 text-[15px] font-bold text-foreground md:static'
        href='#top'
      >
        <span className='hidden md:inline'>
          <IntlText path='button.scrollToTop' />
        </span>
        <span className='grid size-14 place-items-center rounded-full bg-primary text-primary-fg shadow-lg motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.75 md:size-10 md:shadow-none'>
          <ArrowUp aria-hidden='true' className='size-4.5' />
        </span>
      </a>
    </div>
  </footer>
);
