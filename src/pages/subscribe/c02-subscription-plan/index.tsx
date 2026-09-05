import React, { useCallback, useMemo, useState } from 'react';
import { history, useSearchParams } from 'ice';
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
const ICON_COPY = `${OSS_PA}/icon-pa-copy.svg`;
const ICON_PAY_ALIPAY = `${OSS_PA}/icon-pay-alipay.svg`;
const ICON_PAY_WEPAY = `${OSS_PA}/icon-pay-wepay.svg`;

type TPlanTab = 'free' | 'pro';
type TPageView =
  | 'default'
  | 'promo'
  | 'promo-regular'
  | 'resume-subscription'
  | 'expired'
  | 'pro-expired'
  | 'first-month-active'
  | 'active'
  | 'pro-active';
type TPopupMode = 'none' | 'payment' | 'contact';
type TPayMethod = 'alipay' | 'wechat';
type TPlanCardVariant = 'default' | 'promo' | 'active' | 'active-first-month' | 'promo-regular';

const FREE_BENEFIT_KEYS = ['benefitFree1', 'benefitFree2', 'benefitFree3'] as const;
const PRO_BENEFIT_KEYS = ['benefitPro1', 'benefitPro2', 'benefitPro3', 'benefitPro4', 'benefitPro5', 'benefitPro6'] as const;

function resolvePageView(raw: string | null): TPageView {
  switch (raw) {
    case 'promo':
    case 'promo-regular':
    case 'resume-subscription':
    case 'expired':
    case 'pro-expired':
    case 'first-month-active':
    case 'active':
    case 'pro-active':
      return raw;
    default:
      return 'default';
  }
}

function shouldOpenPayment(ctaKey: string, disabled: boolean): boolean {
  if (disabled) return false;
  if (ctaKey === 'ctaCurrentPlan') return false;
  return true;
}

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'subscribe-c02' }),
  };
}

