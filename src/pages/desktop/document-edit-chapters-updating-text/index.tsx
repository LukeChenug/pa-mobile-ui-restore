import i18n from '@/i18n/i18next-config';
import { DocumentEditChaptersPage } from '../document-edit-chapters/index';

export function pageConfig() {
  return {
    title: i18n.t('pageTitleUpdatingText', { ns: 'document-edit-chapters' }),
  };
}

export default function DocumentEditChaptersUpdatingTextPage() {
  return <DocumentEditChaptersPage isUpdating />;
}
