import { ArrowUpRightIcon } from '@phosphor-icons/react/ssr';

import NitroUILogo from '~/components/NitroUILogo';
import { CONTENT_WRAPPER_CLASSES, FOCUS_ACTIVE_CLASSES } from '~/lib/style';
import { tw } from '~/lib/utils';

export default function Footer() {
  return (
    <footer
      className={tw(
        'border-rule text-muted grid min-h-16 grid-cols-3 items-center gap-x-5 gap-y-2 border border-b-0',
        'max-sm:grid-cols-1 max-sm:py-4 max-sm:text-center max-sm:text-[10px]',
        CONTENT_WRAPPER_CLASSES
      )}>
      <a
        href="#top"
        className={tw(
          'text-ink font-slab justify-self-start rounded-sm text-left text-sm font-medium max-sm:text-center',
          FOCUS_ACTIVE_CLASSES
        )}>
        NitroUI <span className="text-muted">Directory</span>
      </a>
      <a
        href="https://nitro-ui.com"
        target="_blank"
        rel="noopener noreferrer"
        className={tw('text-ink mx-auto rounded-sm', FOCUS_ACTIVE_CLASSES)}>
        <NitroUILogo />
      </a>
      <a
        href="https://github.com/simek/nitro-directory"
        target="_blank"
        rel="noopener noreferrer"
        className={tw(
          'group inline-flex items-center gap-0.5 justify-self-end rounded-sm text-xs',
          'hover:text-pencil',
          FOCUS_ACTIVE_CLASSES
        )}>
        If we missed your work, feel free to submit a PR.
        <ArrowUpRightIcon size={13} className="text-muted/80 group-hover:text-pencil/80 shrink-0 max-sm:hidden" />
      </a>
    </footer>
  );
}
