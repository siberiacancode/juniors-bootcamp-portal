import type { SVGProps } from 'react';

export const GithubCopilotIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg height={24} viewBox='0 0 128 128' width={24} xmlns='http://www.w3.org/2000/svg' {...props}>
    <defs>
      <linearGradient id='githubcopilot-shell' x2='0' y2='1'>
        <stop stopColor='#bf69dc' />
        <stop offset='.48' stopColor='#5751ca' />
        <stop offset='1' stopColor='#4185ec' />
      </linearGradient>
      <linearGradient id='githubcopilot-lens' x2='0' y2='1'>
        <stop stopColor='#9451ce' />
        <stop offset='1' stopColor='#253abc' />
      </linearGradient>
      <radialGradient cx='.4' cy='.2' id='githubcopilot-face' r='.8'>
        <stop stopColor='#495cce' />
        <stop offset='1' stopColor='#171d8b' />
      </radialGradient>
    </defs>
    <path
      d='M15 57C19-4 109-4 113 57Q119 56 127 69V89C97 125 31 125 1 89V69Q9 56 15 57Z'
      fill='url(#githubcopilot-shell)'
    />
    <path
      d='M22 64Q64 26 106 64V96Q64 118 22 96Z'
      fill='url(#githubcopilot-face)'
      stroke='#10166c'
      strokeWidth='2'
    />
    <path d='M51 77v10M78 77v10' stroke='#00fbff' strokeLinecap='round' strokeWidth='10' />
    <path d='M56 41h16' stroke='#111372' strokeWidth='6' />
    <g>
      <path
        d='M19 44Q19 22 43 20Q63 18 62 40Q61 63 38 63Q18 63 19 44Z'
        fill='url(#githubcopilot-shell)'
      />
      <path
        d='M25 43Q25 26 43 25Q58 23 56 40Q55 56 38 56Q24 56 25 43Z'
        fill='url(#githubcopilot-lens)'
        stroke='#3229a7'
        strokeWidth='1.5'
      />
    </g>
    <g transform='translate(128 0) scale(-1 1)'>
      <path
        d='M19 44Q19 22 43 20Q63 18 62 40Q61 63 38 63Q18 63 19 44Z'
        fill='url(#githubcopilot-shell)'
      />
      <path
        d='M25 43Q25 26 43 25Q58 23 56 40Q55 56 38 56Q24 56 25 43Z'
        fill='url(#githubcopilot-lens)'
        stroke='#3229a7'
        strokeWidth='1.5'
      />
    </g>
  </svg>
);
