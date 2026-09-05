import React, { useCallback, useMemo, useState } from 'react';
import classNames from 'classnames';
import { history, useSearchParams } from 'ice';
import { useTranslation } from 'react-i18next';
import MeetingNav from '@/components/feature/MeetingNav';
import { PaIconMore } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import ContactInitialAvatar from '../contacts-list/ContactInitialAvatar';
import { CONTACT_AVATAR_URLS, type TContactListId } from '../contacts-list/contact-ids';
import {
  ACCESS_LOG_IDS,
  AUTH_GRANT_IDS,
  CONTACT_DETAIL_TAB_IDS,
  parseContactDetailId,
  type TAccessLogId,
  type TAuthGrantId,
  type TContactDetailTabId,
} from './contact-detail-ids';
import s from './index.module.less';

/** Figma 3657:32625 — 关注点横幅（金色渐变） */
const INSIGHT_ICON_GOLD = '/assets/network/contact-detail-insight-icon-gold.png';
/** Figma 3657:32634 — 洞察/最近记录两行（银色渐变） */
const INSIGHT_ICON_SILVER = '/assets/network/contact-detail-insight-icon-silver.png';
const TIMELINE_NODE_ICON = '/assets/network/contact-detail-timeline-node.svg';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'network-contact-detail' }),
  };
}

type TContactCopy = {
  name: string;
  roleLabel: string;
  subtitle: string;
  tags: string[];
  recentRecord: string;
};

type TDetailExtras = {
  focusSummary?: string;
  insightPrimary?: string;
  insightRecent?: string;
};

const ContactDetailPage: React.FC = () => {
  const { t } = useTranslation(['network-contact-detail', 'network-contacts']);
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<TContactDetailTabId>('authorization');

  const contactId = useMemo(
    () => parseContactDetailId(searchParams.get('id')),
    [searchParams],
  );

  const contact = useMemo(() => {
    const copy = t(`contacts.${contactId}`, {
      ns: 'network-contacts',
      returnObjects: true,
    }) as TContactCopy;
    return { id: contactId, ...copy };
  }, [contactId, t]);

  const detailExtras = useMemo(() => {
    const extras = t(`details.${contactId}`, {
      ns: 'network-contact-detail',
      returnObjects: true,
      defaultValue: {},
    }) as TDetailExtras;
    if (extras.focusSummary) return extras;
    return {
      insightPrimary: contact.recentRecord,
      insightRecent: contact.recentRecord,
    } satisfies TDetailExtras;
  }, [contact.recentRecord, contactId, t]);

  const handleClose = useCallback(() => goBackOrHome(), []);

  return (
    <div className={s.pageRoot} data-theme="light">
      <header className={s.pageStickyHeader}>
        <MeetingNav
          onBack={handleClose}
          backLabel={t('a11y.back')}
          title={<span className="cnHeadlineMsStrong">{t('pageTitle')}</span>}
          tone="light"
          topOffset={14}
          bottomOffset={12}
          buttonSize={24}
          iconSize={24}
          horizontalPadding={20}
          rightContent={
            <button type="button" className={s.navIconButton} aria-label={t('a11y.more')}>
              <PaIconMore size={24} style={{ color: 'var(--icon-primary)' }} aria-hidden />
            </button>
          }
        />
      </header>

      <div className={s.scrollContent}>
        <div className={s.contentStack}>
          <div className={s.contentInset}>
            <ProfileSummaryCard contactId={contactId} contact={contact} detailExtras={detailExtras} />
          </div>

          <div className={s.tabSection}>
            <div role="tablist" aria-label={t('a11y.detailTabs')} className={s.tabBar}>
              {CONTACT_DETAIL_TAB_IDS.map((tabId) => {
                const active = tabId === activeTab;
                return (
                  <button
                    key={tabId}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={classNames(
                      active ? 'cnHeadlineMsStrong' : 'cnHeadlineMs',
                      s.detailTab,
                      active && s.detailTabActive,
                    )}
                    onClick={() => setActiveTab(tabId)}
                  >
                    {t(`tabs.${tabId}`)}
                  </button>
                );
              })}
            </div>

            <div className={s.contentInset}>
              {activeTab === 'overview' ? (
                <p className={classNames('cnBodyM', s.overviewPlaceholder)}>{t('overviewPlaceholder')}</p>
              ) : (
                <AuthorizationPanel />
              )}
            </div>
          </div>
        </div>
      </div>

      <footer className={s.footer}>
        <div className={s.footerInset}>
          <button type="button" className={classNames('cnBodyMTight', s.footerBtnOutline)}>
            {t('actions.createSchedule')}
          </button>
          <button type="button" className={classNames('cnBodyMTight', s.footerBtnPrimary)}>
            {t('actions.generateFollowUp')}
          </button>
        </div>
      </footer>
    </div>
  );
};

interface IProfileSummaryCardProps {
  contactId: TContactListId;
  contact: TContactCopy;
  detailExtras: TDetailExtras;
}

