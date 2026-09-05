import React, { useEffect } from 'react';
import { history } from 'ice';

/** 兼容书签/文档里误用的 kebab-case 路径，统一到 Ice 文件路由生成的 camelCase。 */
const MobileSectionDividerRedirect: React.FC = () => {
  useEffect(() => {
    history?.replace('/ui-component/mobileSectionDivider');
  }, []);
  return null;
};

export default MobileSectionDividerRedirect;
