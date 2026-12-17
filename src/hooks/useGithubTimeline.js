import { useEffect, useState } from 'react';
import { fetchPublicTimeline, readCache, writeCache } from '../data/githubTimeline.js';

const useGithubTimeline = (username = 'Nagazta') => {
  const [state, setState] = useState({ timelineData: [], loading: true, error: null });
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let storage;
    try {
      storage = window.localStorage;
      // Discard legacy caches which could contain private repository metadata.
      storage.removeItem('github_timeline_' + username);
      storage.removeItem('github_timeline_' + username + '_timestamp');
    } catch { /* The browser may forbid storage access. */ }
    const cached = readCache(storage, username);
    if (cached?.fresh) {
      Promise.resolve().then(() => { if (!signal.aborted) setState({ timelineData: cached.projects, loading: false, error: null }); });
    } else {
      fetchPublicTimeline(username, { signal }).then(projects => {
        if (signal.aborted) return;
        writeCache(storage, username, projects);
        setState({ timelineData: projects, loading: false, error: null });
      }).catch(error => {
        if (signal.aborted) return;
        setState({ timelineData: cached?.projects ?? [], loading: false, error: cached ? null : error.message });
      });
    }
    return () => controller.abort();
  }, [username]);
  return state;
};
export default useGithubTimeline;
