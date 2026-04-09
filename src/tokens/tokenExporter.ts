import tokens from './tokens.json';

type TokenGroup = Record<string, { value: string; type: string }>;

function flattenTokens(obj: Record<string, any>, prefix = ''): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, val] of Object.entries(obj)) {
    const path = prefix ? `${prefix}-${key}` : key;
    if (val && typeof val === 'object' && 'value' in val) {
      result[path] = val.value;
    } else if (val && typeof val === 'object') {
      Object.assign(result, flattenTokens(val, path));
    }
  }
  return result;
}

export function exportAsCSS(): string {
  const flat = flattenTokens(tokens);
  const lines = Object.entries(flat).map(([key, val]) => `  --ds-${key}: ${val};`);
  return `:root {\n${lines.join('\n')}\n}`;
}

export function exportAsSCSS(): string {
  const flat = flattenTokens(tokens);
  return Object.entries(flat).map(([key, val]) => `$ds-${key}: ${val};`).join('\n');
}

export function exportAsJSON(): string {
  return JSON.stringify(tokens, null, 2);
}
