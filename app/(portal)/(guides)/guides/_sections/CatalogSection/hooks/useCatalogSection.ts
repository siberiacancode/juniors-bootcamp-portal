import { useDebounceCallback } from '@siberiacancode/reactuse';
import { debounce, parseAsArrayOf, parseAsString, useQueryStates } from 'nuqs';

import { yandexMetrika } from '@/lib/yandex-metrika';

import type { Guide } from '../components';

const guidesQueryParams = {
  search: parseAsString.withDefault(''),
  tags: parseAsArrayOf(parseAsString).withDefault([])
};

export const useCatalogSection = (guides: Guide[]) => {
  const [{ search, tags }, setQueryParams] = useQueryStates(guidesQueryParams);
  const labels = [...new Set(guides.flatMap((guide) => guide.labels))].sort(
    (a, b) => Number(b === 'needful') - Number(a === 'needful')
  );

  const trackSearch = useDebounceCallback((value: string) => {
    yandexMetrika({
      eventName: 'reachGoal',
      target: 'guide_search_input',
      params: { search: value.trim() }
    });
  }, 300);

  const onTagsChange = (nextTags: string[]) => {
    setQueryParams({ tags: nextTags });
    const tag = nextTags.find((value) => !tags.includes(value));
    if (tag)
      yandexMetrika({ eventName: 'reachGoal', target: 'guide_badge_click', params: { tag } });
  };

  const query = search.trim().toLowerCase();
  const isFiltered = !!query || !!tags.length;
  const filteredGuides = isFiltered
    ? guides.filter(
        (guide) =>
          (guide.title.toLowerCase().includes(query) ||
            guide.description.toLowerCase().includes(query)) &&
          tags.every((tag) => guide.labels.includes(tag))
      )
    : guides;

  const onSearchChange = (value: string) => {
    setQueryParams({ search: value }, { limitUrlUpdates: debounce(300) });
    trackSearch(value);
  };

  return {
    state: { search, tags, labels, filteredGuides, isFiltered },
    functions: {
      onSearchChange,
      onTagsChange,
      onClearSearch: () => setQueryParams({ search: '' }),
      onResetFilters: () => setQueryParams(null)
    }
  };
};
