import type { SVGProps } from 'react';

export const CursorIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg height={24} viewBox='0 0 128 128' width={24} xmlns='http://www.w3.org/2000/svg' {...props}>
    <path d='M64 0 118.4 32v64L64 128 9.6 96V32Z' fill='#bcbcbc' />
    <path d='M64 0v32H9.6Z' fill='#757575' />
    <path d='M64 0v32h54.4ZM9.6 32v64L64 64Z' fill='#616161' />
    <path d='M118.4 32v64L64 64Z' fill='#424242' />
    <path d='M9.6 32h108.8L64 128V64Z' fill='#ececec' />
  </svg>
);