const ProfileSummaryCard: React.FC<IProfileSummaryCardProps> = ({ contactId, contact, detailExtras }) => {
  const { t } = useTranslation(['network-contact-detail', 'network-contacts']);

  return (
    <article className={s.profileCard} aria-labelledby={`contact-detail-name-${contactId}`}>
      <div className={s.profileTop}>
        <div className={s.profileHeadRow}>
          <ContactInitialAvatar
            name={contact.name}
            seed={contactId}
            avatarUrl={CONTACT_AVATAR_URLS[contactId]}
          />
          <div className={s.profileBody}>
            <div className={s.profileIntro}>
              <div className={s.nameRow}>
                <span id={`contact-detail-name-${contactId}`} className={classNames('cnHeadlineMsStrong', s.name)}>
                  {contact.name}
                </span>
                <span className={classNames('cnBodyS', s.roleLabel)}>{contact.roleLabel}</span>
              </div>
              <p className={classNames('cnBodyS', s.subtitle)}>{contact.subtitle}</p>
            </div>
            {contact.tags.length > 0 ? (
              <ul className={s.tagList}>
                {contact.tags.map((tag) => (
                  <li key={`${contactId}-${tag}`} className={classNames('cnBodyS', s.tag)}>
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
        <hr className={s.cardDivider} />
      </div>

      {detailExtras.focusSummary ? (
        <div className={s.focusBanner}>
          <img src={INSIGHT_ICON_GOLD} alt="" width={16} height={16} className={s.focusIcon} decoding="async" />
          <span className="cnBodyS">
            {t('focusPrefix')}
            {detailExtras.focusSummary}
          </span>
        </div>
      ) : null}

      {detailExtras.insightPrimary ? (
        <div className={s.insightRow}>
          <img src={INSIGHT_ICON_SILVER} alt="" width={16} height={16} className={s.insightIcon} decoding="async" />
          <p className={classNames('cnBodyS', s.insightText)}>{detailExtras.insightPrimary}</p>
        </div>
      ) : null}

      <div className={s.insightRow}>
        <img src={INSIGHT_ICON_SILVER} alt="" width={16} height={16} className={s.insightIcon} decoding="async" />
        <p className={classNames('cnBodyS', s.insightText, s.insightTextMuted)}>
          <span>{t('recentRecordPrefix')}</span>
          {detailExtras.insightRecent ?? contact.recentRecord}
        </p>
      </div>
    </article>
  );
};

const AuthorizationPanel: React.FC = () => {
  const { t } = useTranslation('network-contact-detail');

  return (
    <div className={s.tabPanel}>
      <section className={s.section} aria-labelledby="contact-auth-section">
        <h2 id="contact-auth-section" className={classNames('cnHeadlineXsStrong', s.sectionTitle)}>
          {t('sections.activeAuth')}
        </h2>
        <ul className={s.authList}>
          {AUTH_GRANT_IDS.map((grantId) => (
            <AuthGrantCard key={grantId} grantId={grantId} />
          ))}
        </ul>
      </section>

      <section className={s.section} aria-labelledby="contact-access-section">
        <h2 id="contact-access-section" className={classNames('cnHeadlineXsStrong', s.sectionTitle)}>
          {t('sections.accessLog')}
        </h2>
        <ul className={s.accessList}>
          {ACCESS_LOG_IDS.map((logId) => (
            <AccessLogItem key={logId} logId={logId} />
          ))}
        </ul>
      </section>
    </div>
  );
};

const AuthGrantCard: React.FC<{ grantId: TAuthGrantId }> = ({ grantId }) => {
  const { t } = useTranslation('network-contact-detail');

  return (
    <li className={s.authCard}>
      <div className={s.authCardHead}>
        <p className={classNames('cnHeadlineMs', s.authCardTitle)}>{t(`authGrants.${grantId}.title`)}</p>
        <span className={classNames('cnBodyXs', s.statusBadge)}>{t('statusActive')}</span>
      </div>
      <div className={s.authCardMeta}>
        <p className={classNames('cnBodyS', s.authCardFields)}>{t(`authGrants.${grantId}.fields`)}</p>
        <div className={s.authCardFooter}>
          <p className={classNames('cnBodyS', s.authCardValidity)}>{t(`authGrants.${grantId}.validity`)}</p>
          <button type="button" className={classNames('cnBodyS', s.revokeBtn)} aria-label={t('a11y.revokeAuth')}>
            {t('revokeAuth')}
          </button>
        </div>
      </div>
    </li>
  );
};

const AccessLogItem: React.FC<{ logId: TAccessLogId }> = ({ logId }) => {
  const { t } = useTranslation('network-contact-detail');

  return (
    <li className={s.accessItem}>
      <span className={s.accessRail} aria-hidden>
        <img src={TIMELINE_NODE_ICON} alt="" className={s.accessNode} decoding="async" />
        <span className={s.accessLine} />
      </span>
      <div className={s.accessContent}>
        <p className={classNames('cnHeadlineMs', s.accessTitle)}>{t(`accessLogs.${logId}.title`)}</p>
        <p className={classNames('cnBodyS', s.accessDate)}>{t(`accessLogs.${logId}.date`)}</p>
      </div>
    </li>
  );
};

export function navigateToContactDetail(contactId: TContactListId) {
  history?.push(`/network/contact-detail?id=${encodeURIComponent(contactId)}`);
}

export default ContactDetailPage;
