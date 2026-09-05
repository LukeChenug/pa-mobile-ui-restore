import React, { useCallback, useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import { useSearchParams } from 'ice';
import { useTranslation } from 'react-i18next';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import HojoButton from '@/components/ui/HojoButton';
import HojoModal from '@/components/ui/HojoModal';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const ICON_BRAND = '/assets/pa/icon/business/business-logo-crspy.svg';
const ICON_CHECK = '/assets/pa/icon/system/system-queue-done.svg';
const ICON_MOBILE_SUB_NOTICE = '/assets/pa/icon/system/system-recommend-tag.svg';
const MODAL_HEADER_BG = '/assets/desktop/subscription/modal-header-bg.png';

const FREE_BENEFIT_KEYS = ['benefitFree1', 'benefitFree2', 'benefitFree3', 'benefitFree4'] as const;
const PRO_BENEFIT_KEYS = ['benefitPro1', 'benefitPro2', 'benefitPro3', 'benefitPro4', 'benefitPro5', 'benefitPro6'] as const;

const BILLING_TABS = [
  { id: 'monthly' as const, labelKey: 'billingMonthly' },
  { id: 'quarterly' as const, labelKey: 'billingQuarterly' },
  { id: 'yearly' as const, labelKey: 'billingYearly' },
];

type TBillingPeriod = (typeof BILLING_TABS)[number]['id'];

const PRO_PRICE_KEY: Record<TBillingPeriod, 'priceProMonthly' | 'priceProQuarterly' | 'priceProYearly'> = {
  monthly: 'priceProMonthly',
  quarterly: 'priceProQuarterly',
  yearly: 'priceProYearly',
};

function BenefitItem({ text }: { text: string }) {
  return (
    <li className={s.benefitItem}>
      <HojoRemoteSvgIcon
        url={ICON_CHECK}
        color="var(--text-bt-default)"
        style={{ fontSize: 16 }}
        className={s.benefitCheck}
        aria-hidden
      />
      <span className={classNames('cnBodyM', s.benefitText)}>{text}</span>
    </li>
  );
}

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'desktop-subscription' }),
  };
}

const LOGO_VISIBLE_MIN_HEIGHT = 641;

type TPageView = 'default' | 'pro';

function resolvePageView(raw: string | null): TPageView {
  return raw === 'pro' ? 'pro' : 'default';
}

