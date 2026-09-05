export const getRootPathName = (): string => {
  const pathname = location?.pathname;

  // 如果 pathname 不存在或为空，返回 '/'
  if (!pathname || typeof pathname !== 'string') {
    return '';
  }

  // 去除首尾斜杠并分割，取第一个非空段
  const segments = pathname.trim().split('/').filter(Boolean);

  // 如果有第一级路径，返回 /xxx 格式
  if (segments.length > 0) {
    return `${segments[0]}`;
  }

  // 否则返回根路径
  return '';
};
