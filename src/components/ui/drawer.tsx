'use client';

import type { ComponentProps } from 'react';

import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';

import { cn } from '@/lib/utils';

const Drawer = (props: DrawerPrimitive.Root.Props) => (
  <DrawerPrimitive.Root data-slot='drawer' swipeDirection='down' {...props} />
);

const DrawerTrigger = (props: DrawerPrimitive.Trigger.Props) => (
  <DrawerPrimitive.Trigger data-slot='drawer-trigger' {...props} />
);

const DrawerClose = (props: DrawerPrimitive.Close.Props) => (
  <DrawerPrimitive.Close data-slot='drawer-close' {...props} />
);

const DrawerContent = ({ children, className, ...props }: DrawerPrimitive.Popup.Props) => (
  <DrawerPrimitive.Portal>
    <DrawerPrimitive.Backdrop
      className='fixed inset-0 z-50 bg-black/30 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0'
      data-slot='drawer-overlay'
    />
    <DrawerPrimitive.Viewport className='pointer-events-none fixed inset-0 z-50'>
      <DrawerPrimitive.Popup
        className={cn(
          'pointer-events-auto fixed inset-x-0 bottom-0 flex max-h-[85dvh] flex-col rounded-t-24 border border-border-soft bg-background text-foreground shadow-xl transition-[transform,opacity] duration-300 outline-none [--closed-transform:translate3d(0,100%,0)] data-ending-style:transform-(--closed-transform) data-starting-style:transform-(--closed-transform) data-swiping:duration-0',
          'transform-[translate3d(0,var(--drawer-swipe-movement-y,0px),0)]',
          className
        )}
        data-slot='drawer-popup'
        {...props}
      >
        <div
          aria-hidden='true'
          className='mx-auto mt-3 mb-2 h-1 w-10 shrink-0 rounded-full bg-muted'
          data-slot='drawer-swipe-handle'
        />
        <DrawerPrimitive.Content className='flex min-h-0 flex-1 flex-col overflow-y-auto'>
          {children}
        </DrawerPrimitive.Content>
      </DrawerPrimitive.Popup>
    </DrawerPrimitive.Viewport>
  </DrawerPrimitive.Portal>
);

const DrawerHeader = ({ className, ...props }: ComponentProps<'div'>) => (
  <div className={cn('shrink-0 px-5 pt-4', className)} data-slot='drawer-header' {...props} />
);

const DrawerFooter = ({ className, ...props }: ComponentProps<'div'>) => (
  <div className={cn('shrink-0 px-5 pt-3 pb-6', className)} data-slot='drawer-footer' {...props} />
);

const DrawerTitle = ({ className, ...props }: DrawerPrimitive.Title.Props) => (
  <DrawerPrimitive.Title
    className={cn('text-[20px] font-bold', className)}
    data-slot='drawer-title'
    {...props}
  />
);

const DrawerDescription = ({ className, ...props }: DrawerPrimitive.Description.Props) => (
  <DrawerPrimitive.Description
    className={cn('text-[14px] text-muted-fg', className)}
    data-slot='drawer-description'
    {...props}
  />
);

export {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
};
