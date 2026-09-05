/** 图标库搜索：多词 AND，匹配 id / label / 文件名等字段 */
export function matchesIconLibrarySearch(query: string, fields: readonly string[]) {
  const tokens = query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (tokens.length === 0) return true;
  const blob = fields.join(' ').toLowerCase();
  return tokens.every((token) => blob.includes(token));
}