export default function SubscribeC02SubscriptionPlanPage() {
  const { t } = useTranslation('subscribe-c02');
  const [searchParams] = useSearchParams();
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const popupMount = workbenchPopupMount ?? pageRootEl;

  const pageView = useMemo(() => resolvePageView(searchParams.get('view')), [searchParams]);

  const isPromoView = pageView === 'promo';
  const isPromoRegularView = pageView === 'promo-regular';
  const isResumeSubscriptionView = pageView === 'resume-subscription';
  const isExpiredView = pageView === 'expired' || pageView === 'pro-expired';
  const isFirstMonthActiveView = pageView === 'first-month-active';
  const isProActiveView = pageView === 'active' || pageView === 'pro-active';

  const hasNavHeader =
    isPromoView ||
    isPromoRegularView ||
    isResumeSubscriptionView ||
    isExpiredView ||
    isProActiveView ||
    isFirstMonthActiveView;

  const hideSegment =
    isPromoView ||
    isPromoRegularView ||
    isResumeSubscriptionView ||
    isExpiredView ||
    isProActiveView ||
    isFirstMonthActiveView;

  const planCardVariant: TPlanCardVariant | null = useMemo(() => {
    if (isPromoView) return 'promo';
    if (isProActiveView) return 'active';
    if (isFirstMonthActiveView) return 'active-first-month';
    if (isPromoRegularView || isResumeSubscriptionView) return 'promo-regular';
    return 'default';
  }, [isPromoView, isProActiveView, isFirstMonthActiveView, isPromoRegularView, isResumeSubscriptionView]);

  const heroTitleKey = useMemo(() => {
    if (isResumeSubscriptionView) return 'heroTitleResume';
    if (isPromoView || isPromoRegularView) return 'heroTitlePromo';
    if (isExpiredView) return 'heroTitleExpired';
    if (isProActiveView || isFirstMonthActiveView) return 'heroTitleActive';
    return 'heroTitleDefault';
  }, [
    isResumeSubscriptionView,
    isPromoView,
    isPromoRegularView,
    isExpiredView,
    isProActiveView,
    isFirstMonthActiveView,
  ]);

  const heroSubtitleKey =
    isProActiveView || isFirstMonthActiveView ? 'heroSubtitleActive' : 'heroSubtitleDefault';

  const [activePlan, setActivePlan] = useState<TPlanTab>('pro');
  const [popupMode, setPopupMode] = useState<TPopupMode>('none');
  const [payMethod, setPayMethod] = useState<TPayMethod>('alipay');
  const [contactMessage, setContactMessage] = useState('');

  const benefitKeys = activePlan === 'free' ? FREE_BENEFIT_KEYS : PRO_BENEFIT_KEYS;

  const ctaState = useMemo(() => {
    if (isExpiredView) {
      return { key: 'ctaStartProFree' as const, disabled: false };
    }
    if (isPromoView) {
      return { key: 'ctaStartProFree' as const, disabled: false };
    }
    if (isPromoRegularView) {
      return { key: 'ctaStartProPaid' as const, disabled: false };
    }
    if (isResumeSubscriptionView) {
      return { key: 'ctaResubscribe' as const, disabled: false };
    }
    if (isFirstMonthActiveView || isProActiveView) {
      return { key: 'ctaCurrentPlan' as const, disabled: true };
    }
    if (activePlan === 'free') {
      return { key: 'ctaStartBasic' as const, disabled: false };
    }
    return { key: 'ctaStartProFree' as const, disabled: false };
  }, [
    isExpiredView,
    isPromoView,
    isPromoRegularView,
    isResumeSubscriptionView,
    isFirstMonthActiveView,
    isProActiveView,
    activePlan,
  ]);

  const showPlanCard = !isExpiredView && activePlan === 'pro';
  const showExpiredNotice = isExpiredView;
  const showRenewTipPromo = isPromoView || (pageView === 'default' && activePlan === 'pro');
  const showRenewTipResume = isPromoRegularView || isResumeSubscriptionView;
  const showRenewTipProActive = isProActiveView || isFirstMonthActiveView;

  const contactCanSend = contactMessage.trim().length > 0;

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

  const onBack = useCallback(() => {
    history?.push('/cloud/c01-private-cloud');
  }, []);

  const onManageSubscription = useCallback(() => {
    history?.push('/subscribe/c05-subscription-records?view=pro-active');
  }, []);

  const onPrivacy = useCallback(() => {
    history?.push('/agreement/privacy');
  }, []);

  const selectPlan = useCallback(
    (plan: TPlanTab) => {
      if (hideSegment || isExpiredView) return;
      setActivePlan(plan);
    },
    [hideSegment, isExpiredView],
  );

  const onCtaClick = useCallback(() => {
    if (!shouldOpenPayment(ctaState.key, ctaState.disabled)) return;
    setPopupMode('payment');
  }, [ctaState]);

  const closePopup = useCallback(() => {
    setPopupMode('none');
  }, []);

  const onRestorePurchase = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setPopupMode('contact');
  }, []);

  const onCopyEmail = useCallback(() => {
    const email = t('supportEmail');
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(email);
      return;
    }
    const tempInput = document.createElement('input');
    tempInput.value = email;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
  }, [t]);

  const popupTitle = popupMode === 'payment' ? t('paymentTitle') : popupMode === 'contact' ? t('contactTitle') : '';

  const renderPlanCardCopy = (variant: TPlanCardVariant) => {
    const visible = planCardVariant === variant;
    if (!visible) return null;

    if (variant === 'promo') {
      return (
        <>
          <div className={s.planHead}>
            <h2 className="cnHeadlineMsStrong">{t('planFirstMonth')}</h2>
            <span className={classNames(s.statusTagType, 'cnBodyS')}>{t('planTagNewOffer')}</span>
          </div>
          <p className={classNames(s.planPrice)}>
            <span className="cnHeadlineSStrong">{t('priceZero')}</span>
            <span className={classNames(s.oldPrice, 'cnHeadlineMsStrong')}>{t('price399')}</span>
          </p>
        </>
      );
    }

    if (variant === 'active') {
      return (
        <>
          <div className={s.planHead}>
            <h2 className="cnHeadlineMsStrong">{t('planMonthly')}</h2>
            <span className={classNames(s.statusTagType, 'cnBodyS')}>{t('planTagActive')}</span>
          </div>
          <p className={classNames(s.planPrice)}>
            <span className="cnHeadlineSStrong">{t('price399')}</span>
          </p>
        </>
      );
    }

    if (variant === 'active-first-month') {
      return (
        <>
          <div className={s.planHead}>
            <h2 className="cnHeadlineMsStrong">{t('planMonthly')}</h2>
            <span className={classNames(s.statusTagType, 'cnBodyS')}>{t('planTagActive')}</span>
          </div>
          <p className={classNames(s.planPrice)}>
            <span className="cnHeadlineSStrong">{t('priceZero')}</span>
            <span className={classNames(s.oldPrice, 'cnHeadlineMsStrong')}>{t('price399')}</span>
          </p>
        </>
      );
    }

    if (variant === 'promo-regular') {
      return (
        <>
          <div className={s.planHead}>
            <h2 className="cnHeadlineMsStrong">{t('planMonthly')}</h2>
            <span className={classNames(s.statusTagType, 'cnBodyS')}>{t('planTagRecommend')}</span>
          </div>
          <p className={classNames(s.planPrice)}>
            <span className="cnHeadlineSStrong">{t('price399')}</span>
          </p>
        </>
      );
    }

    return (
      <>
        <div className={s.planHead}>
          <h2 className="cnHeadlineMsStrong">{t('planMonthly')}</h2>
          <span className={classNames(s.statusTagType, 'cnBodyS')}>{t('planTagNewOffer')}</span>
        </div>
        <p className={classNames(s.planPrice)}>
          <span className="cnHeadlineSStrong">{t('priceZero')}</span>
          <span className={classNames(s.oldPrice, 'cnHeadlineMsStrong')}>{t('price399')}</span>
        </p>
      </>
    );
  };

  return (
    <div
      className={classNames(s.pageRoot, !hasNavHeader && s.pageRootNoHeader)}
      data-theme="light"
      ref={setPageRootEl}
    >
      {hasNavHeader ? (
        <HojoHeader
          backgroundColor="transparent"
          onBack={onBack}
          rightContent={
            <button type="button" className={classNames(s.navManageLink, 'cnBodyM')} onClick={onManageSubscription}>
              {t('navManageSubscription')}
            </button>
          }
        />
      ) : null}

      <main className={classNames(s.scrollContent, hasNavHeader && s.scrollContentWithHeader)}>
        <section className={classNames(s.hero, hasNavHeader && s.heroWithHeader)}>
          <img className={s.heroLogo} src={PA_LOGO} alt={t('a11yBrandLogo')} />
          <h1 className={classNames('cnHeadlineSStrong', s.heroTitle)}>{t(heroTitleKey)}</h1>
          <p className={classNames('cnBodyS', s.heroSubtitle)}>{t(heroSubtitleKey)}</p>
        </section>

        {hideSegment ? (
          <div className={s.segmentDividerSlot} aria-hidden>
            <hr className={s.segmentDivider} />
          </div>
        ) : (
          <div className={s.segmentControl} role="tablist" aria-label={t('a11yPlanSwitch')}>
            <button
              type="button"
              role="tab"
              aria-selected={activePlan === 'free'}
              className={classNames(s.segmentTab, 'cnHeadlineMs', activePlan === 'free' && s.segmentTabActive)}
              onClick={() => selectPlan('free')}
            >
              {t('segmentFree')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activePlan === 'pro'}
              className={classNames(s.segmentTab, 'cnHeadlineMs', activePlan === 'pro' && s.segmentTabActive)}
              onClick={() => selectPlan('pro')}
            >
              {t('segmentPro')}
            </button>
          </div>
        )}

        <div className={s.benefitList}>
          {benefitKeys.map((key) => (
            <article key={key} className={s.benefitItem}>
              <span className={s.benefitCheck} aria-hidden />
              <span className={classNames(s.benefitText, 'cnBodyL')}>{t(key)}</span>
            </article>
          ))}
        </div>

        <div className={s.bottomActions}>
          <section
            className={classNames(s.planCard, !showPlanCard && s.planCardHidden)}
            aria-label={t('a11yPlanPrice')}
          >
            {renderPlanCardCopy('default')}
            {renderPlanCardCopy('promo')}
            {renderPlanCardCopy('active')}
            {renderPlanCardCopy('active-first-month')}
            {renderPlanCardCopy('promo-regular')}
          </section>

          {showExpiredNotice ? <p className={classNames(s.expiredNotice, 'cnBodyS')}>{t('expiredNotice')}</p> : null}
          {showRenewTipPromo ? <p className={classNames(s.renewTip, 'cnBodyS')}>{t('renewTipPromo')}</p> : null}
          {showRenewTipResume ? <p className={classNames(s.renewTip, 'cnBodyS')}>{t('renewTipResume')}</p> : null}
          {showRenewTipProActive ? (
            <p className={classNames(s.renewTip, 'cnBodyS')}>{t('renewTipProActive')}</p>
          ) : null}

          <button
            type="button"
            className={classNames(
              s.ctaBtn,
              'cnHeadlineMs',
              ctaState.disabled && s.ctaBtnDisabled,
            )}
            disabled={ctaState.disabled}
            onClick={onCtaClick}
          >
            {t(ctaState.key)}
          </button>

          <div className={s.footerLinks}>
            <a className={classNames(s.footerLink, 'cnBodyS')} href="#terms">
              {t('footerTerms')}
            </a>
            <button type="button" className={classNames(s.footerLink, 'cnBodyS')} onClick={onPrivacy}>
              {t('footerPrivacy')}
            </button>
            <button type="button" className={classNames(s.footerLink, 'cnBodyS')} onClick={onRestorePurchase}>
              {t('footerRestore')}
            </button>
          </div>
        </div>
      </main>

      <HojoPopup
        {...sheetPopupProps}
        visible={popupMode !== 'none'}
        onClose={closePopup}
        title={popupTitle}
        className={s.uploadSheetHojoPopupBody}
        closeButtonClassName={s.closeBtnSurface}
      >
        {popupMode === 'payment' ? (
          <div className={s.sheetPopupBody}>
            <div className={s.paySheetCard} aria-label={t('paymentTitle')}>
              <div className={s.paySummaryRow}>
                <span className={classNames(s.paySummaryLabel, 'cnBodyM')}>{t('paymentProductName')}</span>
                <span className={classNames(s.paySummaryValue, 'cnHeadlineXsStrong')}>{t('paymentProductValue')}</span>
              </div>
              <div className={s.paySummaryRow}>
                <span className={classNames(s.paySummaryLabel, 'cnBodyM')}>{t('paymentAmountLabel')}</span>
                <span className={classNames(s.paySummaryValue, 'cnHeadlineXsStrong')}>{t('paymentAmountValue')}</span>
              </div>
            </div>
            <div className={classNames(s.paySheetCard, s.payMethodCard)}>
              <h3 className={classNames(s.payMethodTitle, 'cnBodyM')}>{t('paymentMethodTitle')}</h3>
              <div className={s.payMethodList} role="radiogroup" aria-label={t('a11yPaymentMethods')}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={payMethod === 'alipay'}
                  className={classNames(s.payMethodRow, payMethod === 'alipay' && s.payMethodRowSelected)}
                  onClick={() => setPayMethod('alipay')}
                >
                  <span className={s.payMethodRowMain}>
                    <span className={s.payMethodIcon} aria-hidden>
                      <img src={ICON_PAY_ALIPAY} alt="" />
                    </span>
                    <span className={classNames(s.payMethodLabel, 'cnBodyM')}>{t('paymentAlipay')}</span>
                  </span>
                  <span className={s.payMethodRadio} aria-hidden />
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={payMethod === 'wechat'}
                  className={classNames(s.payMethodRow, payMethod === 'wechat' && s.payMethodRowSelected)}
                  onClick={() => setPayMethod('wechat')}
                >
                  <span className={s.payMethodRowMain}>
                    <span className={s.payMethodIcon} aria-hidden>
                      <img src={ICON_PAY_WEPAY} alt="" />
                    </span>
                    <span className={classNames(s.payMethodLabel, 'cnBodyM')}>{t('paymentWechat')}</span>
                  </span>
                  <span className={s.payMethodRadio} aria-hidden />
                </button>
              </div>
            </div>
            <button
              type="button"
              className={classNames(s.payConfirmBtn, 'cnHeadlineMs')}
              onClick={closePopup}
            >
              {t('paymentConfirm')}
            </button>
          </div>
        ) : null}

        {popupMode === 'contact' ? (
          <div className={classNames(s.sheetPopupBody, s.contactSheetBody)}>
            <textarea
              className={classNames(s.contactTextarea, 'cnBodyM')}
              value={contactMessage}
              placeholder={t('contactPlaceholder')}
              onChange={(e) => setContactMessage(e.target.value)}
            />
            <p className={classNames(s.contactEmailRow, 'cnBodyS')}>
              <span>
                {t('contactEmailPrefix')}
                {t('supportEmail')}
              </span>
              <button
                type="button"
                className={s.contactEmailCopy}
                aria-label={t('a11yCopyEmail')}
                onClick={onCopyEmail}
              >
                <span className={s.popoverIcon} aria-hidden>
                  <img src={ICON_COPY} alt="" />
                </span>
              </button>
            </p>
            <button
              type="button"
              className={classNames(
                'cnHeadlineMs',
                s.sheetSubmit,
                s.btnFull,
                contactCanSend ? s.btnSmallPrimary : s.btnSmallDisabled,
              )}
              disabled={!contactCanSend}
            >
              {t('contactSend')}
            </button>
          </div>
        ) : null}
      </HojoPopup>
    </div>
  );
}
