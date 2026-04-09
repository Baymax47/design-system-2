import { useState, useMemo, useCallback } from 'react';
import { STYLE_LIST, COMPONENT_LIST } from '@/utils/styleData';

interface SearchResult {
  type: 'style' | 'component';
  label: string;
  path: string;
  styleId?: string;
  componentId?: string;
}

export function useSearch() {
  const [query, setQuery] = useState('');

  const results = useMemo<SearchResult[]>(() => {
    if (!query.trim() || query.length < 2) return [];

    const q = query.toLowerCase();
    const items: SearchResult[] = [];

    for (const style of STYLE_LIST) {
      if (style.name.toLowerCase().includes(q) || style.description.toLowerCase().includes(q)) {
        items.push({
          type: 'style',
          label: style.name,
          path: `/styles/${style.id}`,
          styleId: style.id,
        });
      }

      for (const comp of COMPONENT_LIST) {
        if (comp.name.toLowerCase().includes(q) || comp.category.toLowerCase().includes(q)) {
          const key = `${style.id}-${comp.id}`;
          if (!items.some(i => i.type === 'component' && i.componentId === comp.id && i.styleId === style.id)) {
            items.push({
              type: 'component',
              label: `${comp.name} — ${style.name}`,
              path: `/styles/${style.id}#${comp.id}`,
              styleId: style.id,
              componentId: comp.id,
            });
          }
        }
      }
    }

    return items.slice(0, 20);
  }, [query]);

  const clearSearch = useCallback(() => setQuery(''), []);

  return { query, setQuery, results, clearSearch };
}
