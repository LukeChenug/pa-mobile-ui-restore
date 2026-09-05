import React, { useCallback, useMemo, useState } from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoPopup from '@/components/ui/HojoPopup';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import { workbenchSheetPopupContainerStyle } from '@/pages/meeting/voiceprint-popup-container-style';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const OSS_PA = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons';

const PA_LOGO = `${OSS_PA}/pa-logo.png`;
const PLAN_BG_PRO = `${OSS_PA}/pa-plan-bg.svg`;
const PLAN_BG_PRO_DISABLED = `${OSS_PA}/pa-plan-bg-disable.svg`;
const PLAN_BG_FREE = `${OSS_PA}/pa-plan-bg-free.svg`;
const ICON_PAY_WEPAY = `${OSS_PA}/icon-pay-wepay.svg`;
const ICON_PAY_ALIPAY = `${OSS_PA}/icon-pay-alipay.svg`;

type TPlanView = 'pro-active' | 'pro-expired' | 'free';
type TBillStatus = 'paid' | 'pending' | 'refunded' | 'failed' | 'default';

interface IBillItem {
  id: string;
  nameKey: string;
  amountKey: string;
  timeKey: string;
  statusKey: string;
  statusVariant?: TBillStatus;
  showInvoice?: boolean;
}

const BILL_ITEMS: IBillItem[] = [
  {
    id: '1',
    nameKey: 'billNameProMonthly',
    amountKey: 'billAmount3990',
    timeKey: 'billTime20260421',
    statusKey: 'billStatusPaid',
    statusVariant: 'paid',
    showInvoice: true,
  },
  {
    id: '2',
    nameKey: 'billNameProMonthly',
    amountKey: 'billAmount3990',
    timeKey: 'billTime20260505',
    statusKey: 'billStatusPending',
    statusVariant: 'pending',
  },
  {
    id: '3',
    nameKey: 'billNameProMonthly',
    amountKey: 'billAmount3990',
    timeKey: 'billTime20260410',
    statusKey: 'billStatusRefunded',
    statusVariant: 'refunded',
  },
  {
    id: '4',
    nameKey: 'billNameProMonthly',
    amountKey: 'billAmount3990',
    timeKey: 'billTime20260501',
    statusKey: 'billStatusFailed',
    statusVariant: 'failed',
  },
  {
    id: '5',
    nameKey: 'billNamePromo30',
    amountKey: 'billAmount0',
    timeKey: 'billTime20260421',
    statusKey: 'billStatusPaid',
    statusVariant: 'paid',
  },
];

const STATUS_CLASS: Record<TBillStatus, string> = {
  paid: s.billStatusPaid,
  pending: s.billStatusPending,
  refunded: s.billStatusRefunded,
  failed: s.billStatusFailed,
  default: '',
};

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'subscribe-c05' }),
  };
}

function resolvePlanView(raw: string | null): TPlanView {
  if (raw === 'pro-expired' || raw === 'free') return raw;
  return 'pro-active';
}

