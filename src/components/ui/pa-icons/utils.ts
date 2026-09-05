/** 将 assets 首级目录名转为 i18n 键段（连字符 → 下划线，避免 i18next 路径歧义） */
export function iconCategoryToI18nSegment(segment: string): string {
  return segment.replace(/-/g, '_');
}

/** public 下可访问的 /assets/... URL，路径段做 encode 以兼容空格与非 ASCII 文件名 */
export function getPaIconAssetSrc(relativePath: string): string {
  return `/assets/${relativePath.split('/').map(encodeURIComponent).join('/')}`;
}

/** 按首级目录归类；无斜线为 `_root` */
export function groupPaIconPathsByCategory(paths: readonly string[]): Map<string, string[]> {
  const map = new Map<string, string[]>();
  for (const p of paths) {
    const i = p.indexOf('/');
    const category = i === -1 ? '_root' : p.slice(0, i);
    const list = map.get(category);
    if (list) {
      list.push(p);
    } else {
      map.set(category, [p]);
    }
  }
  for (const list of map.values()) {
    list.sort((a, b) => a.localeCompare(b, 'en'));
  }
  return new Map([...map.entries()].sort((a, b) => a[0].localeCompare(b[0], 'en')));
}
