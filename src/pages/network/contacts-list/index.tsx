import React, { useCallback, useMemo, useState } from 'react';
import { navigateToContactDetail } from '@/pages/network/contact-detail';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import MeetingNav from '@/components/feature/MeetingNav';
import {
  PaIconChevronRight,
  PaIconMore,
  PaIconSearch,
} from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import tipBannerStyles from '@/pages/meeting-record-voiceprint-tip/index.module.less';
import ContactInitialAvatar from './ContactInitialAvatar';
import {
  CONTACT_AVATAR_URLS,
  CONTACT_FILTER_IDS,
  CONTACT_LIST_IDS,
  type TContactFilterId,
  type TContactListId,
} from './contact-ids';
import s from './index.module.less';
const TIP_BANNER_BG = '/assets/meeting-record/tip-banner-bg.svg';
const PENDING_COUNT = 3;

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'network-contacts' }),
  };
}

type TContactCopy = {
  name: string;
  roleLabel: string;
  subtitle: string;
  tags: string[];
  recentRecord: string;
};

const ContactsListPage: React.FC = () => {
  const { t } = useTranslation('network-contacts');
  const [activeFilter, setActiveFilter] = useState<TContactFilterId>('relationship');

  const handleBack = useCallback(() => goBackOrHome(), []);

  const contacts = useMemo(
    () =>
      CONTACT_LIST_IDS.map((id) => {
        const copy = t(`contacts.${id}`, { returnObjects: true }) as TContactCopy;
        return { id, ...copy };
      }),
    [t],
  );

  return (
    <div className={s.pageRoot} data-theme="light">
      <header className={s.pageStickyHeader}>
        <MeetingNav
          onBack={handleBack}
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
        <div className={classNames(s.contentInset, s.searchSection)}>
          <button type="button" className={s.searchBtn} aria-label={t('a11y.search')}>
            <PaIconSearch size={20} className={s.searchIcon} />
            <span className={classNames('cnBodyM', s.searchPlaceholder)}>{t('searchPlaceholder')}</span>
          </button>
        </div>

        <button
          type="button"
          className={classNames(tipBannerStyles.voiceprintTip, s.pendingTipHost)}
          aria-label={t('a11y.pendingRequests')}
        >
          <img src={TIP_BANNER_BG} alt="" aria-hidden className={tipBannerStyles.tipBackground} />
          <span className={classNames('cnBodyS', tipBannerStyles.voiceprintTipText)}>{t('pending.label')}</span>
          <span className={tipBannerStyles.voiceprintTipAction}>
            <span className={classNames('cnBodyS', tipBannerStyles.voiceprintTipActionText)}>
              {t('pending.confirm', { count: PENDING_COUNT })}
            </span>
            <PaIconChevronRight size={12} className={s.pendingTipArrow} aria-hidden />
          </span>
        </button>

        <div role="tablist" aria-label={t('a11y.filterTabs')} className={s.filterSection}>
          {CONTACT_FILTER_IDS.map((filterId) => {
            const active = filterId === activeFilter;
            return (
              <button
                key={filterId}
                type="button"
                role="tab"
                aria-selected={active}
                className={classNames(
                  active ? 'cnHeadlineMsStrong' : 'cnHeadlineMs',
                  s.filterTab,
                  active && s.filterTabActive,
                )}
                onClick={() => setActiveFilter(filterId)}
              >
                {t(`filters.${filterId}`)}
              </button>
            );
          })}
        </div>

        <div className={classNames(s.contentInset, s.cardSection)}>
          <ul className={s.cardList} aria-label={t('pageTitle')}>
            {contacts.map((contact) => (
              <ContactCard key={contact.id} contactId={contact.id} contact={contact} recentLabel={t('recentRecordLabel')} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

interface IContactCardProps {
  contactId: TContactListId;
  contact: TContactCopy & { id: TContactListId };
  recentLabel: string;
}

const ContactCard: React.FC<IContactCardProps> = ({ contactId, contact, recentLabel }) => (
  <li>
    <article
      className={s.card}
      aria-labelledby={`contact-name-${contactId}`}
      role="button"
      tabIndex={0}
      onClick={() => navigateToContactDetail(contactId)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          navigateToContactDetail(contactId);
        }
      }}
    >
      <div className={s.cardMain}>
        <div className={s.cardHeadRow}>
          <ContactInitialAvatar
            name={contact.name}
            seed={contactId}
            avatarUrl={CONTACT_AVATAR_URLS[contactId]}
          />
          <div className={s.cardBody}>
            <div className={s.cardIntro}>
              <div className={s.nameRow}>
                <span id={`contact-name-${contactId}`} className={classNames('cnHeadlineMsStrong', s.name)}>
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
      <p className={classNames('cnBodyS', s.recentRecord)}>
        <span className={s.recentRecordText}>{recentLabel}</span>
        {contact.recentRecord}
      </p>
    </article>
  </li>
);

export default ContactsListPage;
