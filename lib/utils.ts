import { twMerge } from 'tailwind-merge';

export function tw(...classes: (string | false | null | undefined)[]) {
  return twMerge(classes.filter(Boolean).join(' '));
}

export function isRepositoryOrReadmeUrl(href: string, repositoryUrls: (string | undefined)[]) {
  try {
    const url = new URL(href);
    if (url.hash.toLowerCase().includes('readme') || /(?:^|\/)readme(?:\.[^/]+)?$/i.test(url.pathname)) {
      return true;
    }

    const path = url.pathname
      .replace(/\/+$/, '')
      .replace(/\.git$/i, '')
      .toLowerCase();
    return repositoryUrls.some(repositoryUrl => {
      if (!repositoryUrl) {
        return false;
      }

      try {
        const repository = new URL(repositoryUrl.replace(/^git\+/, ''));
        const repositoryPath = repository.pathname
          .replace(/\/+$/, '')
          .replace(/\.git$/i, '')
          .toLowerCase();
        return url.hostname.toLowerCase() === repository.hostname.toLowerCase() && path === repositoryPath;
      } catch {
        return false;
      }
    });
  } catch {
    return false;
  }
}
