import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import HojoCardMorePopover, {
  HOJO_CARD_MORE_DELETE_ICON_SRC,
  HOJO_CARD_MORE_K04_ARCHIVE_ICON_SRC,
  HOJO_CARD_MORE_K04_CHANGE_ICON_SRC,
  HojoCardMorePopoverDeleteOnly,
  HojoCardMorePopoverItem,
} from '@/components/ui/HojoCardMorePopover';
import { PaIconEdit } from '@/components/ui/pa-icons';
import { UiComponentDocPage, sectionTitleClass } from '../../ui-component/_shared';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('hojoCardMorePopoverPageTitle', { ns: 'message-knowledge' }),
  };
}

type DemoOpenKey = 'deleteOnly' | 'twoItems' | 'k04DetailFour' | null;

export default function HojoCardMorePopoverDemoPage() {
  const { t } = useTranslation('message-knowledge');
  const [openKey, setOpenKey] = useState<DemoOpenKey>(null);

  useEffect(() => {
    const onDoc = () => setOpenKey(null);
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);

  return (
    <UiComponentDocPage title={t('hojoCardMorePopoverPageTitle')} description={t('hojoCardMorePopoverUsageIntro')}>
      <section className={s.usage} aria-labelledby="hojo-popover-usage-title">
        <h2 id="hojo-popover-usage-title" className={sectionTitleClass(s.usageTitle)}>
          {t('hojoCardMorePopoverUsageTitle')}
        </h2>
        <ol className={classNames('cnBodyS', s.usageList)}>
          <li>{t('hojoCardMorePopoverUsageSuggest1')}</li>
          <li>{t('hojoCardMorePopoverUsageSuggest2')}</li>
          <li>{t('hojoCardMorePopoverUsageSuggest3')}</li>
        </ol>
      </section>

        <section className={s.section} aria-labelledby="hojo-popover-section-1">
          <h2 id="hojo-popover-section-1" className={sectionTitleClass(s.sectionTitle)}>
            {t('hojoCardMorePopoverDemoSectionDeleteOnly')}
          </h2>
          <article className={s.previewCard}>
            <div className={s.demoRow}>
            <div className={s.demoRowMain}>
              <div className={classNames('cnHeadlineXsStrong', s.demoRowTitle)}>{t('k08RowProc1Title')}</div>
              <div className={classNames('cnBodyS', s.demoRowMeta)}>
                <span>{t('c01Meta269kb')}</span>
                <span>{t('c01MetaLabelMeetingNotes')}</span>
                <span>{t('c01MetaTime215')}</span>
              </div>
            </div>
            <HojoCardMorePopoverDeleteOnly
              open={openKey === 'deleteOnly'}
              onOpenChange={(next) => setOpenKey(next ? 'deleteOnly' : null)}
              triggerAriaLabel={t('c01MoreA11y')}
              deleteLabel={t('k04DetailDelete')}
              onDelete={() => setOpenKey(null)}
            />
            </div>
          </article>
        </section>

        <section className={s.section} aria-labelledby="hojo-popover-section-2">
          <h2 id="hojo-popover-section-2" className={sectionTitleClass(s.sectionTitle)}>
            {t('hojoCardMorePopoverDemoSectionTwoItems')}
          </h2>
          <article className={s.previewCard}>
            <div className={s.demoRow}>
            <div className={s.demoRowMain}>
              <div className={classNames('cnHeadlineXsStrong', s.demoRowTitle)}>{t('k08RowDone2Title')}</div>
              <div className={classNames('cnBodyS', s.demoRowMeta)}>
                <span>{t('c01Meta725kb')}</span>
                <span>{t('c01MetaLabelTranslateSummary')}</span>
                <span>{t('c01MetaTime215')}</span>
              </div>
            </div>
            <HojoCardMorePopover
              open={openKey === 'twoItems'}
              onOpenChange={(next) => setOpenKey(next ? 'twoItems' : null)}
              triggerAriaLabel={t('c01MoreA11y')}
            >
              <HojoCardMorePopoverItem
                icon={
                  <img
                    src="https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/icon-pa-speak-16.svg"
                    alt=""
                    width={24}
                    height={24}
                  />
                }
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenKey(null);
                }}
              >
                {t('k06CardAiArchive')}
              </HojoCardMorePopoverItem>
              <HojoCardMorePopoverItem
                danger
                icon={<img src={HOJO_CARD_MORE_DELETE_ICON_SRC} alt="" width={24} height={24} />}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenKey(null);
                }}
              >
                {t('k04DetailDelete')}
              </HojoCardMorePopoverItem>
            </HojoCardMorePopover>
            </div>
          </article>
        </section>

        <section className={s.section} aria-labelledby="hojo-popover-section-3">
          <h2 id="hojo-popover-section-3" className={sectionTitleClass(s.sectionTitle)}>
            {t('hojoCardMorePopoverDemoSectionK04DetailFour')}
          </h2>
          <article className={s.previewCard}>
            <div className={s.demoRow}>
            <div className={s.demoRowMain}>
              <div className={classNames('cnHeadlineXsStrong', s.demoRowTitle)}>{t('k04DetailTitleDefault')}</div>
              <div className={classNames('cnBodyS', s.demoRowMeta)}>
                <span>{t('k04DetailFragmentsCount')}</span>
                <span>{t('k04DetailVeinsCount')}</span>
              </div>
            </div>
            <HojoCardMorePopover
              open={openKey === 'k04DetailFour'}
              onOpenChange={(next) => setOpenKey(next ? 'k04DetailFour' : null)}
              triggerAriaLabel={t('c01MoreA11y')}
            >
              <HojoCardMorePopoverItem
                icon={<PaIconEdit size={16} />}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenKey(null);
                }}
              >
                {t('k04DetailEditBasic')}
              </HojoCardMorePopoverItem>
              <HojoCardMorePopoverItem
                icon={<img src={HOJO_CARD_MORE_K04_CHANGE_ICON_SRC} alt="" width={24} height={24} />}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenKey(null);
                }}
              >
                {t('k04DetailChangeIcon')}
              </HojoCardMorePopoverItem>
              <HojoCardMorePopoverItem
                icon={<img src={HOJO_CARD_MORE_K04_ARCHIVE_ICON_SRC} alt="" width={24} height={24} />}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenKey(null);
                }}
              >
                {t('k04DetailArchive')}
              </HojoCardMorePopoverItem>
              <HojoCardMorePopoverItem
                danger
                icon={<img src={HOJO_CARD_MORE_DELETE_ICON_SRC} alt="" width={24} height={24} />}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenKey(null);
                }}
              >
                {t('k04DetailDelete')}
              </HojoCardMorePopoverItem>
            </HojoCardMorePopover>
            </div>
          </article>
        </section>
    </UiComponentDocPage>
  );
}
