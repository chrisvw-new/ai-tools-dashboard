import { useMemo } from 'react';

export function useFilteredTools(tools, filters) {
  return useMemo(() => {
    let result = [...tools];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.bestFor.some(b => b.toLowerCase().includes(q)) ||
        t.features.some(f => f.toLowerCase().includes(q))
      );
    }

    if (filters.categories.length > 0) {
      result = result.filter(t => filters.categories.includes(t.category));
    }

    if (filters.pricing.length > 0) {
      result = result.filter(t => filters.pricing.includes(t.pricing));
    }

    if (filters.features.length > 0) {
      result = result.filter(t =>
        filters.features.every(f => t.features.includes(f))
      );
    }

    const dir = filters.sortDir === 'asc' ? 1 : -1;
    result.sort((a, b) => {
      if (filters.sortBy === 'name') {
        return dir * a.name.localeCompare(b.name);
      }
      if (filters.sortBy === 'price') {
        const priceOrder = { free: 0, freemium: 1, paid: 2, enterprise: 3 };
        return dir * ((priceOrder[a.pricing] ?? 2) - (priceOrder[b.pricing] ?? 2));
      }
      return dir * ((b.ratings[filters.sortBy] ?? 0) - (a.ratings[filters.sortBy] ?? 0));
    });

    return result;
  }, [tools, filters]);
}
