import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import { PaIconChevronRight } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import styles from './index.module.less';

const OSS = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com';

export function pageConfig() {
  return {
    title: i18n.t('k01PageTitle', { ns: 'message-knowledge' }),
  };
}

export default function KnowledgeProcessingStatusK01Page() {
  const { t: translate } = useTranslation('message-knowledge');
  const [sheetExpanded, setSheetExpanded] = useState(true);

  const toggleSheet = useCallback(() => {
    setSheetExpanded((v) => !v);
  }, []);

  return (
    <div className={classNames(styles.pageRoot, styles.overlayVisible)}>
      <div className={styles.overlay}>
        <div className={styles.deviceFrame}>
          <div className={styles.statusCardsColumn}>
            <div className={styles.statusDisplayCard} aria-label={translate('k01SummaryAria')}>
              <div className={styles.statusRow}>
                <div className={styles.iconWrap}>
                  <img
                    className={styles.sheetIcon}
                    src={`${OSS}/hojo-design/hojo-pa/icons/pa-file-folder.svg`}
                    alt=""
                    aria-hidden
                  />
                </div>
                <div className={styles.textCol}>
                  <div className={classNames('cnHeadlineXsStrong', styles.title)}>{translate('k01Card1Title')}</div>
                  <div className={classNames('cnBodyS', styles.subtitle, styles.subtitleError)}>
                    {translate('k01Card1Sub')}
                  </div>
                </div>
                <PaIconChevronRight className={styles.chevronSummary} size={16} />
              </div>
            </div>
            <div className={styles.statusDisplayCard} aria-label={translate('k01SummaryAria')}>
              <div className={styles.statusRow}>
                <div className={styles.iconWrap}>
                  <img
                    className={styles.sheetIcon}
                    src={`${OSS}/hojo-design/hojo-pa/icons/pa-file-folder.svg`}
                    alt=""
                    aria-hidden
                  />
                </div>
                <div className={styles.textCol}>
                  <div className={classNames('cnHeadlineXsStrong', styles.title)}>{translate('k01Card2Title')}</div>
                  <div className={classNames('cnBodyS', styles.subtitle, styles.subtitleBt)}>
                    {translate('k01Card2Sub')}
                  </div>
                </div>
                <PaIconChevronRight className={styles.chevronSummary} size={16} />
              </div>
            </div>
            <div className={styles.statusDisplayCard} aria-label={translate('k01SummaryAria')}>
              <div className={styles.statusRow}>
                <div className={styles.iconWrap}>
                  <img
                    className={styles.sheetIcon}
                    src={`${OSS}/hojo-design/hojo-pa/icons/pa-file-folder.svg`}
                    alt=""
                    aria-hidden
                  />
                </div>
                <div className={styles.textCol}>
                  <div className={classNames('cnHeadlineXsStrong', styles.title)}>{translate('k01Card3Title')}</div>
                  <div className={classNames('cnBodyS', styles.subtitle)}>{translate('k01Card3Sub')}</div>
                </div>
                <PaIconChevronRight
                  className={classNames(styles.chevronSummary, styles.chevronSummaryUp)}
                  size={16}
                />
              </div>
            </div>
          </div>
          <div className={styles.deviceFrameSpacer} aria-hidden />
          <div
            className={classNames(styles.bottomSheet, sheetExpanded && styles.bottomSheetExpanded)}
            id="k01-bottom-sheet"
          >
            <button
              type="button"
              className={classNames(styles.bottomSheetRow, styles.sheetHeader)}
              onClick={toggleSheet}
              aria-expanded={sheetExpanded}
              aria-controls="k01-sheet-detail"
            >
              <div className={styles.iconWrap}>
                <img
                  className={styles.sheetIcon}
                  src={`${OSS}/hojo-design/icons/system-file-type-pdf.svg`}
                  alt={translate('imgAltPdf')}
                />
              </div>
              <div className={styles.textCol}>
                <div className={classNames('cnHeadlineXsStrong', styles.title)}>{translate('bottomSheetTitle')}</div>
                <div className={classNames('cnBodyS', styles.subtitle, styles.subtitleError)}>
                  {translate('k08RowFailedMeta')}
                </div>
              </div>
              <PaIconChevronRight className={styles.chevronSheet} size={16} />
            </button>
            <div className={styles.sheetDetail} id="k01-sheet-detail" role="region" aria-label={translate('bottomSheetProgressA11y')}>
              <div className={styles.stepper}>
                <div className={styles.step}>
                  <div className={styles.stepIndicator}>
                    <div className={styles.stepDot} />
                  </div>
                  <div className={styles.stepContent}>
                    <div className={classNames('cnHeadlineXsStrong', styles.stepTitle)}>{translate('stepSaveTitle')}</div>
                    <div className={classNames('cnBodyS', styles.stepSubtitle)}>{translate('stepSaveSub')}</div>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepIndicator}>
                    <div className={styles.stepDot} />
                  </div>
                  <div className={styles.stepContent}>
                    <div className={classNames('cnHeadlineXsStrong', styles.stepTitle)}>{translate('stepReadTitle')}</div>
                    <div className={classNames('cnBodyS', styles.stepSubtitle)}>{translate('stepReadSub')}</div>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepIndicator}>
                    <div className={styles.stepDot} />
                  </div>
                  <div className={styles.stepContent}>
                    <div className={classNames('cnHeadlineXsStrong', styles.stepTitle)}>{translate('stepExtractTitle')}</div>
                    <div className={classNames('cnBodyS', styles.stepSubtitle)}>{translate('stepExtractSub')}</div>
                  </div>
                </div>
                <div className={classNames(styles.step, styles.stepActive)}>
                  <div className={styles.stepIndicator}>
                    <div className={classNames(styles.stepDot, styles.stepDotActive)}>
                      <span className={styles.stepWarningIcon} aria-hidden />
                    </div>
                  </div>
                  <div className={styles.stepContent}>
                    <div className={classNames('cnHeadlineXsStrong', styles.stepTitle)}>{translate('stepAggregateTitle')}</div>
                    <div className={classNames('cnBodyS', styles.stepSubtitle)}>{translate('stepAggregateSub')}</div>
                  </div>
                </div>
                <div className={classNames(styles.step, styles.stepPending)}>
                  <div className={styles.stepIndicator}>
                    <div className={classNames(styles.stepDot, styles.stepDotPending)} />
                  </div>
                  <div className={styles.stepContent}>
                    <div className={classNames('cnHeadlineXsStrong', styles.stepTitle)}>{translate('stepOutputTitle')}</div>
                    <div className={classNames('cnBodyS', styles.stepSubtitle)}>{translate('stepOutputSub')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
