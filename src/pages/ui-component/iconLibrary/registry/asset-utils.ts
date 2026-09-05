/** public 下可访问的 /assets/... URL，路径段做 encode 以兼容空格与非 ASCII 文件名 */
export function getIconAssetSrc(relativePath: string): string {
  return `/assets/${relativePath.split('/').map(encodeURIComponent).join('/')}`;
}
