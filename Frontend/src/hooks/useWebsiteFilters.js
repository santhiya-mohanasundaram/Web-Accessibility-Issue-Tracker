import { useState, useMemo } from 'react';

export function useWebsiteFilters(websites = []) {
  const [search, setSearch] = useState('');
  const [projectFilter, setProjectFilter] = useState('');
  const [envFilter, setEnvFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const results = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = websites.filter((w) => {
      const matchesSearch =
        !q || w.name.toLowerCase().includes(q) || w.url.toLowerCase().includes(q);
      const matchesProject = !projectFilter || w.projectId === projectFilter;
      const matchesEnv = !envFilter || w.environment === envFilter;
      return matchesSearch && matchesProject && matchesEnv;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'oldest') return (a.createdAt || '').localeCompare(b.createdAt || '');
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'lastAudited') return (b.lastAudited || '').localeCompare(a.lastAudited || '');
      return (b.createdAt || '').localeCompare(a.createdAt || '');
    });
  }, [websites, search, projectFilter, envFilter, sortBy]);

  return {
    search,
    setSearch,
    projectFilter,
    setProjectFilter,
    envFilter,
    setEnvFilter,
    sortBy,
    setSortBy,
    results,
  };
}
