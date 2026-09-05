import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import MarkdownViewer from '@/components/feature/MarkdownViewer';
import content from './content';
import HojoHeader from '@/components/ui/HojoHeader';
import i18n from '@/i18n/i18next-config';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'privacy' }),
  };
}

const PrivacyPolicy = () => {
  const { t } = useTranslation('privacy');

  return (
    <Fragment>
      <HojoHeader title={t('pageTitle')} />
      <MarkdownViewer content={content} />
    </Fragment>
  );
};

export default PrivacyPolicy;