export default function DesktopSubscriptionPage() {
  const { t } = useTranslation('desktop-subscription');
  const [searchParams] = useSearchParams();
  const pageView = useMemo(() => resolvePageView(searchParams.get('view')), [searchParams]);
  const isProOnlyView = pageView === 'pro';
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const popupMount = workbenchPopupMount ?? pageRootEl;
  const [shellHeight, setShellHeight] = useState(0);
  const [open, setOpen] = useState(true);
  const [billingPeriod, setBillingPeriod] = useState<TBillingPeriod>('monthly');

  const showHeroLogo = shellHeight >= LOGO_VISIBLE_MIN_HEIGHT;

  useEffect(() => {
    const mountTarget = popupMount ?? pageRootEl;
    if (!mountTarget) return undefined;

    const updateHeight = () => {
      setShellHeight(mountTarget.clientHeight);
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(mountTarget);
    return () => observer.disconnect();
  }, [popupMount, pageRootEl]);

  const closeModal = useCallback(() => setOpen(false), []);
  const reopenModal = useCallback(() => setOpen(true), []);

  const modalMountProps = useMemo(
    () =>
      popupMount
        ? {
            fitContainer: true as const,
            getContainer: () => popupMount,
            rootClassName: s.modalRootInPreview,
          }
        : {},
    [popupMount],
  );

  const modalStyles = useMemo(
    () => ({
      content: {
        backgroundColor: 'var(--container-primary)',
        backgroundImage: `url(${MODAL_HEADER_BG})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'top center',
        backgroundSize: isProOnlyView ? '600px 300px' : '800px 300px',
      },
      body: { marginTop: 0 },
    }),
    [isProOnlyView],
  );

  return (
    <div ref={setPageRootEl} className={s.pageRoot} data-theme="light">
      {!open ? (
        <button type="button" className={classNames('cnBodyM', s.reopenBtn)} onClick={reopenModal}>
          {t('reopenModal')}
        </button>
      ) : null}

      <HojoModal
        open={open}
        size={isProOnlyView ? 'medium' : 'large'}
        title={null}
        footer={null}
        destroyOnClose={false}
        maskClosable
        className={classNames(s.subscriptionModal, isProOnlyView && s.subscriptionModalProOnly)}
        onCancel={closeModal}
        styles={modalStyles}
        {...modalMountProps}
      >
        <div className={s.modalContent}>
          {isProOnlyView ? (
            <div className={s.mobileSubNotice} role="status" aria-live="polite">
              <HojoRemoteSvgIcon
                url={ICON_MOBILE_SUB_NOTICE}
                color="var(--text-error-default)"
                style={{ fontSize: 16 }}
                className={s.mobileSubNoticeIcon}
                aria-hidden
              />
              <p className={classNames('cnBodyS', s.mobileSubNoticeText)}>{t('mobileSubNotice')}</p>
            </div>
          ) : null}

          <header className={classNames(s.hero, !showHeroLogo && s.heroCompact)}>
            {showHeroLogo ? (
              <HojoRemoteSvgIcon
                url={ICON_BRAND}
                className={s.heroLogo}
                style={{ fontSize: 48 }}
                aria-label={t('a11yBrandLogo')}
              />
            ) : null}
            <h2 className={classNames('cnHeadlineSStrong', s.heroTitle)}>{t('modalTitle')}</h2>
          </header>

          <div className={s.billingSwitch} role="tablist" aria-label={t('a11yBillingSwitch')}>
            {BILLING_TABS.map((tab) => {
              const selected = billingPeriod === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={classNames(s.billingTab, 'cnHeadlineMs', selected && s.billingTabActive)}
                  onClick={() => setBillingPeriod(tab.id)}
                >
                  {t(tab.labelKey)}
                </button>
              );
            })}
          </div>

          <section className={classNames(s.planGrid, isProOnlyView && s.planGridProOnly)} aria-label={t('a11yPlanCards')}>
            {!isProOnlyView ? (
              <article className={s.planCard}>
                <h3 className={classNames('cnHeadlineMsStrong', s.planName)}>{t('planFree')}</h3>
                <p className={s.planPrice}>
                  <span className="cnHeadlineSStrong">{t('priceFree')}</span>
                </p>
                <ul className={s.benefitList}>
                  {FREE_BENEFIT_KEYS.map((key) => (
                    <BenefitItem key={key} text={t(key)} />
                  ))}
                </ul>
                <div className={s.planBottom}>
                  <HojoButton block size="large" disabled className={s.planCta}>
                    {t('ctaCurrentPlan')}
                  </HojoButton>
                  <p className={classNames('cnBodyS', s.renewTip, s.renewTipPlaceholder)} aria-hidden>
                    {t('renewTip')}
                  </p>
                </div>
              </article>
            ) : null}

            <article className={classNames(s.planCard, isProOnlyView && s.planCardFull)}>
              <h3 className={classNames('cnHeadlineMsStrong', s.planName)}>{t('planPro')}</h3>
              <div className={s.planPriceRow}>
                <span className="cnHeadlineSStrong">{t(PRO_PRICE_KEY[billingPeriod])}</span>
                {billingPeriod === 'monthly' ? (
                  <span className={classNames(s.freeTrialTag, 'cnBodyS')}>{t('tagFreeTrial')}</span>
                ) : null}
              </div>
              <ul className={s.benefitList}>
                {PRO_BENEFIT_KEYS.map((key) => (
                  <BenefitItem key={key} text={t(key)} />
                ))}
              </ul>
              <div className={s.planBottom}>
                <HojoButton block size="large" variant="default" className={s.planCta}>
                  {t('ctaStartFreeTrial')}
                </HojoButton>
                <p className={classNames('cnBodyS', s.renewTip)}>{t('renewTip')}</p>
              </div>
            </article>
          </section>

          <footer className={s.footerLinks}>
            <a className={classNames('cnBodyS', s.footerLink)} href="#terms">
              {t('footerTerms')}
            </a>
            <span className={classNames('cnBodyS', s.footerDivider)} aria-hidden>
              |
            </span>
            <button type="button" className={classNames('cnBodyS', s.footerLink)}>
              {t('footerPrivacy')}
            </button>
          </footer>
        </div>
      </HojoModal>
    </div>
  );
}
