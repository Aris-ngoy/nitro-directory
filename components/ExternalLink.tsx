import { PropsWithChildren } from 'react';

import { FOCUS_ACTIVE_CLASSES } from '~/lib/style';
import { tw } from '~/lib/utils';

type Props = PropsWithChildren<{
  href: string;
  className?: string;
  ariaLabel?: string;
}>;

export default function ExternalLink({ href, className, ariaLabel, children }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={tw(
        'decoration-pencil-muted rounded-sm underline underline-offset-2 transition-colors',
        'hover:decoration-pencil',
        FOCUS_ACTIVE_CLASSES,
        'focus-visible:outline-offset-2',
        className
      )}>
      {children}
    </a>
  );
}
