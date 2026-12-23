'use client';

import { SearchIcon, XIcon } from 'lucide-react';
import { useIntl } from 'react-intl';

import { EmptyFolderIcon, ReactuseIcon, SkillsshWordmarkIcon } from '@/components/icons';
import {
  Button,
  Empty,
  EmptyDescription,
  EmptyTitle,
  IconButton,
  InputGroup,
  InputGroupAddon,
  InputGroupIconButton,
  InputGroupInput,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger
} from '@/components/ui';
import { LINKS } from '@/constants';
import { IntlText } from '@/intl';

import type { Guide } from './components';

import { GuideCard } from './components';
import { useCatalogSection } from './hooks/useCatalogSection';

interface CatalogSectionProps {
  guides: Guide[];
}

export const CatalogSection = ({ guides }: CatalogSectionProps) => {
  const intl = useIntl();
  const { state, functions } = useCatalogSection(guides);

  const labelName = (label: string) =>
    intl.formatMessage({ id: `select.guideTopic.${label}` as MessagePath, defaultMessage: label });

  const externalGuides = [
    {
      description: intl.formatMessage({ id: 'page.guides.reactuseCard.description' }),
      href: 'https://reactuse.org',
      icon: <ReactuseIcon className='h-9 w-auto' />,
      labels: ['react'],
      title: intl.formatMessage({ id: 'page.guides.reactuseCard.title' })
    },
    {
      description: intl.formatMessage({ id: 'page.guides.skillsCard.description' }),
      href: LINKS.OPENSOURCE.AGENT_SKILLS,
      icon: <SkillsshWordmarkIcon className='h-9 w-auto' />,
      labels: ['ai'],
      title: intl.formatMessage({ id: 'page.guides.skillsCard.title' })
    }
  ];
  const cards = state.isFiltered
    ? state.filteredGuides
    : [...guides.slice(0, 1), ...externalGuides, ...guides.slice(1)];
  const topics = state.tags.length
    ? state.tags.map(labelName).join(', ')
    : intl.formatMessage({ id: 'select.guideTopic.all' });

  return (
    <section className='flex flex-col gap-6'>
      <div className='flex flex-col gap-2 md:flex-row'>
        <InputGroup className='md:max-w-110 dark:bg-transparent'>
          <InputGroupAddon align='start' className='pl-5 text-surface dark:text-muted-fg'>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            aria-label={intl.formatMessage({ id: 'field.search.label' })}
            placeholder={intl.formatMessage({ id: 'field.search.placeholder' })}
            value={state.search}
            onChange={(event) => functions.onSearchChange(event.target.value)}
          />
          {!!state.search && (
            <InputGroupAddon align='end'>
              <InputGroupIconButton
                aria-label={intl.formatMessage({ id: 'button.clearSearch' })}
                onClick={functions.onClearSearch}
              >
                <XIcon />
              </InputGroupIconButton>
            </InputGroupAddon>
          )}
        </InputGroup>
        <div className='flex min-w-0 items-center gap-2 md:w-65 md:shrink-0'>
          <Select multiple value={state.tags} onValueChange={functions.onTagsChange}>
            <SelectTrigger
              aria-label={intl.formatMessage({ id: 'select.guideTopic.label' })}
              size='lg'
            >
              <span className='truncate'>{topics}</span>
            </SelectTrigger>
            <SelectContent>
              {state.labels.map((label) => (
                <SelectItem key={label} value={label}>
                  {labelName(label)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {!!state.tags.length && (
            <IconButton
              aria-label={intl.formatMessage({ id: 'button.resetTopics' })}
              className='shrink-0'
              shape='round'
              size='sm'
              variant='secondary'
              onClick={() => functions.onTagsChange([])}
            >
              <XIcon />
            </IconButton>
          )}
        </div>
      </div>
      {cards.length ? (
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'>
          {cards.map((guide) => (
            <GuideCard
              key={'href' in guide ? guide.href : guide.slug}
              guide={guide}
              labelName={labelName}
            />
          ))}
        </div>
      ) : (
        <Empty>
          <EmptyFolderIcon height={80} width={80} />
          <EmptyTitle>
            <IntlText path='page.guides.empty.title' />
          </EmptyTitle>
          <EmptyDescription>
            <IntlText path='page.guides.empty.description' />
          </EmptyDescription>
          <Button variant='secondary' onClick={functions.onResetFilters}>
            <IntlText path='button.resetFilters' />
          </Button>
        </Empty>
      )}
    </section>
  );
};
