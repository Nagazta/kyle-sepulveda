import { projects } from './projects.js';

export const CACHE_TTL = 60 * 60 * 1000;
const API = 'https://api.github.com';
export const cacheKey = username => 'github_public_timeline_v2_' + username.toLowerCase();

export function safeUrl(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
  } catch { return null; }
}

export function readCache(storage, username, now = Date.now()) {
  try {
    const data = JSON.parse(storage.getItem(cacheKey(username)));
    if (!data || !Array.isArray(data.projects) || !Number.isFinite(data.timestamp)) return null;
    const items = data.projects.filter(item => item.isPrivate === false && item.githubUrl && safeUrl(item.githubUrl))
      .map(item => ({ ...item, homepage: safeUrl(item.homepage), createdAt: new Date(item.createdAt), updatedAt: new Date(item.updatedAt) }))
      .filter(item => Number.isFinite(+item.createdAt) && Number.isFinite(+item.updatedAt));
    return { projects: items, fresh: now >= data.timestamp && now - data.timestamp < CACHE_TTL };
  } catch { return null; }
}

export function writeCache(storage, username, items, now = Date.now()) {
  try {
    storage.setItem(cacheKey(username), JSON.stringify({ timestamp: now, projects: items.filter(item => item.isPrivate === false) }));
  } catch { /* Storage is optional: browsing must work without it. */ }
}

export function publicRepository(repo, commits = [], now = Date.now()) {
  if (repo.private !== false || repo.fork) return null;
  const githubUrl = safeUrl(repo.html_url);
  if (!githubUrl) return null;
  const project = projects.find(item => item.github.toLowerCase().replace(/\/$/, '') === githubUrl.toLowerCase().replace(/\/$/, ''));
  const createdAt = new Date(repo.created_at);
  const updatedAt = new Date(repo.pushed_at || repo.updated_at);
  if (!Number.isFinite(+createdAt) || !Number.isFinite(+updatedAt)) return null;
  const commitsByMonth = {};
  for (const commit of commits) {
    const date = new Date(commit.commit?.author?.date);
    if (!Number.isFinite(+date)) continue;
    const month = date.toISOString().slice(0, 7);
    commitsByMonth[month] = (commitsByMonth[month] || 0) + 1;
  }
  const homepage = safeUrl(project?.demo || repo.homepage);
  const status = homepage || repo.has_pages ? 'live' :
    repo.archived || now - updatedAt > 180 * 86400000 ? 'dormant' : 'ongoing';
  return {
    id: repo.id, name: repo.name, description: repo.description || 'No description available',
    role: project?.role || 'Public repository', createdAt, updatedAt, status, githubUrl, homepage,
    languages: repo.language ? [repo.language] : [], commitsByMonth, totalCommits: commits.length,
    stars: repo.stargazers_count, isPrivate: false,
  };
}

// The public list provides primary language and dates without per-repository requests.
// Retrieve commit samples only for the twelve most recently pushed projects.
export async function fetchPublicTimeline(username, { fetcher = fetch, signal, now = Date.now() } = {}) {
  const list = [];
  for (let page = 1; page <= 3; page++) {
    const response = await fetcher(API + '/users/' + encodeURIComponent(username) + '/repos?type=owner&sort=pushed&per_page=100&page=' + page, { signal });
    if (!response.ok) throw new Error(response.status === 403 || response.status === 429 ? 'GitHub rate limit reached. Please try again later.' : 'Public GitHub projects are temporarily unavailable.');
    const batch = await response.json();
    if (!Array.isArray(batch)) throw new Error('Unexpected GitHub response.');
    list.push(...batch.filter(repo => repo.private === false && !repo.fork));
    if (batch.length < 100) break;
  }
  const detailed = list.slice(0, 12);
  const samples = new Map();
  for (let offset = 0; offset < detailed.length; offset += 3) {
    await Promise.all(detailed.slice(offset, offset + 3).map(async repo => {
      try {
        const response = await fetcher(API + '/repos/' + encodeURIComponent(repo.owner.login) + '/' + encodeURIComponent(repo.name) + '/commits?per_page=100', { signal });
        if (response.ok) {
          const commits = await response.json();
          if (Array.isArray(commits)) samples.set(repo.id, commits);
        }
      } catch (error) { if (signal?.aborted) throw error; }
    }));
  }
  return list.map(repo => publicRepository(repo, samples.get(repo.id), now)).filter(Boolean).sort((a,b) => b.createdAt - a.createdAt);
}
