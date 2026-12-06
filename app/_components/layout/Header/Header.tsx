import { guidesSource, tasksSource } from '@/lib/source';

import { HeaderContent } from './HeaderContent';

export const Header = () => {
  const tree = [...tasksSource.pageTree.children, ...guidesSource.pageTree.children];

  return <HeaderContent tree={tree} />;
};