export default function SubscribeC05SubscriptionRecordsPage() {
  const { t } = useTranslation('subscribe-c05');
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const popupMount = workbenchPopupMount ?? pageRootEl;

  const [renewCancelOpen, setRenewCancelOpen] = useState(false);

  const sheetPopupProps = useMemo(
    () => ({
      fullWidth: true as const,
      sheetNaturalHeight: true as const,
      showHeader: true as const,
      type: 'close' as const,
      getContainer: popupMount ? () => popupMount : undefined,
      containerStyle: workbenchSheetPopupContainerStyle(),
      maskStyle: { background: 'rgba(43, 45, 40, 0.4)' } as const,
    }),
    [popupMount],
  );

  const planView = useMemo(() => {
    if (typeof window === 'undefined') return 'pro-active' as TPlanView;
    const params = new URLSearchParams(window.location.search);
    return resolvePlanView(params.get('view'));
  }, []);

  const planState = useMemo(() => {
    switch (planView) {
      case 'pro-expired':
        return {
          tagText: t('planTagPro'),
          tagBg: PLAN_BG_PRO_DISABLED,
          subtitleKey: 'planSubtitleExpired' as const,
          actionKey: 'planActionResubscribe' as const,
          actionSecondary: false,
        };
      case 'free':
        return {
          tagText: t('planTagFree'),
          tagBg: PLAN_BG_FREE,
          subtitleKey: 'planSubtitleUpgrade' as const,
          actionKey: 'planActionUpgrade' as const,
          actionSecondary: false,
        };
      default:
        return {
          tagText: t('planTagPro'),
          tagBg: PLAN_BG_PRO,
          subtitleKey: 'planSubtitleAutoRenew' as const,
          actionKey: 'planActionManage' as const,
          actionSecondary: true,
        };
    }
  }, [planView, t]);

  const onBack = useCallback(() => {
    history?.push('/subscribe/c02-subscription-plan?view=pro-active');
  }, []);

  const onPlanAction = useCallback(() => {
    if (planView === 'pro-active') {
      setRenewCancelOpen(true);
    }
  }, [planView]);

  const closeRenewCancelPopup = useCallback(() => {
    setRenewCancelOpen(false);
  }, []);

  const onInvoice = useCallback(() => {
    history?.push('/subscribe/c06-invoice');
  }, []);

  return (
    <div className={s.pageRoot} data-theme="light" ref={setPageRootEl}>
      <HojoHeader title={t('pageTitle')} backgroundColor="transparent" onBack={onBack} />

      <main className={s.scrollContent}>
        <section className={s.proCard} aria-label={t('a11yCurrentPlan')}>
          <div className={s.proMainRow}>
            <div className={s.proBrand}>
              <img className={s.proLogo} src={PA_LOGO} alt="" />
              <div className={s.proTitle}>
                <span className="cnHeadlineMsStrong">{t('brandName')}</span>
                <span
                  className={classNames(s.proTag, 'cnHeadlineXsStrong')}
                  style={{ backgroundImage: `url("${planState.tagBg}")` }}
                >
                  {planState.tagText}
                </span>
              </div>
            </div>
            <button
              type="button"
              className={classNames(s.proAction, 'cnBodyS', planState.actionSecondary && s.proActionSecondary)}
              onClick={onPlanAction}
            >
              {t(planState.actionKey)}
            </button>
          </div>
          <p className={classNames('cnBodyM', s.proExpire)}>{t(planState.subtitleKey)}</p>
        </section>

        <section aria-label={t('sectionBills')}>
          <h2 className={classNames('cnHeadlineMsStrong', s.sectionTitle)}>{t('sectionBills')}</h2>
          <div className={s.billList}>
            {BILL_ITEMS.map((item) => (
              <article key={item.id} className={s.billCard}>
                <div className={s.billRow}>
                  <span className={classNames('cnBodyM', s.billName)}>{t(item.nameKey)}</span>
                  <span className={classNames('cnBodyM', s.billAmount)}>{t(item.amountKey)}</span>
                </div>
                <div className={s.billRow}>
                  <span className={classNames('cnBodyM', s.billTime)}>{t(item.timeKey)}</span>
                  <span
                    className={classNames(
                      'cnBodyM',
                      s.billStatus,
                      item.statusVariant ? STATUS_CLASS[item.statusVariant] : undefined,
                    )}
                  >
                    {t(item.statusKey)}
                  </span>
                </div>
                {item.showInvoice ? (
                  <div className={s.billActions}>
                    <button type="button" className={classNames(s.billActionBtn, 'cnBodyS')} onClick={onInvoice}>
                      {t('billActionInvoice')}
                    </button>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      </main>

      <div className={s.contactWrap}>
        <button type="button" className={classNames(s.contactLink, 'cnBodyS')}>
          {t('contactUs')}
        </button>
      </div>

      <HojoPopup
        {...sheetPopupProps}
        visible={renewCancelOpen}
        onClose={closeRenewCancelPopup}
        title={t('renewCancelTitle')}
        className={s.uploadSheetHojoPopupBody}
        closeButtonClassName={s.closeBtnSurface}
      >
        <div className={s.sheetPopupBody}>
          <div className={s.renewCancelBody}>
            <div>
              <h3 className={classNames(s.renewCancelBlockTitle, 'cnHeadlineMsStrong')}>
                <span className={s.renewCancelBlockTitleIcon} aria-hidden>
                  <img src={ICON_PAY_WEPAY} alt="" />
                </span>
                {t('renewCancelWechatTitle')}
              </h3>
              <p className="cnBodyM">{t('renewCancelWechatBody')}</p>
            </div>
            <hr className={s.renewCancelDivider} aria-hidden />
            <div>
              <h3 className={classNames(s.renewCancelBlockTitle, 'cnHeadlineMsStrong')}>
                <span className={s.renewCancelBlockTitleIcon} aria-hidden>
                  <img src={ICON_PAY_ALIPAY} alt="" />
                </span>
                {t('renewCancelAlipayTitle')}
              </h3>
              <p className="cnBodyM">{t('renewCancelAlipayBody')}</p>
            </div>
          </div>
          <button
            type="button"
            className={classNames('cnHeadlineMs', s.sheetSubmit, s.btnFull, s.btnSmallPrimary)}
            onClick={closeRenewCancelPopup}
          >
            {t('renewCancelConfirm')}
          </button>
        </div>
      </HojoPopup>
    </div>
  );
}
