'use client';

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

import { FAQ_ITEMS } from '../../_constants';

export const FAQSection = () => (
  <section className='flex flex-col gap-8 sm:gap-10'>
    <Typography
      pixelify
      as='h2'
      className='text-[48px] uppercase sm:text-[80px]'
      variant='heading-xl'
    >
      <IntlText path='page.tasks.section.faq.title' />
    </Typography>

    <Accordion defaultValue={[FAQ_ITEMS[0].question]}>
      {FAQ_ITEMS.map(({ answer, question }) => (
        <AccordionItem key={question} value={question}>
          <AccordionTrigger>
            <IntlText path={question} />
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
              path={answer}
            />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </section>
);
