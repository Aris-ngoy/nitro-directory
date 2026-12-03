import { tw } from '~/lib/utils';

export const CONTENT_WRAPPER_CLASSES = tw(
  'mx-auto w-[calc(100%-48px)] max-w-[1280px] px-8 max-lg:w-[calc(100%-40px)] max-sm:w-[calc(100%-24px)] max-sm:px-5'
);

export const FOCUS_ACTIVE_CLASSES = tw(
  'focus-visible:outline-pencil focus-visible:outline-2 focus-visible:outline-offset-3'
);
