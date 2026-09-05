import React, { useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { history } from 'ice';
import classNames from 'classnames';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoPopup from '@/components/ui/HojoPopup';
import { PaIconChevronRight } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const OSS = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com';

export function pageConfig() {
  return {
    title: i18n.t('k01KnowledgeHomePageTitle', { ns: 'message-knowledge' }),
  };
}

type CardStatus = 'inProgress' | 'stopped';

interface IFeedCard {
  id: string;
  kbType: 'task' | 'topic';
  status: CardStatus;
  titleKey: 'card1Title' | 'card2Title' | 'card3Title' | 'card4Title';
  fragments: number;
  veins: number;
  archiveRate: string;
  updatedKey: 'updated1' | 'updated2' | 'updated3' | 'updated4';
}

const MOCK_CARDS: IFeedCard[] = [
  {
    id: '1',
    kbType: 'task',
    status: 'inProgress',
    titleKey: 'card1Title',
    fragments: 45,
    veins: 5,
    archiveRate: '5%',
    updatedKey: 'updated1',
  },
  {
    id: '2',
    kbType: 'topic',
    status: 'stopped',
    titleKey: 'card2Title',
    fragments: 12,
    veins: 2,
    archiveRate: '100%',
    updatedKey: 'updated2',
  },
  {
    id: '3',
    kbType: 'task',
    status: 'inProgress',
    titleKey: 'card3Title',
    fragments: 28,
    veins: 3,
    archiveRate: '65%',
    updatedKey: 'updated3',
  },
  {
    id: '4',
    kbType: 'topic',
    status: 'stopped',
    titleKey: 'card4Title',
    fragments: 8,
    veins: 1,
    archiveRate: '0%',
    updatedKey: 'updated4',
  },
];

export default function KnowledgeHomeK01Page() {
  const { t } = useTranslation('message-knowledge');
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [cardContainerEl, setCardContainerEl] = useState<HTMLDivElement | null>(null);
  /** 工作台预览：挂到 devicePopupMount；否则挂 cardContainer，避免弹层随内容错位 */
  const overlayMount = workbenchPopupMount ?? cardContainerEl;

  const [activePopup, setActivePopup] = useState<'upload' | 'webLink' | 'bottomSheet' | null>(null);
  const [sheetExpanded, setSheetExpanded] = useState(false);
  const [webLink, setWebLink] = useState('');

  const webLinkTrimmed = webLink.trim();
  const canSubmitWebLink = webLinkTrimmed.length > 0;

  const closePopup = useCallback(() => {
    setActivePopup(null);
    setSheetExpanded(false);
  }, []);

  const onNavUploadAreaClick = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest(`.${s.navUploadBadge}`)) return;
    e.stopPropagation();
    setActivePopup('upload');
  }, []);

  const onOpenWebLinkFromUpload = useCallback(() => {
    setActivePopup('webLink');
    setWebLink('');
  }, []);

  const onWebLinkSubmit = useCallback(() => {
    if (!canSubmitWebLink) return;
    closePopup();
  }, [canSubmitWebLink, closePopup]);

  const onFilterToggle = useCallback(() => {
    history?.push('/knowledge/k07-more-knowledge');
  }, []);
  const popupGetContainer = overlayMount ? () => overlayMount : undefined;

  return (
    <>
      <div ref={setCardContainerEl} className={s.cardContainer}>
        <HojoHeader
          title={t('navTitle')}
          titleClassName="cnHeadlineCustom"
          backgroundColor="transparent"
          showBack={false}
          rightContent={
            <div className={s.navUpload} role="presentation" onClick={onNavUploadAreaClick}>
              <span className={s.navUploadIcon} aria-hidden />
              <button
                type="button"
                className={s.navUploadBadge}
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePopup('bottomSheet');
                }}
              >
                <span className="cnBodyXs">{t('uploadBadge')}</span>
              </button>
            </div>
          }
        />

        <div className={s.headerSection}>
          <div className={s.topActions}>
            <div className={s.actionCard}>
              <div className={s.actionIconBox}>
                <img src={`${OSS}/hojo-design/hojo-pa/icons/icon-pa-file.svg`} alt="" aria-hidden />
              </div>
              <div>
                <div className={classNames('cnHeadlineMsStrong', s.actionCardTitle)}>{t('actionUploadTitle')}</div>
                <div className={classNames('cnBodyS', s.textSecondary)}>{t('actionUploadDesc')}</div>
              </div>
            </div>
            <div className={s.actionCard}>
              <div className={s.actionIconBox}>
                <img src={`${OSS}/hojo-design/hojo-pa/icons/icon-pa-knowledge.svg`} alt="" aria-hidden />
              </div>
              <div>
                <div className={classNames('cnHeadlineMsStrong', s.actionCardTitle)}>{t('actionFragmentTitle')}</div>
                <div className={classNames('cnBodyS', s.textSecondary)}>{t('actionFragmentDesc')}</div>
              </div>
            </div>
          </div>
        </div>

        <div className={s.scrollContent}>
          <div className={s.sectionHeader}>
            <div className={s.userInfo}>
              <div className="cnHeadlineMsStrong">{t('sectionRecent')}</div>
            </div>
            <button type="button" className={s.filterToggle} onClick={onFilterToggle}>
              <span className={classNames('cnBodyS', s.textSecondary)}>{t('filterViewKb')}</span>
              <svg
                className={s.filterToggleChevron}
                viewBox="0 0 16 16"
                width={12}
                height={12}
                aria-hidden
                focusable={false}
              >
                <path
                  d="M5.68359 2.66699L11.0741 8.0575L5.68359 13.448"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.33333}
                  strokeLinecap="round"
                  strokeLinejoin="miter"
                />
              </svg>
            </button>
          </div>

          <div className={s.feedList}>
            {MOCK_CARDS.map((card) => (
              <article key={card.id} className={s.contentCard}>
                <div className={s.cardTags}>
                  <span className={classNames(s.cardTag, s.tagType, 'cnBodyS')}>
                    {card.kbType === 'task' ? t('tagTask') : t('tagTheme')}
                  </span>
                  {card.status === 'inProgress' ? (
                    <span className={classNames(s.cardTag, s.tagProcessing, 'cnBodyS')}>{t('tagInProgress')}</span>
                  ) : (
                    <span className={classNames(s.cardTag, s.tagStopped, 'cnBodyS')}>{t('tagStopped')}</span>
                  )}
                </div>
                <div className={s.cardText}>
                  <div className="cnHeadlineMsStrong">{t(card.titleKey)}</div>
                </div>
                <div className={s.cardStats}>
                  <div className={s.statItem}>
                    <span className={classNames(s.statLabel, 'cnBodyS')}>{t('statFragments')}</span>
                    <span className={classNames(s.statValue, 'cnHeadlineSStrong')}>{card.fragments}</span>
                  </div>
                  <div className={s.statItem}>
                    <span className={classNames(s.statLabel, 'cnBodyS')}>{t('statVeins')}</span>
                    <span className={classNames(s.statValue, 'cnHeadlineSStrong')}>{card.veins}</span>
                  </div>
                  <div className={s.statItem}>
                    <span className={classNames(s.statLabel, 'cnBodyS')}>{t('statArchiveRate')}</span>
                    <span className={classNames(s.statValue, 'cnHeadlineSStrong')}>{card.archiveRate}</span>
                  </div>
                </div>
                <div className={s.cardFooter}>
                  <div className={classNames('cnBodyS', s.textSecondary)}>{t(card.updatedKey)}</div>
                </div>
              </article>
            ))}
          </div>

          <button type="button" className={s.viewMoreAction}>
            <span className={classNames('cnBodyS', s.textSecondary)}>{t('viewMore')}</span>
          </button>
          <div className={s.spacerL} aria-hidden />
        </div>
      </div>
      {overlayMount != null &&
        activePopup === 'bottomSheet' &&
        createPortal(
          <div
            className={classNames(s.bottomSheetOverlay, s.knowledgeHomePopupFont, s.overlayVisible)}
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) closePopup();
            }}
          >
            <div className={classNames(s.bottomSheet, sheetExpanded && s.bottomSheetExpanded)}>
              <button
                type="button"
                className={classNames(s.bottomSheetRow, s.bottomSheetHeader)}
                onClick={() => setSheetExpanded((expanded) => !expanded)}
                aria-expanded={sheetExpanded}
              >
                <div className={s.bottomSheetIconWrap}>
                  <img className={s.bottomSheetIcon} src={`${OSS}/hojo-design/icons/system-file-type-pdf.svg`} alt="" />
                </div>
                <div className={s.bottomSheetText}>
                  <div className={classNames('cnHeadlineXsStrong', s.bottomSheetTitle)}>{t('bottomSheetTitle')}</div>
                  <div className={classNames('cnBodyS', s.bottomSheetSubtitle, s.bottomSheetSubtitleError)}>
                    {t('k08RowFailedMeta')}
                  </div>
                </div>
                <PaIconChevronRight className={s.bottomSheetChevron} size={16} />
              </button>
              <div className={s.bottomSheetDetail}>
                <div className={s.bottomSheetStepper}>
                  <div className={s.bottomSheetStep}>
                    <div className={s.bottomSheetStepIndicator}>
                      <div className={s.bottomSheetStepDot} />
                    </div>
                    <div className={s.bottomSheetStepContent}>
                      <div className={classNames('cnHeadlineXsStrong', s.bottomSheetStepTitle)}>{t('stepSaveTitle')}</div>
                      <div className={classNames('cnBodyS', s.bottomSheetStepSubtitle)}>{t('stepSaveSub')}</div>
                    </div>
                  </div>
                  <div className={s.bottomSheetStep}>
                    <div className={s.bottomSheetStepIndicator}>
                      <div className={s.bottomSheetStepDot} />
                    </div>
                    <div className={s.bottomSheetStepContent}>
                      <div className={classNames('cnHeadlineXsStrong', s.bottomSheetStepTitle)}>{t('stepReadTitle')}</div>
                      <div className={classNames('cnBodyS', s.bottomSheetStepSubtitle)}>{t('stepReadSub')}</div>
                    </div>
                  </div>
                  <div className={s.bottomSheetStep}>
                    <div className={s.bottomSheetStepIndicator}>
                      <div className={s.bottomSheetStepDot} />
                    </div>
                    <div className={s.bottomSheetStepContent}>
                      <div className={classNames('cnHeadlineXsStrong', s.bottomSheetStepTitle)}>
                        {t('stepExtractTitle')}
                      </div>
                      <div className={classNames('cnBodyS', s.bottomSheetStepSubtitle)}>{t('stepExtractSub')}</div>
                    </div>
                  </div>
                  <div className={classNames(s.bottomSheetStep, s.bottomSheetStepActive)}>
                    <div className={s.bottomSheetStepIndicator}>
                      <div className={classNames(s.bottomSheetStepDot, s.bottomSheetStepDotActive)}>
                        <span className={s.stepWarningIcon} aria-hidden />
                      </div>
                    </div>
                    <div className={s.bottomSheetStepContent}>
                      <div className={classNames('cnHeadlineXsStrong', s.bottomSheetStepTitle)}>
                        {t('stepAggregateTitle')}
                      </div>
                      <div className={classNames('cnBodyS', s.bottomSheetStepSubtitle)}>{t('stepAggregateSub')}</div>
                    </div>
                  </div>
                  <div className={classNames(s.bottomSheetStep, s.bottomSheetStepPending)}>
                    <div className={s.bottomSheetStepIndicator}>
                      <div className={classNames(s.bottomSheetStepDot, s.bottomSheetStepDotPendingGray)} />
                    </div>
                    <div className={s.bottomSheetStepContent}>
                      <div className={classNames('cnHeadlineXsStrong', s.bottomSheetStepTitle)}>
                        {t('stepOutputTitle')}
                      </div>
                      <div className={classNames('cnBodyS', s.bottomSheetStepSubtitle)}>{t('stepOutputSub')}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={s.bottomSheetProgress}
                role="progressbar"
                aria-valuenow={62}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="处理进度"
                style={{ '--bottom-sheet-progress-pct': '62.5%' } as React.CSSProperties}
              >
                <div className={s.bottomSheetProgressFill} />
              </div>
            </div>
          </div>,
          overlayMount,
        )}

      <HojoPopup
        visible={activePopup === 'upload' || activePopup === 'webLink'}
        onClose={closePopup}
        showHeader
        title={
          activePopup === 'upload' ? t('uploadSheetTitle') : activePopup === 'webLink' ? t('webLinkPopupTitle') : ''
        }
        type="close"
        fullWidth
        className={classNames(
          s.knowledgeHomePopupFont,
          (activePopup === 'upload' || activePopup === 'webLink') && s.uploadSheetHojoPopupBody,
        )}
        getContainer={popupGetContainer}
        containerStyle={{ height: 'auto', maxHeight: '90%' }}
      >
        {activePopup === 'upload' ? (
          <div className={s.uploadPopupSheet}>
            <div className={s.uploadPopupGrid}>
              <div className={s.uploadPopupCard}>
                <div className={s.uploadPopupCardIcon}>
                  <img src={`${OSS}/hojo-design/hojo-pa/icons/pa-file-type.svg`} alt="" aria-hidden />
                </div>
                <div className={s.uploadPopupCardText}>
                  <div className={classNames('cnHeadlineXsStrong', s.uploadPopupCardTitle)}>{t('docUploadTitle')}</div>
                  <div className={classNames('cnBodyS', s.uploadPopupCardDesc)}>{t('docUploadDesc')}</div>
                </div>
              </div>
              <div className={s.uploadPopupCard}>
                <div className={s.uploadPopupCardIcon}>
                  <img src={`${OSS}/hojo-design/hojo-pa/icons/pa-file-type-image.svg`} alt="" aria-hidden />
                </div>
                <div className={s.uploadPopupCardText}>
                  <div className={classNames('cnHeadlineXsStrong', s.uploadPopupCardTitle)}>
                    {t('imageUploadTitle')}
                  </div>
                  <div className={classNames('cnBodyS', s.uploadPopupCardDesc)}>{t('imageUploadDesc')}</div>
                </div>
              </div>
              <button type="button" className={s.uploadPopupCard} onClick={onOpenWebLinkFromUpload}>
                <div className={s.uploadPopupCardIcon}>
                  <img src={`${OSS}/hojo-design/hojo-pa/icons/pa-link-type.svg`} alt="" aria-hidden />
                </div>
                <div className={s.uploadPopupCardText}>
                  <div className={classNames('cnHeadlineXsStrong', s.uploadPopupCardTitle)}>
                    {t('webLinkUploadTitle')}
                  </div>
                  <div className={classNames('cnBodyS', s.uploadPopupCardDesc)}>{t('webLinkUploadDesc')}</div>
                </div>
              </button>
            </div>
          </div>
        ) : null}

        {activePopup === 'webLink' ? (
          <div className={s.webLinkPopupSheet}>
            <div className={s.webLinkInputWrap}>
              <input
                type="url"
                className={classNames('cnBodyM', s.webLinkInput)}
                value={webLink}
                onChange={(e) => setWebLink(e.target.value)}
                placeholder={t('webLinkPlaceholder')}
              />
            </div>
            <button
              type="button"
              className={classNames(
                'cnHeadlineXsStrong',
                s.webLinkSubmit,
                s.btnFull,
                canSubmitWebLink ? s.btnSmallPrimary : s.btnSmallDisabled,
              )}
              disabled={!canSubmitWebLink}
              onClick={onWebLinkSubmit}
            >
              {t('webLinkSubmit')}
            </button>
          </div>
        ) : null}
      </HojoPopup>
    </>
  );
}
