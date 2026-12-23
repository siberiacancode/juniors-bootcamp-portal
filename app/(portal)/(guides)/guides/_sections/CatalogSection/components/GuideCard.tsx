import type { ReactNode } from 'react';

import { ExternalLinkIcon } from 'lucide-react';
import Link from 'next/link';

import { Badge } from '@/components/ui';

interface CardContent {
  description: string;
  labels: string[];
  title: string;
}

export interface Guide extends CardContent {
  number: string;
  slug: string;
}

interface ExternalGuide extends CardContent {
  href: string;
  icon: ReactNode;
}

interface GuideCardProps {
  guide: ExternalGuide | Guide;
  labelName: (label: string) => string;
}

export const GuideCard = ({ guide, labelName }: GuideCardProps) => {
  const content = (
    <>
      <div className='mb-4 flex h-9 items-center justify-between'>
        {'href' in guide ? (
          <>
            {guide.icon}
            <ExternalLinkIcon className='size-5 text-surface dark:text-muted-fg' />
          </>
        ) : (
          <span className='font-pixelify-sans text-[36px]/9 font-semibold'>{guide.number}</span>
        )}
      </div>
      <h2 className='text-[20px]/7 font-bold tracking-wide wrap-anywhere sm:text-[24px]/8'>
        {guide.title}
      </h2>
      <p className='mt-2 mb-5 line-clamp-3 text-[16px]/6 font-medium tracking-[0.005em] text-surface dark:text-muted-fg'>
        {guide.description}
      </p>
      <div className='mt-auto flex flex-wrap gap-2'>
        {guide.labels.map((label) => (
          <Badge
            key={label}
            className={label === 'needful' ? 'order-last' : undefined}
            variant={label === 'needful' ? 'primary' : 'default'}
          >
            {labelName(label)}
          </Badge>
        ))}
      </div>
    </>
  );

  if ('href' in guide) {
    return (
      <a
        className={
          'flex min-h-62 min-w-0 flex-col rounded-24 bg-secondary p-5 transition hover:-translate-0.5 hover:shadow-[6px_6px_0_color-mix(in_srgb,var(--color-action-primary)_55%,transparent)] hover:ring-2 hover:ring-action-primary focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:outline-none sm:min-h-65 sm:p-6'
        }
        href={guide.href}
        rel='noopener noreferrer'
        target='_blank'
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      className={
        'flex min-h-62 min-w-0 flex-col rounded-24 bg-secondary p-5 transition hover:-translate-0.5 hover:shadow-[6px_6px_0_color-mix(in_srgb,var(--color-action-primary)_55%,transparent)] hover:ring-2 hover:ring-action-primary focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:outline-none sm:min-h-65 sm:p-6'
      }
      href={`/guides/${guide.slug}`}
      prefetch={false}
    >
      {content}
    </Link>
  );
};
