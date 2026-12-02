import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

import {
  DirectoryEntry,
  DownloadsResponse,
  EnrichedEntry,
  GitHubContent,
  GitHubRepository,
  PackageMetadata,
} from '~/lib/types';

const root = resolve(import.meta.dir, '..');
const inputPath = resolve(root, 'nitroui-libraries.json5');
const outputPath = resolve(root, 'public', 'data.json');

async function readEntries(): Promise<DirectoryEntry[]> {
  const parsed: unknown = Bun.JSON5.parse(await Bun.file(inputPath).text());

  if (!Array.isArray(parsed)) {
    throw new Error(`${inputPath} must contain an array`);
  }

  return parsed.map((entry, index) => {
    if (typeof entry !== 'object' || entry === null || !('githubUrl' in entry) || typeof entry.githubUrl !== 'string') {
      throw new Error(`Entry ${index + 1} must have a string githubUrl`);
    }

    return { ...entry, githubUrl: entry.githubUrl };
  });
}

function getRepositoryCoordinates(githubUrl: string) {
  const url = new URL(githubUrl.startsWith('http') ? githubUrl : `https://${githubUrl}`);
  const segments = url.pathname.split('/').filter(Boolean);
  const [owner, rawRepo] = segments;

  if (!['github.com', 'www.github.com'].includes(url.hostname) || !owner || !rawRepo) {
    throw new Error(`Invalid GitHub repository URL: ${githubUrl}`);
  }

  const treeIndex = segments.indexOf('tree');
  const ref = treeIndex >= 0 ? decodeURIComponent(segments[treeIndex + 1] ?? '') : '';

  return {
    owner,
    repo: rawRepo.replace(/\.git$/, ''),
    ref,
    packagePath: treeIndex >= 0 ? segments.slice(treeIndex + 2).join('/') : '',
  };
}

function getGitHubHeaders(): Headers {
  const headers = new Headers({
    Accept: 'application/vnd.github+json',
    'User-Agent': 'nitro-directory-data-updater',
  });
  const token = process.env.GITHUB_TOKEN;

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  return headers;
}

async function fetchJson<T>(url: string, headers?: HeadersInit): Promise<T> {
  const response = await fetch(url, { headers });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Request failed (${response.status} ${response.statusText}) for ${url}: ${body}`);
  }

  return (await response.json()) as T;
}

async function fetchRepository(owner: string, repo: string): Promise<GitHubRepository> {
  return fetchJson<GitHubRepository>(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
    getGitHubHeaders()
  );
}

async function fetchPackageMetadata(
  owner: string,
  repo: string,
  ref: string,
  packagePath: string
): Promise<PackageMetadata> {
  const contentPath = [...packagePath.split('/').filter(Boolean), 'package.json'].map(encodeURIComponent).join('/');
  const url = new URL(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${contentPath}`
  );
  url.searchParams.set('ref', ref);

  const content = await fetchJson<GitHubContent>(url.toString(), getGitHubHeaders());

  if (content.encoding !== 'base64' || typeof content.content !== 'string') {
    throw new Error(`GitHub did not return package.json content for ${owner}/${repo}`);
  }

  return JSON.parse(Buffer.from(content.content, 'base64').toString('utf8'));
}

async function fetchDownloads(packageName: string, period: string): Promise<number | null> {
  const encodedName = packageName
    .split('/')
    .map(segment => encodeURIComponent(segment))
    .join('/');
  const url = `https://api.npmjs.org/downloads/range/${period}/${encodedName}`;
  const response = await fetch(url);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Request failed (${response.status} ${response.statusText}) for ${url}: ${body}`);
  }

  const data = (await response.json()) as DownloadsResponse;

  if (data.error) {
    throw new Error(`npm downloads API could not find ${packageName}: ${data.error}`);
  }

  if (typeof data.downloads === 'number') {
    return data.downloads;
  }

  if (Array.isArray(data.downloads)) {
    return data.downloads.reduce((sum, day) => sum + day.downloads, 0);
  }

  throw new Error(`npm downloads API returned no count for ${packageName}`);
}

async function enrichEntry(entry: DirectoryEntry): Promise<EnrichedEntry> {
  const { owner, repo, ref, packagePath } = getRepositoryCoordinates(entry.githubUrl);

  try {
    const repository = await fetchRepository(owner, repo);
    const packageMetadata = await fetchPackageMetadata(owner, repo, ref || repository.default_branch, packagePath);
    const npmPkg = typeof entry.npmPkg === 'string' ? entry.npmPkg : packageMetadata.name;

    let npmDownloads: { lastWeek: number; lastMonth: number } | null | undefined;

    if (npmPkg) {
      const [lastWeek, lastMonth] = await Promise.all([
        fetchDownloads(npmPkg, 'last-week'),
        fetchDownloads(npmPkg, 'last-month'),
      ]);
      npmDownloads = lastWeek === null || lastMonth === null ? null : { lastWeek, lastMonth };
    } else {
      npmDownloads = null;
    }

    return {
      ...entry,
      npmPkg,
      version: packageMetadata.version,
      description: packageMetadata.description ?? repository.description,
      license: packageMetadata.license,
      homepage: packageMetadata.homepage,
      repository: packageMetadata.repository ?? repository.html_url,
      stars: repository.stargazers_count,
      forks: repository.forks_count,
      openIssues: repository.open_issues_count,
      watchers: repository.subscribers_count,
      createdAt: repository.created_at,
      updatedAt: repository.updated_at,
      pushedAt: repository.pushed_at,
      archived: repository.archived,
      npmDownloads,
    };
  } catch (error) {
    throw new Error(`Failed to update ${entry.githubUrl}: ${error instanceof Error ? error.message : String(error)}`, {
      cause: error,
    });
  }
}

async function main() {
  const entries = await readEntries();
  const enrichedEntries = await Promise.all(entries.map(enrichEntry));

  await mkdir(dirname(outputPath), { recursive: true });
  await Bun.write(outputPath, `${JSON.stringify(enrichedEntries, null, 2)}\n`);
  console.log(`Updated ${outputPath} with ${enrichedEntries.length} entries.`);
}

await main();
