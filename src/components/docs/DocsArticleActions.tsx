'use client';

import type { ComponentProps } from 'react';

import { Menu } from '@base-ui/react/menu';
import { useCopy, useDisclosure } from '@siberiacancode/reactuse';
import { CheckIcon, CopyIcon, ExternalLinkIcon, FileTextIcon, SparklesIcon } from 'lucide-react';
import { useIntl } from 'react-intl';

import { IconButton, Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui';
import { IntlText } from '@/intl';
import { cn } from '@/lib/utils';

interface DocsArticleActionsProps extends ComponentProps<'div'> {
  articleUrl: string;
}

export const DocsArticleActions = ({
  className,
  articleUrl,
  ...props
}: DocsArticleActionsProps) => {
  const intl = useIntl();
  const { copied, copy } = useCopy(1500);
  const menu = useDisclosure(false);

  return (
    <div
      className={cn('flex shrink-0 items-center gap-1', className)}
      data-slot='docs-article-actions'
      {...props}
    >
      <Tooltip>
        <TooltipTrigger
          render={
            <IconButton
              aria-label={intl.formatMessage({
                id: copied ? 'label.copied' : 'label.copyPage'
              })}
              className={copied ? 'text-(--color-green-500)' : 'text-muted-fg'}
              size='sm'
              variant='ghost'
              onClick={() => copy(window.location.href)}
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
            </IconButton>
          }
          closeOnClick={false}
        />
        <TooltipContent side='bottom'>
          <IntlText path={copied ? 'label.copied' : 'label.copyPage'} />
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger
          render={
            <IconButton
              asChild
              aria-label={intl.formatMessage({ id: 'label.openMarkdown' })}
              className='text-muted-fg'
              size='sm'
              variant='ghost'
            >
              <a href={articleUrl} rel='noopener noreferrer' target='_blank'>
                <FileTextIcon />
              </a>
            </IconButton>
          }
        />
        <TooltipContent side='bottom'>
          <IntlText path='label.openMarkdown' />
        </TooltipContent>
      </Tooltip>

      <Menu.Root open={menu.opened} onOpenChange={menu.toggle}>
        <Tooltip disabled={menu.opened}>
          <TooltipTrigger
            render={
              <Menu.Trigger
                render={
                  <IconButton
                    aria-label={intl.formatMessage({ id: 'label.askAi' })}
                    className='text-muted-fg'
                    size='sm'
                    variant='ghost'
                  >
                    <SparklesIcon />
                  </IconButton>
                }
              />
            }
          />
          <TooltipContent side='bottom'>
            <IntlText path='label.askAi' />
          </TooltipContent>
        </Tooltip>

        <Menu.Portal>
          <Menu.Positioner align='end' side='bottom' sideOffset={8}>
            <Menu.Popup className='z-50 min-w-48 rounded-16 border border-border-soft bg-background p-1.5 text-[14px] shadow-lg outline-none'>
              <Menu.LinkItem
                className='flex items-center justify-between gap-3 rounded-12 px-3 py-2 outline-none data-highlighted:bg-muted'
                href='https://chatgpt.com/'
                rel='noopener noreferrer'
                target='_blank'
              >
                <IntlText path='button.openChatGPT' />
                <ExternalLinkIcon className='size-4 text-muted-fg' />
              </Menu.LinkItem>

              <Menu.LinkItem
                className='flex items-center justify-between gap-3 rounded-12 px-3 py-2 outline-none data-highlighted:bg-muted'
                href='https://claude.ai/new'
                rel='noopener noreferrer'
                target='_blank'
              >
                <IntlText path='button.openClaude' />
                <ExternalLinkIcon className='size-4 text-muted-fg' />
              </Menu.LinkItem>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </div>
  );
};
