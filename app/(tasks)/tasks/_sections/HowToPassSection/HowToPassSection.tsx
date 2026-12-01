import { UnicStarIcon } from '@/components/icons';
import { Typography } from '@/components/ui';
import { IntlText } from '@/intl';

export const HowToPassSection = () => (
  <section className='flex flex-col gap-10 sm:gap-14'>
    <Typography as='h2' className='text-[48px] uppercase sm:text-[80px]' variant='heading-xl'>
      <IntlText path='page.tasks.section.howToPass.title' />
    </Typography>

    <ol className='grid grid-cols-1 gap-x-16 gap-y-8 sm:grid-cols-2 sm:gap-y-10'>
      {Array.from({ length: 4 }).map((_, index) => (
        <li key={index} className='flex flex-col gap-4'>
          <div aria-hidden='true' className='flex items-center gap-3'>
            <UnicStarIcon className='size-5 shrink-0 text-accent-tertiary' />
            <span className='h-px flex-1 bg-foreground' />
            <span className='flex min-w-12 justify-center rounded-full bg-accent-tertiary px-3 py-1 text-[18px] font-bold text-accent-tertiary-fg'>
              {index + 1}
            </span>
          </div>
          <Typography
            as='h3'
            className='text-[20px]/7 font-bold sm:text-[24px]/8'
            variant='title-md'
          >
            <IntlText path={`page.tasks.section.howToPass.step.${index + 1}` as MessagePath} />
          </Typography>
        </li>
      ))}
    </ol>
  </section>
);
