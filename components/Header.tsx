import { CircleHalfIcon, GithubLogoIcon, MoonIcon, SunIcon } from '@phosphor-icons/react/ssr';

import DirectoryLogo from '~/components/DirectoryLogo';
import GridJoiner from '~/components/GridJoiner';
import { CONTENT_WRAPPER_CLASSES, FOCUS_ACTIVE_CLASSES } from '~/lib/style';
import { toggleTheme } from '~/lib/theme';
import { tw } from '~/lib/utils';

export default function Header() {
  return (
    <header
      id="top"
      className={tw(
        'border-rule bg-paper/85 sticky top-0 z-30 flex h-18 items-center justify-between border border-t-0 backdrop-blur-md',
        'max-sm:h-15.5',
        CONTENT_WRAPPER_CLASSES
      )}>
      <a
        className={tw(
          'text-ink inline-flex items-center gap-3 rounded-sm font-serif text-2xl font-medium transition-opacity',
          'max-sm:text-base',
          'hover:opacity-80',
          FOCUS_ACTIVE_CLASSES,
          'focus-visible:outline-offset-4'
        )}
        href="https://nitro.directory"
        aria-label="Nitro Directory">
        <DirectoryLogo />
        <span>
          NitroUI <span className="text-muted">Directory</span>
        </span>
      </a>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Cycle color theme"
          onClick={toggleTheme}
          className={tw(
            'text-muted inline-flex size-10 cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent p-0',
            'hover:text-pencil',
            FOCUS_ACTIVE_CLASSES
          )}>
          <CircleHalfIcon
            size={20}
            className="theme-toggle-icon theme-toggle-icon-automatic transition-colors"
            aria-hidden="true"
          />
          <SunIcon
            size={20}
            className="theme-toggle-icon theme-toggle-icon-light transition-colors"
            aria-hidden="true"
          />
          <MoonIcon
            size={20}
            className="theme-toggle-icon theme-toggle-icon-dark transition-colors"
            aria-hidden="true"
          />
        </button>
        <a
          href="https://github.com/simek/nitro-directory"
          target="_blank"
          rel="noopener noreferrer"
          className={tw(
            'text-muted inline-flex h-10 items-center gap-1.5 rounded-sm text-sm font-semibold transition-colors',
            'max-sm:text-xs',
            'hover:text-pencil',
            FOCUS_ACTIVE_CLASSES
          )}>
          <GithubLogoIcon size={20} />
          GitHub
        </a>
      </div>
      <GridJoiner className="bottom-0 left-0 -translate-x-1/2 translate-y-1/2" />
      <GridJoiner className="right-0 bottom-0 translate-x-1/2 translate-y-1/2" />
    </header>
  );
}
