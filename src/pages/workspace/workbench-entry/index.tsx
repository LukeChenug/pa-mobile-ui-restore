import React from 'react';
import { useTranslation } from 'react-i18next';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const ICON_BRAND_MARK = '/assets/workspace/mobile/sidebar-brand-mark-figma.svg';
const ICON_BRAND_TEXT = '/assets/workspace/mobile/sidebar-brand-text-figma.svg';
const ICON_NEW_CHAT = '/assets/pa/icon/system/system-new-chat.svg';
const ICON_PLAY = '/assets/pa/icon/system/system-play.svg';
const ICON_DOC = '/assets/workspace/mobile/history-doc-icon.svg';
const ICON_HISTORY_LOADING = '/assets/workspace/mobile/history-loading-icon.svg';
const ICON_HISTORY_DOT = '/assets/workspace/desktop/icons/history-dot.svg';
const ICON_HISTORY_STOP = '/assets/workspace/mobile/history-stop-icon.svg';

const YESTERDAY_KEYS = [
  'workbenchEntryHistoryYesterday1',
  'workbenchEntryHistoryYesterday2',
  'workbenchEntryHistoryYesterday3',
  'workbenchEntryHistoryYesterday4',
] as const;

const DATE_KEYS = [
  'workbenchEntryHistoryDate1',
  'workbenchEntryHistoryDate2',
  'workbenchEntryHistoryDate3',
  'workbenchEntryHistoryDate4',
] as const;

export function pageConfig() {
  return {
    title: i18n.t('workbenchEntryPageTitle', { ns: 'workspace' }),
  };
}

function NavRow({ label }: { label: string }) {
  return (
    <button type="button" className={s.navRow}>
      <span className={`cnHeadlineXsStrong ${s.navLabel}`}>{label}</span>
      <HojoRemoteSvgIcon
        url={ICON_PLAY}
        className={s.navChevron}
        color="var(--icon-primary)"
        style={{ fontSize: 8 }}
        aria-hidden
      />
    </button>
  );
}

function HistoryTextRow({ label }: { label: string }) {
  return <p className={`cnBodyMTight ${s.historyText}`}>{label}</p>;
}

export default function WorkbenchEntryPage() {
  const { t } = useTranslation('workspace');

  return (
    <div className={s.page} data-theme="light" aria-label={t('workbenchEntryAria')}>
      <div className={s.backdrop} aria-hidden>
        <div className={s.backdropDim} />
      </div>

      <aside className={s.sidebar} aria-label={t('workbenchEntrySidebarAria')}>
        <div className={s.brandRow} aria-label="Crspy">
          <img src={ICON_BRAND_MARK} alt="" className={s.brandMark} />
          <img src={ICON_BRAND_TEXT} alt="" className={s.brandText} />
        </div>

        <button type="button" className={s.newChatBtn}>
          <HojoRemoteSvgIcon
            url={ICON_NEW_CHAT}
            className={s.newChatIcon}
            color="var(--text-inverse)"
            style={{ fontSize: 24 }}
            aria-hidden
          />
          <span className={`cnBodyS ${s.newChatLabel}`}>{t('workbenchEntryNewChat')}</span>
        </button>

        <nav className={s.navList} aria-label={t('workbenchEntryNavAria')}>
          <NavRow label={t('workbenchEntryAgentCenter')} />
          <NavRow label={t('workbenchEntryWorkbench')} />
        </nav>

        <div className={s.divider} aria-hidden />

        <div className={s.historyScroll}>
          <section className={`${s.historySection} ${s.historySectionToday}`}>
            <h2 className={`cnHeadlineXxsStrong ${s.sectionTitle}`}>{t('workbenchEntryToday')}</h2>
            <div className={s.todayBlock}>
              <div className={s.todayRows}>
                <div className={s.todayDocRow}>
                  <span className={s.historyDocIconWrap} aria-hidden>
                    <img src={ICON_DOC} alt="" className={s.historyDocIcon} />
                  </span>
                  <p className={`cnBodyMTight ${s.historyText}`}>{t('workbenchEntryChatIranWar')}</p>
                </div>
                <p className={`cnBodyMTight ${s.historyText}`}>{t('workbenchEntryChatDialog1')}</p>
                <p className={`cnBodyMTight ${s.historyText}`}>{t('workbenchEntryChatDialog2')}</p>
              </div>
              <img src={ICON_HISTORY_LOADING} alt="" className={s.todayStatusLoading} aria-hidden />
              <img src={ICON_HISTORY_DOT} alt="" className={s.todayStatusDot} aria-hidden />
              <img src={ICON_HISTORY_STOP} alt="" className={s.todayStatusStop} aria-hidden />
            </div>
          </section>

          <section className={`${s.historySection} ${s.historySectionYesterday}`}>
            <h2 className={`cnHeadlineXxsStrong ${s.sectionTitle}`}>{t('workbenchEntryYesterday')}</h2>
            <div className={s.historyList}>
              {YESTERDAY_KEYS.map((key) => (
                <HistoryTextRow key={key} label={t(key)} />
              ))}
            </div>
          </section>

          <section className={`${s.historySection} ${s.historySectionDate}`}>
            <h2 className={`cnHeadlineXxsStrong ${s.sectionTitle}`}>{t('workbenchEntryHistoryDateLabel')}</h2>
            <div className={s.historyList}>
              {DATE_KEYS.map((key) => (
                <HistoryTextRow key={key} label={t(key)} />
              ))}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}
