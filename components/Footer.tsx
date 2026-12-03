import { ArrowUpRightIcon } from '@phosphor-icons/react/ssr';

import GridJoiner from '~/components/GridJoiner';
import NitroUILogo from '~/components/NitroUILogo';
import { CONTENT_WRAPPER_CLASSES, FOCUS_ACTIVE_CLASSES } from '~/lib/style';
import { tw } from '~/lib/utils';

export default function Footer() {
  return (
    <footer
      className={tw(
        'border-rule text-muted relative grid min-h-16 grid-cols-3 items-center gap-x-5 gap-y-4 border border-b-0',
        'max-sm:grid-cols-1 max-sm:py-4 max-sm:text-center max-sm:text-[10px]',
        CONTENT_WRAPPER_CLASSES
      )}>
      <a
        href="#top"
        className={tw(
          'text-ink font-slab justify-self-start rounded-sm text-left text-sm font-medium transition-opacity',
          'hover:opacity-80',
          'max-sm:justify-self-center',
          FOCUS_ACTIVE_CLASSES
        )}>
        NitroUI <span className="text-muted">Directory</span>
      </a>
      <a
        href="https://nitro-ui.com"
        target="_blank"
        rel="noopener noreferrer"
        className={tw('text-ink mx-auto rounded-sm transition-opacity hover:opacity-80', FOCUS_ACTIVE_CLASSES)}>
        <NitroUILogo />
      </a>
      <a
        href="https://github.com/simek/nitro-directory"
        target="_blank"
        rel="noopener noreferrer"
        className={tw(
          'group inline-flex items-center gap-0.5 justify-self-end rounded-sm text-xs font-light',
          'hover:text-pencil',
          'max-sm:justify-self-center',
          FOCUS_ACTIVE_CLASSES
        )}>
        If we missed your work, feel free to submit a PR.
        <ArrowUpRightIcon size={13} className="text-muted/80 group-hover:text-pencil/80 shrink-0 max-sm:hidden" />
      </a>
      <GridJoiner className="top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
      <GridJoiner className="top-0 right-0 translate-x-1/2 -translate-y-1/2" />
    </footer>
  );
}
