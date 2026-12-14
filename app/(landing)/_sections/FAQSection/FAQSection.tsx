'use client';

import { motion } from 'motion/react';
import Link from 'next/link';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Typography
} from '@/components/ui';
import { LINKS } from '@/constants';
import { IntlText } from '@/intl';

import { FAQ_ITEMS } from './constants';

export const FAQSection = () => (
  <motion.section
    className='flex flex-col gap-8 sm:gap-12'
    id='faq'
    initial={{ opacity: 0, y: 20 }}
    transition={{ duration: 0.6, ease: 'easeOut' }}
    viewport={{ once: true }}
    whileInView={{ opacity: 1, y: 0 }}
  >
    <Typography
      pixelify
      as='h2'
      className='text-[clamp(36px,6.6vw,96px)] uppercase md:text-[clamp(36px,6.6vw,96px)]'
      variant='heading-xl'
    >
      <IntlText
        values={{
          accent: (text) => (
            <em className='relative inline-block not-italic'>
              {text}
              <svg
                aria-hidden='true'
                className='pointer-events-none absolute bottom-[-0.11em] left-0 h-[0.12em] w-full text-accent-tertiary'
                fill='none'
                preserveAspectRatio='none'
                stroke='currentColor'
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2.6}
                viewBox='0 0 490 14'
              >
                <motion.path
                  d='M3 9 Q240 1 487 7'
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
        path='page.home.section.faq.title'
      />
    </Typography>

    <Accordion defaultValue={[FAQ_ITEMS[0].question]}>
      {FAQ_ITEMS.map((item) => (
        <AccordionItem key={item.question} value={item.question}>
          <AccordionTrigger>
            <IntlText path={item.question} />
          </AccordionTrigger>
          <AccordionContent>
            <IntlText
              values={{
                projects: (chunks) => <Link href='/projects'>{chunks}</Link>,
                contributing: (chunks) => (
                  <a href={LINKS.PROJECTS.CONTRIBUTING} rel='noopener noreferrer' target='_blank'>
                    {chunks}
                  </a>
                ),
                rest: (chunks) => (
                  <a href={LINKS.CONTENT.API} rel='noopener noreferrer' target='_blank'>
                    {chunks}
                  </a>
                ),
                graphql: (chunks) => (
                  <a href={LINKS.CONTENT.GRAPHQL_API} rel='noopener noreferrer' target='_blank'>
                    {chunks}
                  </a>
                )
              }}
              path={item.answer}
            />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </motion.section>
);
