'use client';

import { useCopy } from '@siberiacancode/reactuse';
import { ArrowUpRightIcon, CheckIcon, CopyIcon, PlusIcon } from 'lucide-react';
import { useIntl } from 'react-intl';

import {
  ClaudeIcon,
  CursorIcon,
  GeminiIcon,
  GithubCopilotIcon,
  OpenAIIcon,
  SkillsshWordmarkIcon
} from '@/components/icons';
import { IconButton, Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui';
import { LINKS } from '@/constants';

const COMMAND = 'npx skills add siberiacancode/agent-skills';
const INSTALL_TABS = [
  {
    value: 'all',
    label: 'label.allAgents',
    icons: { OpenAIIcon, CursorIcon, GithubCopilotIcon, GeminiIcon, PlusIcon },
    command: COMMAND
  },
  {
    value: 'claude',
    label: 'label.claudeCode',
    icons: { ClaudeIcon },
    command: `${COMMAND} -a claude-code`
  }
] as const;

export const SkillsInstall = () => {
  const intl = useIntl();
  const { copied, copy, value: copiedCommand } = useCopy(2000);

  return (
    <div className='mt-7 rounded-16 border border-border-soft bg-muted/50 p-3 pt-0 md:mt-12 md:p-4 md:pt-0 dark:bg-[#111]'>
      <Tabs className='gap-3 md:gap-4' defaultValue='all'>
        <TabsList
          aria-label={intl.formatMessage({ id: 'label.agentSelection' })}
          className='-mx-3 w-auto justify-start rounded-none border-b border-border-soft bg-transparent px-3 py-0 group-data-horizontal/tabs:rounded-none max-md:h-13 md:-mx-4 md:px-4'
        >
          {INSTALL_TABS.map(({ value, label, icons }) => (
            <TabsTrigger
              key={value}
              aria-label={intl.formatMessage({ id: label })}
              className='h-full flex-none rounded-none border-b-2 border-transparent data-[state=inactive]:opacity-50 data-active:border-foreground data-active:bg-transparent data-active:shadow-none'
              value={value}
            >
              <span aria-hidden className='flex -space-x-1'>
                {Object.entries(icons).map(([name, Icon]) => (
                  <span
                    key={name}
                    className='grid size-6 shrink-0 place-items-center rounded-full border border-[#e0e0e0] bg-white text-black ring-2 ring-[#f3f3f3] *:size-4 max-md:size-5 max-md:*:size-3.5 dark:ring-[#111] dark:has-[.lucide-plus]:border-secondary dark:has-[.lucide-plus]:bg-secondary dark:has-[.lucide-plus]:text-foreground'
                  >
                    <Icon />
                  </span>
                ))}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
        {INSTALL_TABS.map(({ value, command }) => {
          const isCopied = copied && copiedCommand === command;

          return (
            <TabsContent key={value} value={value}>
              <div className='flex items-center gap-2 rounded-12 border border-border-soft bg-background p-2 pl-4'>
                <span aria-hidden className='text-foreground/70'>
                  $
                </span>
                <code
                  className='min-w-0 flex-1 truncate text-[13px] max-md:text-[12px]'
                  title={command}
                >
                  {command}
                </code>
                <IconButton
                  aria-label={intl.formatMessage({
                    id: isCopied ? 'label.copied' : 'label.copyCommand'
                  })}
                  className='dark:bg-[#161616] dark:hover:bg-secondary'
                  size='sm'
                  variant='secondary'
                  onClick={() => copy(command)}
                >
                  {isCopied ? <CheckIcon /> : <CopyIcon />}
                </IconButton>
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
      <a
        aria-label={intl.formatMessage({ id: 'label.skillsSh' })}
        className='mt-3 ml-auto flex w-fit items-center'
        href={LINKS.OPENSOURCE.AGENT_SKILLS}
      >
        <SkillsshWordmarkIcon className='h-4 w-auto' />
        <ArrowUpRightIcon className='size-3' />
      </a>
    </div>
  );
};
