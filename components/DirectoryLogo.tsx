import { tw } from '~/lib/utils';

type Props = {
  className?: string;
};

export default function DirectoryLogo({ className }: Props) {
  return (
    <svg
      viewBox="8 12 32 23"
      aria-hidden="true"
      focusable="false"
      className={tw('text-pencil-primary h-4.5 shrink-0', className)}
      fill="currentColor">
      <rect x="8" y="12" width="8" height="2" rx="1" />
      <rect x="20" y="12" width="20" height="2" rx="1" />
      <rect x="8" y="15" width="8" height="2" rx="1" />
      <rect x="20" y="15" width="14" height="2" rx="1" />

      <rect x="8" y="21" width="8" height="2" rx="1" />
      <rect x="20" y="21" width="20" height="2" rx="1" />
      <rect x="8" y="24" width="8" height="2" rx="1" />
      <rect x="20" y="24" width="11" height="2" rx="1" />

      <rect x="8" y="30" width="8" height="2" rx="1" />
      <rect x="20" y="30" width="20" height="2" rx="1" />
      <rect x="8" y="33" width="8" height="2" rx="1" />
      <rect x="20" y="33" width="16" height="2" rx="1" />
    </svg>
  );
}
