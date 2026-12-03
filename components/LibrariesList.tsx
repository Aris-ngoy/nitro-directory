'use client';

import { useState } from 'react';
import useSWR from 'swr';

import LibrariesSkeleton from '~/components/LibrariesSkeleton';
import LibraryTile from '~/components/LibraryTile';
import Select, { type SelectOption } from '~/components/Select';
import { FOCUS_ACTIVE_CLASSES } from '~/lib/style';
import { type EnrichedEntry, type LibrarySort } from '~/lib/types';
import { compareLibraries, tw } from '~/lib/utils';

const countFormatter = new Intl.NumberFormat('en-US');
const sortOptions: readonly SelectOption<LibrarySort>[] = [
  { value: 'updated', label: 'Recently updated' },
  { value: 'added', label: 'Recently added' },
  { value: 'downloads', label: 'Most downloads' },
  { value: 'stars', label: 'Most stars' },
];

type Props = {
  query: string;
  onQueryChange: (query: string) => void;
};

export default function LibrariesList({ query, onQueryChange }: Props) {
  const [sort, setSort] = useState<LibrarySort>('updated');
  const {
    data: libraries,
    error,
    isLoading,
    mutate,
  } = useSWR<EnrichedEntry[]>('/api/data', async (url: string) => {
    const response = await fetch(url, { cache: 'no-store' });

    if (!response.ok) {
      throw new Error(`Failed to load package data (${response.status})`);
    }

    return response.json();
  });
  const normalizedQuery = query.trim().toLowerCase();
  const filteredLibraries = libraries
    ?.filter(library => {
      if (!normalizedQuery) {
        return true;
      }

      return [library.npmPkg, library.githubUrl, library.description]
        .filter((value): value is string => typeof value === 'string')
        .some(value => value.toLowerCase().includes(normalizedQuery));
    })
    .sort((a, b) => compareLibraries(a, b, sort));
  const filteredCount = filteredLibraries?.length ?? 0;

  return (
    <section aria-labelledby="libraries-heading" className="px-8 py-6 max-sm:px-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h2 id="libraries-heading" className="text-muted font-serif text-xl font-medium">
            Packages list
          </h2>
          <span className="text-muted opacity-40">•</span>
          <div className="flex flex-wrap items-center gap-4">
            <p className="text-muted text-sm">
              {libraries ? (
                <span className="font-light">
                  <span className="font-semibold">{countFormatter.format(filteredCount)}</span>{' '}
                  {filteredCount === 1 ? 'package' : 'packages'}
                </span>
              ) : error ? (
                'Unavailable'
              ) : (
                'Loading…'
              )}
            </p>
          </div>
        </div>
        <div className="min-w-44">
          <span id="libraries-sort-label" className="sr-only">
            Sort packages
          </span>
          <Select labelledBy="libraries-sort-label" options={sortOptions} value={sort} onChange={setSort} />
        </div>
      </div>
      {isLoading && !libraries ? (
        <LibrariesSkeleton />
      ) : error && !libraries ? (
        <div role="alert" className="border-rule flex flex-wrap items-center justify-between gap-4 border px-5 py-4">
          <p className="text-muted text-sm">Couldn’t load packages. Check your connection and try again.</p>
          <button
            type="button"
            onClick={async () => {
              await mutate();
            }}
            className={tw(
              'border-rule text-ink hover:border-pencil rounded-sm border px-3 py-2 text-sm',
              FOCUS_ACTIVE_CLASSES
            )}>
            Retry
          </button>
        </div>
      ) : filteredLibraries && filteredLibraries.length > 0 ? (
        <div className="grid gap-3.5">
          {filteredLibraries.map(library => (
            <LibraryTile key={library.githubUrl} library={library} />
          ))}
        </div>
      ) : libraries && libraries.length > 0 ? (
        <div role="status" className="bg-paper-raised border-rule border px-4 py-6 text-center">
          <p className="text-ink text-sm">No packages match &quot;{query.trim()}&quot;.</p>
          <button
            type="button"
            onClick={() => onQueryChange('')}
            className={tw(
              'text-muted decoration-pencil-muted mt-2 cursor-pointer rounded-sm text-sm underline underline-offset-4',
              'hover:decoration-pencil',
              FOCUS_ACTIVE_CLASSES
            )}>
            Clear search
          </button>
        </div>
      ) : (
        <p className="text-muted border-rule border px-4 py-6 text-center text-sm">
          No libraries yet. Run `bun run data:update` to populate this list.
        </p>
      )}
    </section>
  );
}
