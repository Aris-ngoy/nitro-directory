import { ArrowUpRightIcon } from '@phosphor-icons/react/ssr';

import { CONTENT_WRAPPER_CLASSES, FOCUS_ACTIVE_CLASSES } from '~/lib/style';
import { tw } from '~/lib/utils';

export default function Footer() {
  return (
    <footer
      className={tw(
        'border-rule text-muted flex min-h-16 items-center justify-between gap-x-5 gap-y-2 border border-b-0',
        'max-sm:flex-col max-sm:py-4 max-sm:text-center max-sm:text-[10px]',
        CONTENT_WRAPPER_CLASSES
      )}>
      <a
        href="#top"
        className={tw(
          'text-ink font-slab rounded-sm text-left text-sm font-medium max-sm:text-center',
          FOCUS_ACTIVE_CLASSES
        )}>
        nitroUI <span className="text-muted">Directory</span>
      </a>
      <a
        href="https://github.com/simek/nitro-directory"
        target="_blank"
        rel="noopener noreferrer"
        className={tw(
          'group inline-flex items-center justify-end gap-0.5 rounded-sm text-xs',
          'hover:text-pencil',
          FOCUS_ACTIVE_CLASSES
        )}>
        If we missed your work, feel free to open an issue or submit a PR.
        <ArrowUpRightIcon size={13} className="text-muted/80 group-hover:text-pencil/80 shrink-0 max-sm:hidden" />
      </a>
    </footer>
  );
}
