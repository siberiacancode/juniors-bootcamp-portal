import { Typography } from '@/components/ui';
import { IntlText } from '@/intl';

export const HeroSection = () => (
  <section className='mb-10 flex flex-col gap-6 sm:gap-8'>
    <Typography pixelify as='h1' variant='display'>
      <IntlText path='page.guides.title' />
    </Typography>
    <Typography as='p' className='max-w-160 text-surface dark:text-muted-fg' variant='body-lg'>
      <IntlText path='page.guides.description' />
    </Typography>
  </section>
);
