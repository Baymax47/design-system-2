import { useMemo } from 'react';
import tokens from './tokens.json';
import type { DesignStyle } from '@/types';

type TokenGroup = Record<string, { value: string; type: string }>;

export function useTokens(styleId?: DesignStyle) {
  const globalTokens = useMemo(() => tokens.global, []);

  const styleTokens = useMemo(() => {
    if (!styleId) return null;
    return (tokens.styles as Record<string, TokenGroup>)[styleId] ?? null;
  }, [styleId]);

  const allTokens = useMemo(() => tokens, []);

  return { globalTokens, styleTokens, allTokens };
}

export function getStyleTokens(styleId: DesignStyle): TokenGroup | null {
  return (tokens.styles as Record<string, TokenGroup>)[styleId] ?? null;
}

export function getAllTokens() {
  return tokens;
}
