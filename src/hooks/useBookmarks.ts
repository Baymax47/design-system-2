import { useState, useCallback } from 'react';
import type { BookmarkItem, DesignStyle, ComponentName } from '@/types';

const STORAGE_KEY = 'ds-bookmarks';

function loadBookmarks(): BookmarkItem[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(loadBookmarks);

  const save = useCallback((items: BookmarkItem[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    setBookmarks(items);
  }, []);

  const toggleBookmark = useCallback((styleId: DesignStyle, componentId: ComponentName) => {
    const existing = loadBookmarks();
    const idx = existing.findIndex(b => b.styleId === styleId && b.componentId === componentId);
    if (idx >= 0) {
      existing.splice(idx, 1);
    } else {
      existing.push({ styleId, componentId, timestamp: Date.now() });
    }
    save(existing);
  }, [save]);

  const isBookmarked = useCallback((styleId: DesignStyle, componentId: ComponentName) => {
    return bookmarks.some(b => b.styleId === styleId && b.componentId === componentId);
  }, [bookmarks]);

  return { bookmarks, toggleBookmark, isBookmarked };
}
