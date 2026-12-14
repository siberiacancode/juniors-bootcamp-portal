import { Typography } from '@/components/ui';
import { IntlText } from '@/intl';

export const PhilosophySection = () => (
  <section className='flex flex-col gap-8 sm:gap-10'>
    <Typography as='h2' className='text-[48px] uppercase sm:text-[80px]' variant='heading-xl'>
      <IntlText path='page.tasks.section.philosophy.title' />
    </Typography>
    <div className='flex flex-col gap-5 text-foreground'>
      <Typography
        as='p'
        className='text-[18px]/7 sm:text-[24px]/10 [&_span]:underline [&_span]:decoration-action-primary [&_span]:decoration-wavy [&_span]:underline-offset-4'
        variant='body-lg'
      >
        <IntlText path='page.tasks.section.philosophy.paragraph.0' />
      </Typography>
      <Typography
        as='p'
        className='text-[18px]/7 sm:text-[24px]/10 [&_span]:underline [&_span]:decoration-action-primary [&_span]:decoration-wavy [&_span]:underline-offset-4'
        variant='body-lg'
      >
        <IntlText path='page.tasks.section.philosophy.paragraph.1' />
      </Typography>
      <Typography as='p' className='text-[18px]/7 sm:text-[24px]/10' variant='body-lg'>
        <IntlText path='page.tasks.section.philosophy.paragraph.2' />
      </Typography>
    </div>
  </section>
);
