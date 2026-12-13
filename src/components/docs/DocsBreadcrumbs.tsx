import type { Route } from 'next';
import type { ComponentProps, ReactNode } from 'react';

import Link from 'next/link';
import { Fragment } from 'react';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui';

interface DocsBreadcrumbsProps extends ComponentProps<typeof Breadcrumb> {
  items: {
    href?: string;
    title: ReactNode;
  }[];
}

export const DocsBreadcrumbs = ({ items, ...props }: DocsBreadcrumbsProps) => (
  <Breadcrumb {...props}>
    <BreadcrumbList>
      {items.map((item, index) => (
        <Fragment key={item.href ?? index}>
          {index > 0 && <BreadcrumbSeparator />}
          <BreadcrumbItem>
            {item.href && index !== items.length - 1 ? (
              <BreadcrumbLink render={<Link href={item.href as Route} />}>
                {item.title}
              </BreadcrumbLink>
            ) : (
              <BreadcrumbPage>{item.title}</BreadcrumbPage>
            )}
          </BreadcrumbItem>
        </Fragment>
      ))}
    </BreadcrumbList>
  </Breadcrumb>
);
