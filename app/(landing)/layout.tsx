import type { ReactNode } from 'react';

import { FooterSection } from './_sections';

interface LandingLayoutProps {
  children: ReactNode;
}

const LandingLayout = ({ children }: LandingLayoutProps) => (
  <>
    <div className='flex flex-1 flex-col'>{children}</div>
    <FooterSection />
  </>
);

export default LandingLayout;
