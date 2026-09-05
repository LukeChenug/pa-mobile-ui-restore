import i18n from '@/i18n/i18next-config';
import { DocumentEditOverviewPage } from '../document-edit-overview/index';

export function pageConfig() {
  return {
    title: i18n.t('pageTitleUpdating', { ns: 'document-edit-overview' }),
  };
}

export default function DocumentEditOverviewUpdatingPage() {
  return <DocumentEditOverviewPage isUpdating />;
}
