import { useEffect } from 'react';
import { history } from 'ice';

const DOCUMENT_EDIT_DEFAULT_PATH = '/desktop/document-edit-chapters';

export function pageConfig() {
  return {
    title: '文档编辑',
  };
}

/** `/desktop/document-edit` 默认进入「章节」页 */
export default function DocumentEditIndexRedirect() {
  useEffect(() => {
    history?.replace(DOCUMENT_EDIT_DEFAULT_PATH);
  }, []);

  return null;
}
