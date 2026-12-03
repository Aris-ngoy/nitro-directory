import {
  BookOpenTextIcon,
  CalendarDotsIcon,
  DownloadSimpleIcon,
  GitForkIcon,
  GithubLogoIcon,
  StarIcon,
} from '@phosphor-icons/react/ssr';

import LibraryBadge from '~/components/LibraryBadge';
import { FOCUS_ACTIVE_CLASSES } from '~/lib/style';
import { type EnrichedEntry, LibraryMetric } from '~/lib/types';
import { tw } from '~/lib/utils';

const countFormatter = new Intl.NumberFormat('en-US');
const dateFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

type Props = {
  library: EnrichedEntry;
};

export default function LibraryTile({ library }: Props) {
  const name = library.npmPkg ?? library.githubUrl.split('/').filter(Boolean).at(-1);
  const license = typeof library.license === 'string' ? library.license : library.license?.type;

  const metrics = [
    library.npmDownloads && {
      label: 'Downloads',
      value: countFormatter.format(library.npmDownloads.lastMonth),
      Icon: DownloadSimpleIcon,
      href: library.npmPkg ? `https://www.npmjs.com/package/${library.npmPkg}` : undefined,
    },
    library.stars > 0 && {
      label: 'Stars',
      value: countFormatter.format(library.stars),
      Icon: StarIcon,
    },
    library.forks > 0 && {
      label: 'Forks',
      value: countFormatter.format(library.forks),
      Icon: GitForkIcon,
    },
    {
      label: 'License',
      value: license ?? 'Unknown',
      Icon: BookOpenTextIcon,
      href: license ? `https://choosealicense.com/licenses/${license.toLowerCase()}` : undefined,
      small: true,
    },
  ].filter(Boolean) as LibraryMetric[];

  return (
    <article className="bg-paper-raised border-rule grid min-w-0 border sm:grid-cols-[minmax(0,1fr)_220px]">
      <div className="flex min-w-0 flex-col gap-3 px-5 py-4 max-sm:px-4 max-sm:py-3">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <h3 className="font-serif text-lg leading-tight font-medium">
            <a
              href={library.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${name} on GitHub`}
              className={tw(
                'decoration-pencil-muted inline-flex items-center gap-2 rounded-sm underline underline-offset-2 transition-colors',
                'hover:decoration-pencil',
                FOCUS_ACTIVE_CLASSES,
                'focus-visible:outline-offset-2'
              )}>
              <span className="break-all">{name}</span>
              <GithubLogoIcon size={16} className="text-muted shrink-0" aria-hidden="true" />
            </a>
          </h3>
          {library.version && (
            <>
              <span className="text-muted opacity-40">•</span>
              <span className="text-muted font-mono text-xs">{library.version}</span>
            </>
          )}
          <div className="text-muted ml-auto flex items-center gap-1 text-xs font-light">
            <time dateTime={library.updatedAt}>{dateFormatter.format(new Date(library.updatedAt))}</time>
            <CalendarDotsIcon className="text-muted shrink-0" aria-hidden="true" />{' '}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {library.android && <LibraryBadge label="Android" />}
          {library.ios && <LibraryBadge label="iOS" />}
          {library.dev && <LibraryBadge label="Developer tool" />}
        </div>
        <p className="text-muted text-sm leading-6">{library.description || 'No description provided yet.'}</p>
      </div>
      <dl className="border-rule flex h-full flex-col gap-1.5 self-start border-t px-4 py-4 sm:grid-cols-1 sm:content-center sm:border-t-0 sm:border-l sm:px-5">
        {metrics.map(metric => {
          const Icon = metric.Icon;
          return (
            <div key={metric.label} className="flex min-w-0 items-center justify-between">
              <dt className="text-muted flex items-center gap-1.5 text-[10px] tracking-wide uppercase">
                {Icon && <Icon size={12} aria-hidden="true" />}
                {metric.label}
              </dt>
              <dd className={tw('text-ink text-sm font-medium tabular-nums', metric.small && 'text-xs')}>
                {metric.href ? (
                  <a
                    href={metric.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${name} on npm`}
                    className={tw(
                      'decoration-pencil-muted inline-flex items-center gap-1 rounded-sm underline underline-offset-2 transition-colors',
                      'hover:decoration-pencil',
                      FOCUS_ACTIVE_CLASSES,
                      'focus-visible:outline-offset-2'
                    )}>
                    {metric.value}
                  </a>
                ) : (
                  metric.value
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </article>
  );
}
