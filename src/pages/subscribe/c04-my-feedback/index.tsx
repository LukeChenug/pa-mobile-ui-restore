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

const OSS_DESIGN = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design';
const USER_AVATAR = `${OSS_DESIGN}/profiles/person_cover_02.jpg`;
const PA_LOGO = `${OSS_DESIGN}/hojo-pa/icons/pa-logo.png`;
const ICON_COPY = `${OSS_DESIGN}/hojo-pa/icons/icon-pa-copy.svg`;

const MAX_DETAIL_CHARS = 200;

type TFeedbackStatus = 'replied' | 'pending';
type TPopupMode = 'none' | 'contact' | 'detail';

interface IFeedbackItem {
  id: string;
  datetimeKey: string;
  ticketKey: string;
  status: TFeedbackStatus;
  userKey: string;
  replyKey?: string;
}

const FEEDBACK_ITEMS: IFeedbackItem[] = [
  {
    id: '1',
    datetimeKey: 'feed1Datetime',
    ticketKey: 'feed1Ticket',
    status: 'replied',
    userKey: 'feed1User',
    replyKey: 'feed1Reply',
  },
  {
    id: '2',
    datetimeKey: 'feed2Datetime',
    ticketKey: 'feed2Ticket',
    status: 'pending',
    userKey: 'feed2User',
  },
  {
    id: '3',
    datetimeKey: 'feed3Datetime',
    ticketKey: 'feed3Ticket',
    status: 'replied',
    userKey: 'feed3User',
    replyKey: 'feed3Reply',
  },
];

function capChars(str: string, max: number): string {
  const arr = Array.from(str);
  if (arr.length <= max) return str;
  return arr.slice(0, max).join('');
}

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'subscribe-c04' }),
  };
}

interface IFeedbackCardProps {
  item: IFeedbackItem;
  variant?: 'list' | 'detail';
  onActivate?: () => void;
}

function FeedbackCard({ item, variant = 'list', onActivate }: IFeedbackCardProps) {
  const { t } = useTranslation('subscribe-c04');
  const isList = variant === 'list';
  const isReplied = item.status === 'replied';
  const userText = capChars(t(item.userKey), isList ? Infinity : MAX_DETAIL_CHARS);
  const replyText = item.replyKey ? capChars(t(item.replyKey), isList ? Infinity : MAX_DETAIL_CHARS) : '';

  const contentClass = (base: string) =>
    classNames(base, 'cnBodyM', isList && s.feedbackBlockContentList);

  const body = (
    <>
      <header className={s.feedbackCardHead}>
        <div className={s.feedbackTitleWrap}>
          <h2 className="cnHeadlineXsStrong">{t(item.datetimeKey)}</h2>
          <p className={classNames(s.feedbackTime, 'cnBodyS')}>
            {t('ticketNoPrefix')}
            {t(item.ticketKey)}
          </p>
        </div>
        <span className={classNames('cnBodyS', isReplied ? s.statusTagType : s.statusTagDefault)}>
          {isReplied ? t('statusReplied') : t('statusPending')}
        </span>
      </header>
      <hr className={s.feedbackDivider} aria-hidden />
      <section className={s.feedbackBlock}>
        <div className={s.feedbackBlockHeading}>
          <img
            className={classNames(s.feedbackPrefixAvatar, s.feedbackPrefixAvatarUser)}
            src={USER_AVATAR}
            alt=""
          />
          <p className={classNames(s.feedbackBlockTitle, 'cnBodyS')}>{t('labelMyFeedback')}</p>
        </div>
        <p className={contentClass(s.feedbackBlockContent)}>{userText}</p>
      </section>
      {item.replyKey ? (
        <section className={s.feedbackBlock}>
          <div className={s.feedbackBlockHeading}>
            <img
              className={classNames(s.feedbackPrefixAvatar, s.feedbackPrefixAvatarLogo)}
              src={PA_LOGO}
              alt=""
            />
            <p className={classNames(s.feedbackBlockTitle, 'cnBodyS')}>{t('labelSupportReply')}</p>
          </div>
          <p className={contentClass(s.feedbackBlockContent)}>{replyText}</p>
        </section>
      ) : null}
    </>
  );

  if (isList && onActivate) {
    return (
      <article
        className={classNames(s.feedbackCard, s.feedbackCardInteractive)}
        tabIndex={0}
        role="button"
        aria-label={t('a11yViewFeedback')}
        onClick={onActivate}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onActivate();
          }
        }}
      >
        {body}
      </article>
    );
  }

  return <article className={classNames(s.feedbackCard, s.feedbackCardModal)}>{body}</article>;
}

export default function SubscribeC04MyFeedbackPage() {
  const { t } = useTranslation('subscribe-c04');
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const popupMount = workbenchPopupMount ?? pageRootEl;

  const [popupMode, setPopupMode] = useState<TPopupMode>('none');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [contactMessage, setContactMessage] = useState('');

  const selectedItem = useMemo(
    () => FEEDBACK_ITEMS.find((item) => item.id === selectedId) ?? null,
    [selectedId],
  );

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

  const openContact = useCallback(() => {
    setPopupMode('contact');
  }, []);

  const openDetail = useCallback((id: string) => {
    setSelectedId(id);
    setPopupMode('detail');
  }, []);

  const closePopup = useCallback(() => {
    setPopupMode('none');
    setSelectedId(null);
  }, []);

  const onFollowup = useCallback(() => {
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

  const popupTitle =
    popupMode === 'contact' ? t('contactPopupTitle') : popupMode === 'detail' ? t('detailPopupTitle') : '';

  return (
    <div className={s.pageRoot} data-theme="light" ref={setPageRootEl}>
      <HojoHeader title={t('pageTitle')} backgroundColor="transparent" onBack={onBack} />

      <main className={s.scrollContent}>
        {FEEDBACK_ITEMS.map((item) => (
          <FeedbackCard key={item.id} item={item} onActivate={() => openDetail(item.id)} />
        ))}
      </main>

      <div className={s.contactWrap}>
        <button type="button" className={classNames(s.contactBtn, 'cnBodyM')} onClick={openContact}>
          {t('contactUs')}
        </button>
      </div>

      <HojoPopup
        {...sheetPopupProps}
        visible={popupMode !== 'none'}
        onClose={closePopup}
        title={popupTitle}
        className={s.uploadSheetHojoPopupBody}
        closeButtonClassName={s.closeBtnSurface}
      >
        {popupMode === 'contact' ? (
          <div className={s.sheetPopupBody}>
            <textarea
              className={classNames(s.contactTextarea, 'cnBodyL')}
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

        {popupMode === 'detail' && selectedItem ? (
          <div className={classNames(s.actionPopupSheet, s.detailPopupSheet)}>
            <div className={s.actionPopupBody}>
              <FeedbackCard item={selectedItem} variant="detail" />
            </div>
            {selectedItem.status === 'replied' ? (
              <div className={s.actionPopupFooter}>
                <button
                  type="button"
                  className={classNames(s.sheetPopupAction, 'cnBodyS')}
                  onClick={onFollowup}
                >
                  {t('detailFollowup')}
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </HojoPopup>
    </div>
  );
}
