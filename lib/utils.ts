import { twMerge } from 'tailwind-merge';

export function tw(...classes: (string | false | null | undefined)[]) {
  return twMerge(classes.filter(Boolean).join(' '));
}
