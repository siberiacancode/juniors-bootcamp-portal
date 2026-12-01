'use client';

import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';
import { ChevronDownIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

const Accordion = ({ className, ...props }: AccordionPrimitive.Root.Props) => (
  <AccordionPrimitive.Root
    className={cn('flex w-full flex-col gap-4', className)}
    data-slot='accordion'
    {...props}
  />
);

const AccordionItem = ({ className, ...props }: AccordionPrimitive.Item.Props) => (
  <AccordionPrimitive.Item
    className={cn('min-w-0 rounded-24 bg-secondary px-5 py-4 sm:px-8 sm:py-6', className)}
    data-slot='accordion-item'
    {...props}
  />
);

const AccordionTrigger = ({ className, children, ...props }: AccordionPrimitive.Trigger.Props) => (
  <AccordionPrimitive.Header className='flex'>
    <AccordionPrimitive.Trigger
      className={cn(
        'group flex min-w-0 flex-1 items-start justify-between gap-4 text-left text-[20px]/7 font-medium text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 sm:text-[24px]/8',
        className
      )}
      data-slot='accordion-trigger'
      {...props}
    >
      {children}
      <ChevronDownIcon className='mt-1 size-5 shrink-0 transition-transform duration-200 group-aria-expanded:rotate-180 sm:size-6' />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
);

const AccordionContent = ({ className, children, ...props }: AccordionPrimitive.Panel.Props) => (
  <AccordionPrimitive.Panel
    className='overflow-hidden text-foreground/70 motion-reduce:animate-none data-open:animate-accordion-down data-closed:animate-accordion-up'
    data-slot='accordion-content'
    {...props}
  >
    <div
      className={cn(
        'h-(--accordion-panel-height) pt-4 text-[16px]/6 data-ending-style:h-0 data-starting-style:h-0 sm:text-[18px]/7 [&_a]:underline',
        className
      )}
    >
      {children}
    </div>
  </AccordionPrimitive.Panel>
);

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
