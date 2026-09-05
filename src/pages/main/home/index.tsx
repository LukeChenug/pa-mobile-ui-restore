import React from 'react';
import { useTranslation } from 'react-i18next';
import showHojoMessage from '@/components/ui/HojoMessage';
import { PaIconMeetingSearchMic } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('homeHub.pageTitle', { ns: 'message-home' }),
  };
}

export default function MainHomePage() {
  const { t } = useTranslation('meeting-record');

  const handleAction = (messageKey: 'record' | 'upload' | 'more') => {
    showHojoMessage({ content: t(`messages.${messageKey}`), showIcon: false });
  };

  const heroLines = t('home.heroLines', { returnObjects: true, defaultValue: [] as string[] });
  const resolvedHeroLines = Array.isArray(heroLines) && heroLines.length ? heroLines : [t('home.heroFallback')];

  return (
    <div className={s.page}>
      <header className={s.statusBar}>
        <span className={s.statusTime}>9:41</span>
        <div className={s.statusIndicators}>
          <SignalIcon />
          <WifiIcon />
          <BatteryIcon />
        </div>
      </header>

      <div className={s.navbar}>
        <button type="button" className={s.iconBtn} aria-label={t('home.accessibility.menu')}>
          <MenuIcon />
        </button>
        <div className={s.brandLogo} aria-hidden>
          <BrandIcon />
        </div>
        <button
          type="button"
          className={s.iconBtn}
          onClick={() => handleAction('more')}
          aria-label={t('home.accessibility.notice')}
        >
          <BellIcon />
        </button>
      </div>

      <section className={s.hero}>
        <h1 className={`${s.heroTitle} ${s.tokenCnHeadlineHero}`}>
          {resolvedHeroLines.map((line, idx) => (
            <span key={`${line}-${idx}`} className={s.heroLine}>
              {line}
            </span>
          ))}
        </h1>

        <div className={s.searchBar}>
          <span className={`${s.searchPlaceholder} ${s.tokenCnBodyM}`}>{t('home.searchPlaceholder')}</span>
          <button
            type="button"
            className={s.searchButton}
            aria-label={t('home.accessibility.search')}
            onClick={() => handleAction('more')}
          >
            <PaIconMeetingSearchMic size={32} />
          </button>
        </div>
      </section>

      <section className={s.quickActions}>
        <button
          type="button"
          className={`${s.quickCard} ${s.recordCard}`}
          style={{ backgroundImage: "url('/assets/meeting-record/home-card-record-bg.png')" }}
          onClick={() => handleAction('record')}
        >
          <strong className={s.quickTitle}>{t('home.quick.record.title')}</strong>
          <p className={`${s.quickDesc} ${s.tokenCnBodyS}`}>{t('home.quick.record.desc')}</p>
        </button>

        <button
          type="button"
          className={`${s.quickCard} ${s.thinkCard}`}
          style={{ backgroundImage: "url('/assets/meeting-record/home-card-think-bg.png')" }}
          onClick={() => handleAction('more')}
        >
          <strong className={s.quickTitle}>{t('home.quick.think.title')}</strong>
          <p className={`${s.quickDesc} ${s.tokenCnBodyS}`}>{t('home.quick.think.desc')}</p>
        </button>

        <button
          type="button"
          className={`${s.quickCard} ${s.uploadCard}`}
          style={{ backgroundImage: "url('/assets/meeting-record/home-card-upload-bg.png')" }}
          onClick={() => handleAction('upload')}
        >
          <strong className={s.quickTitle}>{t('home.quick.upload.title')}</strong>
          <p className={`${s.quickDesc} ${s.tokenCnBodyS}`}>{t('home.quick.upload.desc')}</p>
        </button>
      </section>

      <section className={s.suggestion}>
        <h2 className={`${s.suggestionTitle} ${s.tokenCnHeadlineCustom}`}>{t('home.suggestionTitle')}</h2>

        <article className={s.suggestionCard}>
          <div className={s.cardTop}>
            <div className={`${s.tip} ${s.tokenJetbrains14}`}>
              <SparkleIcon />
              <span>{t('home.cards.meeting.tip')}</span>
            </div>
            <button type="button" className={s.moreBtn} aria-label={t('home.accessibility.more')}>
              <MoreIcon />
            </button>
          </div>
          <div className={`${s.timeRow} ${s.tokenCnHeadlineXsStrong}`}>
            <strong>{t('home.cards.meeting.time')}</strong>
            <span className={`${s.tzBadge} ${s.tokenCnBodyXs}`}>{t('home.cards.meeting.timezone')}</span>
          </div>
          <h3 className={`${s.cardTitle} ${s.tokenCnHeadlineMsStrong}`}>{t('home.cards.meeting.title')}</h3>
          <div className={s.pillList}>
            <span className={`${s.filePill} ${s.tokenCnBodyS}`}>
              <FileIcon />
              <span className={s.fileText}>{t('home.cards.meeting.file1')}</span>
            </span>
            <span className={`${s.filePill} ${s.tokenCnBodyS}`}>
              <FileIcon />
              <span className={s.fileText}>{t('home.cards.meeting.file2')}</span>
            </span>
          </div>
        </article>

        <article className={s.suggestionCard}>
          <div className={s.cardTop}>
            <div className={`${s.tip} ${s.tokenJetbrains12}`}>
              <SparkleIcon />
              <span>{t('home.cards.draft.tip')}</span>
            </div>
            <button type="button" className={s.moreBtn} aria-label={t('home.accessibility.more')}>
              <MoreIcon />
            </button>
          </div>
          <div
            className={`${s.previewPanel} ${s.previewPanelMeetingNote}`}
            style={{ backgroundImage: "url('/assets/meeting-record/home-card-meeting-note-bg.png')" }}
          >
            <h3 className={`${s.cardTitle} ${s.tokenCnHeadlineMsStrong}`}>{t('home.cards.draft.title')}</h3>
            <p className={`${s.cardDesc} ${s.tokenCnBodyM}`}>{t('home.cards.draft.desc')}</p>
            <button type="button" className={`${s.applyBtn} ${s.tokenCnBodyS}`}>
              {t('home.cards.draft.apply')}
            </button>
          </div>
        </article>

        <article className={s.suggestionCard}>
          <div className={s.cardTop}>
            <div className={`${s.tip} ${s.tokenJetbrains12}`}>
              <SparkleIcon />
              <span>{t('home.cards.trip.tip')}</span>
            </div>
            <button type="button" className={s.moreBtn} aria-label={t('home.accessibility.more')}>
              <MoreIcon />
            </button>
          </div>
          <div className={s.pillList}>
            <span className={`${s.filePill} ${s.tokenCnBodyS}`}>
              <FileIcon />
              <span className={s.fileText}>{t('home.cards.trip.file1')}</span>
            </span>
            <span className={`${s.filePill} ${s.tokenCnBodyS}`}>
              <FileIcon />
              <span className={s.fileText}>{t('home.cards.trip.file2')}</span>
            </span>
          </div>
        </article>

        <article className={s.suggestionCard}>
          <div className={s.cardTop}>
            <div className={`${s.tip} ${s.tokenJetbrains12}`}>
              <SparkleIcon />
              <span>{t('home.cards.research.tip')}</span>
            </div>
            <button type="button" className={s.moreBtn} aria-label={t('home.accessibility.more')}>
              <MoreIcon />
            </button>
          </div>
          <div
            className={`${s.previewPanel} ${s.previewPanelResearch}`}
            style={{ backgroundImage: "url('/assets/meeting-record/home-card-research-bg.png')" }}
          >
            <h3 className={`${s.cardTitle} ${s.tokenCnHeadlineMsStrong}`}>{t('home.cards.research.title')}</h3>
            <p className={`${s.cardDesc} ${s.tokenCnBodyM}`}>{t('home.cards.research.desc')}</p>
            <button type="button" className={`${s.applyBtn} ${s.tokenCnBodyS}`}>
              {t('home.cards.research.apply')}
            </button>
          </div>
        </article>
      </section>

      <footer className={s.bottomDock}>
        <button type="button" className={`${s.dockItem} ${s.active}`} aria-label={t('home.accessibility.recordTab')}>
          <RecordTabIcon />
        </button>
        <button type="button" className={s.dockItem} aria-label={t('home.accessibility.knowledgeTab')}>
          <KnowledgeTabIcon />
        </button>
        <button type="button" className={s.dockItem} aria-label={t('home.accessibility.filesTab')}>
          <FolderTabIcon />
        </button>
        <button type="button" className={s.profileBtn} aria-label={t('home.accessibility.profile')}>
          <ProfileIcon />
        </button>
      </footer>
    </div>
  );
}

