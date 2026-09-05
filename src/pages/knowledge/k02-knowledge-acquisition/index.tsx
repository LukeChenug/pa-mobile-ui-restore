import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoPopup from '@/components/ui/HojoPopup';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

type KnowledgeAcquisitionTabKey = 'collecting' | 'completed';
type NavMoreState = 'collapsed' | 'expanded' | 'processing' | 'processingExpanded' | 'completed';

export function pageConfig() {
  return {
    title: i18n.t('k02PageTitle', { ns: 'message-knowledge' }),
  };
}

export default function KnowledgeAcquisitionK02Page() {
  const { t } = useTranslation('message-knowledge');
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const popupMount = workbenchPopupMount ?? pageRootEl;

  const [overlayOpen, setOverlayOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<KnowledgeAcquisitionTabKey>('collecting');
  const [sheetExpanded, setSheetExpanded] = useState(true);
  const [sheetMinHeight, setSheetMinHeight] = useState<string | undefined>(undefined);

  const sheetRef = useRef<HTMLDivElement | null>(null);

  const [navMoreState, setNavMoreState] = useState<NavMoreState>('collapsed');
  const hasBeenExpandedInProcRef = useRef(false);
  const navMoreShrinkTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (navMoreShrinkTimeoutRef.current) {
        clearTimeout(navMoreShrinkTimeoutRef.current);
      }
    };
  }, []);

  const openOverlay = useCallback(() => {
    setOverlayOpen(true);
  }, []);

  const closeOverlay = useCallback(() => {
    setOverlayOpen(false);
    setSheetMinHeight(undefined);
  }, []);

  const onSwitchTab = useCallback(
    (key: KnowledgeAcquisitionTabKey) => {
      if (key === activeTab) return;

      if (key === 'completed') {
        // Switch 到 completed 前记录当前 sheet 高度，避免内容高度突变（对齐原 HTML 逻辑）
        const h = sheetRef.current?.offsetHeight;
        setSheetMinHeight(h != null ? `${h}px` : undefined);
        setActiveTab('completed');
        return;
      }

      setSheetMinHeight(undefined);
      setActiveTab('collecting');
    },
    [activeTab],
  );

  const onTaskHeaderClick = useCallback(() => {
    setSheetExpanded((prev) => !prev);
  }, []);

  const onNavMoreClick = useCallback(() => {
    if (navMoreShrinkTimeoutRef.current) {
      clearTimeout(navMoreShrinkTimeoutRef.current);
      navMoreShrinkTimeoutRef.current = null;
    }

    setNavMoreState((prev) => {
      if (prev === 'collapsed') {
        hasBeenExpandedInProcRef.current = false;
        return 'expanded';
      }
      if (prev === 'expanded') {
        return 'processing';
      }
      if (prev === 'processing') {
        if (!hasBeenExpandedInProcRef.current) {
          hasBeenExpandedInProcRef.current = true;
          // processing -> processingExpanded，2s 后自动收回圆形（对齐原 HTML 逻辑）
          navMoreShrinkTimeoutRef.current = setTimeout(() => {
            setNavMoreState('processing');
          }, 2000);
          return 'processingExpanded';
        }
        return 'completed';
      }
      if (prev === 'processingExpanded') {
        return 'completed';
      }

      // completed -> collapsed
      hasBeenExpandedInProcRef.current = false;
      return 'collapsed';
    });
  }, []);

  const navMoreClassName = useMemo(() => {
    const isExpanded = navMoreState === 'expanded' || navMoreState === 'processingExpanded';
    const isProcessing = navMoreState === 'processing' || navMoreState === 'processingExpanded';
    const isCompleted = navMoreState === 'completed';

    return classNames(
      s['nav-more'],
      isExpanded && s['is-expanded'],
      isProcessing && s['is-processing'],
      isCompleted && s['is-completed'],
    );
  }, [navMoreState]);

  const steps = useMemo(
    () =>
      [
        { titleKey: 'stepSaveTitle', subKey: 'stepSaveSub' },
        { titleKey: 'stepReadTitle', subKey: 'stepReadSub' },
        { titleKey: 'stepExtractTitle', subKey: 'stepExtractSub' },
        { titleKey: 'stepAggregateTitle', subKey: 'stepAggregateSub', status: 'active' as const },
        { titleKey: 'stepOutputTitle', subKey: 'stepOutputSub', status: 'pending' as const },
      ] as Array<{ titleKey: string; subKey: string; status?: 'active' | 'pending' }>,
    [],
  );

  return (
    <div ref={setPageRootEl} className={s['card-container']}>
      <HojoHeader
        title={t('k02NavTitle')}
        backgroundColor="var(--background)"
        onBack={() => window.history.back?.()}
        rightContent={
          <div className={navMoreClassName} role="button" aria-label={t('k02NavMoreA11y')} onClick={onNavMoreClick}>
            <div className={s['nav-more-icon']} />
            <span className={classNames('cnBodyM', s['nav-more-label'])}>
              {navMoreState === 'completed' ? t('k02NavMoreLabelCompleted') : t('k02NavMoreLabelInitial')}
            </span>
          </div>
        }
      />

      <div className={s['card-container-body']}>
        <button type="button" className={classNames(s['open-modal-btn'], 'cnHeadlineXsStrong')} onClick={openOverlay}>
          {t('k02OpenButton')}
        </button>
      </div>

      <HojoPopup
        visible={overlayOpen}
        onClose={closeOverlay}
        title={t('k02PageTitle')}
        subtitle={t('k02PopupSubtitle')}
        type="close"
        getContainer={popupMount ? () => popupMount : undefined}
        containerStyle={{ height: 'auto' }}
        className={s.knowledgePopupFont}
      >
        <div
          ref={sheetRef}
          className={classNames(s['upload-popup-sheet'], sheetExpanded && s['is-expanded'])}
          style={sheetMinHeight ? { minHeight: sheetMinHeight } : undefined}
        >
          <div className={s['modal-tabs']} role="tablist">
            <div
              className={classNames(s['modal-tab'], 'cnBodyS', activeTab === 'collecting' && s['active'])}
              role="tab"
              aria-selected={activeTab === 'collecting'}
              tabIndex={0}
              onClick={() => onSwitchTab('collecting')}
            >
              {t('k02TabCollecting')}
            </div>
            <div
              className={classNames(s['modal-tab'], 'cnBodyS', activeTab === 'completed' && s['active'])}
              role="tab"
              aria-selected={activeTab === 'completed'}
              tabIndex={0}
              onClick={() => onSwitchTab('completed')}
            >
              {t('k02TabCompleted')}
            </div>
          </div>

          <div
            className={classNames(s['tab-panel'], activeTab === 'collecting' && s['is-active'])}
            role="tabpanel"
            aria-hidden={activeTab !== 'collecting'}
          >
            <div className={s['task-card-list']}>
              {/* 主任务：任务头部 + 进度步骤条 */}
              <div className={s['task-item-card']}>
                <div className={s['task-item-header']} onClick={onTaskHeaderClick} role="button" tabIndex={0}>
                  <div className={s['task-item-icon-wrap']}>
                    <img
                      src="https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/icons/system-file-type-pdf.svg"
                      alt={t('imgAltDoc')}
                    />
                  </div>
                  <div className={s['task-item-text']}>
                    <div className={classNames('cnHeadlineXsStrong', s['task-item-title'])}>
                      {t('bottomSheetTitle')}
                    </div>
                    <div className={classNames('cnBodyS', s['task-item-status'])}>{t('bottomSheetSubtitle')}</div>
                  </div>
                  <div className={s['task-item-actions']}>
                    <div
                      className={s['task-stop-btn']}
                      aria-label={t('k02TaskStopA11y')}
                      role="button"
                      tabIndex={0}
                      onClick={(e) => e.stopPropagation()}
                    />
                    <div className={s['task-chevron']} aria-hidden="true" />
                  </div>
                </div>

                <div className={s['modal-stepper']}>
                  <div className={s['modal-stepper-inner']}>
                    {steps.map(({ titleKey, subKey, status }, idx) => {
                      return (
                        <div
                          key={idx}
                          className={classNames(
                            s['modal-step'],
                            status === 'active' && s['active'],
                            status === 'pending' && s['pending'],
                          )}
                        >
                          <div className={s['modal-step-indicator']}>
                            <div
                              className={classNames(
                                s['modal-step-dot'],
                                status === 'active' && s['active'],
                                status === 'pending' && s['pending'],
                              )}
                            >
                              {status === 'active' ? <span className={s['step-check-icon']} /> : null}
                            </div>
                          </div>
                          <div className={s['modal-step-content']}>
                            <div className={classNames('cnHeadlineXsStrong', s['modal-step-title'])}>{t(titleKey)}</div>
                            <div className={classNames('cnBodyS', s['modal-step-subtitle'])}>{t(subKey)}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 排队中任务 */}
              <div className={s['task-item-card']}>
                <div className={s['task-item-row']}>
                  <div className={s['task-item-icon-wrap']}>
                    <img
                      src="https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/icons/system-file-type-pdf.svg"
                      alt={t('imgAltDoc')}
                    />
                  </div>
                  <div className={s['task-item-text']}>
                    <div className={classNames('cnHeadlineXsStrong', s['task-item-title'])}>
                      {t('k02TaskTitleWaiting1')}
                    </div>
                    <div className={classNames('cnBodyS', s['task-item-status'])}>{t('k02TaskStatusWaiting')}</div>
                  </div>
                  <div
                    className={s['task-delete-btn']}
                    aria-label={t('k02TaskDeleteA11y')}
                    role="button"
                    tabIndex={0}
                  />
                </div>
              </div>

              <div className={s['task-item-card']}>
                <div className={s['task-item-row']}>
                  <div className={s['task-item-icon-wrap']}>
                    <img
                      src="https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/icons/system-file-type-pdf.svg"
                      alt={t('imgAltDoc')}
                    />
                  </div>
                  <div className={s['task-item-text']}>
                    <div className={classNames('cnHeadlineXsStrong', s['task-item-title'])}>
                      {t('k02TaskTitleWaiting2')}
                    </div>
                    <div className={classNames('cnBodyS', s['task-item-status'])}>{t('k02TaskStatusWaiting')}</div>
                  </div>
                  <div
                    className={s['task-delete-btn']}
                    aria-label={t('k02TaskDeleteA11y')}
                    role="button"
                    tabIndex={0}
                  />
                </div>
              </div>

              {/* 失败任务：仅显示头部 */}
              <div className={classNames(s['task-item-card'], s['task-item-card--header-only'])}>
                <div className={s['task-item-header']}>
                  <div className={s['task-item-icon-wrap']}>
                    <img
                      src="https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/icons/system-file-type-pdf.svg"
                      alt={t('imgAltDoc')}
                    />
                  </div>
                  <div className={s['task-item-text']}>
                    <div className={classNames('cnHeadlineXsStrong', s['task-item-title'])}>
                      {t('bottomSheetTitle')}
                    </div>
                    <div className={classNames('cnBodyS', s['task-item-status'], s['task-item-status--error'])}>
                      {t('k02TaskStatusError')}
                    </div>
                  </div>
                  <div className={s['task-item-actions']}>
                    <img
                      className={s['task-item-action-icon']}
                      src="https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/icon-pa-update.svg"
                      alt=""
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className={classNames(s['tab-panel'], activeTab === 'completed' && s['is-active'])}
            role="tabpanel"
            aria-hidden={activeTab !== 'completed'}
          >
            <div className={s['task-card-list']}>
              <div className={classNames(s['task-item-card'], s['task-item-card--header-only'])}>
                <div className={s['task-item-header']}>
                  <div className={s['task-item-icon-wrap']}>
                    <img
                      src="https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/icons/system-file-type-pdf.svg"
                      alt={t('imgAltDoc')}
                    />
                  </div>
                  <div className={s['task-item-text']}>
                    <div className={classNames('cnHeadlineXsStrong', s['task-item-title'])}>
                      {t('bottomSheetTitle')}
                    </div>
                    <div className={classNames('cnBodyS', s['task-item-status'])}>{t('k02TaskStatusCompleted')}</div>
                  </div>
                  <div className={s['task-item-actions']}>
                    <div className={classNames(s['task-chevron'], s['task-chevron--static'])} aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </HojoPopup>
    </div>
  );
}
