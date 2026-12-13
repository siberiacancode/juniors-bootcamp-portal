'use client';

import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';

import { cn } from '@/lib/utils';

const TooltipProvider = ({ delay = 0, ...props }: TooltipPrimitive.Provider.Props) => (
  <TooltipPrimitive.Provider delay={delay} {...props} />
);

const Tooltip = (props: TooltipPrimitive.Root.Props) => <TooltipPrimitive.Root {...props} />;

const TooltipTrigger = (props: TooltipPrimitive.Trigger.Props) => (
  <TooltipPrimitive.Trigger data-slot='tooltip-trigger' {...props} />
);

const TooltipContent = ({
  className,
  side = 'top',
  sideOffset = 6,
  align = 'center',
  alignOffset = 0,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<TooltipPrimitive.Positioner.Props, 'align' | 'alignOffset' | 'side' | 'sideOffset'>) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Positioner
      align={align}
      alignOffset={alignOffset}
      className='isolate z-50'
      side={side}
      sideOffset={sideOffset}
    >
      <TooltipPrimitive.Popup
        className={cn(
          'inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-8 bg-foreground px-3 py-1.5 text-[12px] text-background shadow-lg',
          'transition-[opacity,scale] duration-150',
          'data-starting-style:scale-95 data-starting-style:opacity-0',
          'data-ending-style:scale-95 data-ending-style:opacity-0',
          className
        )}
        data-slot='tooltip-content'
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow
          className={cn(
            'size-2 rotate-45 rounded-2 bg-foreground',
            'data-[side=top]:-bottom-1',
            'data-[side=bottom]:-top-1',
            'data-[side=left]:-right-1',
            'data-[side=right]:-left-1',
            'data-[side=inline-start]:-right-1',
            'data-[side=inline-end]:-left-1'
          )}
          data-slot='tooltip-arrow'
        />
      </TooltipPrimitive.Popup>
    </TooltipPrimitive.Positioner>
  </TooltipPrimitive.Portal>
);

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
