import type { MDXComponents } from 'mdx/types';

import { Typography } from '@/components/ui';
import { CUSTOM_COMPONENTS } from '@/markdown';

export const DOCS_MDX_COMPONENTS = {
  ...CUSTOM_COMPONENTS,
  h2: (props) => (
    <Typography as='h2' className='mt-12 mb-6 scroll-mt-24' variant='title-lg' {...props} />
  ),
  h3: (props) => (
    <Typography as='h3' className='mt-10 mb-5 scroll-mt-24' variant='title-md' {...props} />
  ),
  p: (props) => <Typography as='p' className='mb-6' variant='body-md' {...props} />
} satisfies MDXComponents;