function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
      <path d="M5 7h14M5 12h14M5 17h14" stroke="#2B2D28" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
      <path d="M12 20a2.5 2.5 0 0 0 2.3-1.5h-4.6A2.5 2.5 0 0 0 12 20Z" fill="#2B2D28" />
      <path
        d="M18 16.2H6.1c.8-1 1.3-2.2 1.3-3.5v-1.2a4.6 4.6 0 1 1 9.2 0v1.2c0 1.3.5 2.5 1.4 3.5Z"
        stroke="#2B2D28"
        strokeWidth="1.4"
        fill="none"
      />
    </svg>
  );
}

function SignalIcon() {
  return (
    <svg width="20" height="12" viewBox="0 0 20 12" aria-hidden>
      <path d="M2 10h2V8H2v2Zm4 0h2V6H6v4Zm4 0h2V4h-2v6Zm4 0h2V2h-2v8Z" fill="#2B2D28" />
    </svg>
  );
}

function WifiIcon() {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden>
      <path
        d="M1 4.5A12 12 0 0 1 17 4.5M3.5 7a8.5 8.5 0 0 1 11 0M6.3 9.2a5 5 0 0 1 5.4 0M9 11h.01"
        stroke="#2B2D28"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function BatteryIcon() {
  return (
    <svg width="28" height="12" viewBox="0 0 28 12" aria-hidden>
      <rect x="1" y="1.5" width="23" height="9" rx="2.6" stroke="#2B2D28" strokeWidth="1.2" fill="none" />
      <rect x="3.4" y="3.8" width="18.2" height="4.4" rx="1.6" fill="#2B2D28" />
      <rect x="25.2" y="4.2" width="2" height="3.6" rx="1" fill="#2B2D28" />
    </svg>
  );
}

function BrandIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden>
      <circle cx="14" cy="14" r="10" fill="#1C1C1C" />
      <path d="M14 4a10 10 0 0 1 10 10h-10V4Z" fill="#EBC450" />
      <path d="M4 14a10 10 0 0 1 10-10v10H4Z" fill="#c5c5c5" />
      <circle cx="14" cy="14" r="2.8" fill="#f4f4f4" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
      <circle cx="6.5" cy="12" r="1.6" fill="#2B2D28" />
      <circle cx="12" cy="12" r="1.6" fill="#2B2D28" />
      <circle cx="17.5" cy="12" r="1.6" fill="#2B2D28" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
      <circle cx="11" cy="11" r="10" fill="#ebe3bf" />
      <path d="M11 5.5 12.4 9l3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6L6 10.4 9.6 9 11 5.5Z" fill="#3f3c2d" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
      <path d="M3.2 1.5h6.2L13 5.1v9.4H3.2V1.5Z" fill="#2B2D28" opacity="0.92" />
      <path d="M9.4 1.5v3.6H13" stroke="#f3f3f3" strokeWidth="0.9" fill="none" />
    </svg>
  );
}

function RecordTabIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
      <path d="M4 11h14M8 7v8M14 7v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function KnowledgeTabIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
      <rect x="4.5" y="5.5" width="13" height="11" rx="2" stroke="currentColor" strokeWidth="1.6" fill="none" />
      <path d="M8 9h6M8 12h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function FolderTabIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
      <path
        d="M3.5 7.5h5l1.4 1.7h8.6v6.8a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2V7.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
      <circle cx="11" cy="8" r="3.2" fill="#2B2D28" />
      <path d="M4.5 18c.9-3 3.5-4.7 6.5-4.7s5.6 1.8 6.5 4.7" stroke="#2B2D28" strokeWidth="1.6" fill="none" />
    </svg>
  );
}
