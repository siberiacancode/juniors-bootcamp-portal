import type { ReactNode } from 'react';

import { Footer } from './_components/Footer/Footer';

interface PortalLayoutProps {
  children: ReactNode;
}

const PortalLayout = ({ children }: PortalLayoutProps) => (
  <>
    <div className='flex flex-1 flex-col'>{children}</div>
    <Footer />
  </>
);

export default PortalLayout;
