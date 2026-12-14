import type { Folder } from 'fumadocs-core/page-tree';

import { tasksSource } from '@/lib/source';

export const getTaskFolder = (id: string) =>
  tasksSource.pageTree.children.find(
    (node): node is Folder =>
      node.type === 'folder' &&
      node.children.some((child) => child.type === 'page' && child.url === `/tasks/${id}`)
  );
