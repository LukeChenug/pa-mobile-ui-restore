import React, { useCallback, useId, useMemo, useState } from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import CheckOutlined from '@ant-design/icons/CheckOutlined';
import CloseOutlined from '@ant-design/icons/CloseOutlined';
import RightOutlined from '@ant-design/icons/RightOutlined';
import MeetingNav from '@/components/feature/MeetingNav';
import s from './index.module.less';

export type TranscribeLangId = 'en-US' | 'en-UK' | 'ja' | 'fr' | 'es';

const TRANSCRIBE_LANG_ROWS: { id: TranscribeLangId; mainKey: string; subKey: string }[] = [
  { id: 'en-US', mainKey: 'morePage.transcribeSheet.langEnUS', subKey: 'morePage.transcribeSheet.langEnUSSub' },
  { id: 'en-UK', mainKey: 'morePage.transcribeSheet.langEnUK', subKey: 'morePage.transcribeSheet.langEnUKSub' },
  { id: 'ja', mainKey: 'morePage.transcribeSheet.langJa', subKey: 'morePage.transcribeSheet.langJaSub' },
  { id: 'fr', mainKey: 'morePage.transcribeSheet.langFr', subKey: 'morePage.transcribeSheet.langFrSub' },
  { id: 'es', mainKey: 'morePage.transcribeSheet.langEs', subKey: 'morePage.transcribeSheet.langEsSub' },
];

const SHORT_LABEL_KEY: Record<TranscribeLangId, string> = {
  'en-US': 'morePage.transcribeSheet.shortEnUS',
  'en-UK': 'morePage.transcribeSheet.shortEnUK',
  ja: 'morePage.transcribeSheet.shortJa',
  fr: 'morePage.transcribeSheet.shortFr',
  es: 'morePage.transcribeSheet.shortEs',
};

const MorePage: React.FC = () => {
  const sheetTitleId = useId().replace(/:/g, '');
  const { t } = useTranslation('meeting-record');
  const [appliedLangId, setAppliedLangId] = useState<TranscribeLangId>('en-US');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [draftLangId, setDraftLangId] = useState<TranscribeLangId>('en-US');

  const handleBack = () => {
    history?.back();
  };

  const openSheet = useCallback(() => {
    setDraftLangId(appliedLangId);
    setSheetOpen(true);
  }, [appliedLangId]);

  const closeSheet = useCallback(() => {
    setSheetOpen(false);
  }, []);

  const handleSaveSheet = useCallback(() => {
    setAppliedLangId(draftLangId);
    setSheetOpen(false);
  }, [draftLangId]);

  const currentLangLabel = useMemo(() => t(SHORT_LABEL_KEY[appliedLangId]), [t, appliedLangId]);

  return (
    <div className={s.container}>
      <MeetingNav
        onBack={handleBack}
        backLabel={t('accessibility.back')}
        title={t('morePage.title')}
        buttonSize={24}
        horizontalPadding={20}
      />

      <div className={s.list}>
        <button
          type="button"
          className={s.menuItem}
          onClick={() => history?.push('/meeting/my-voiceprint')}
        >
          <div className={s.menuItemLeft}>
            <span className={`cnHeadlineMs ${s.menuLabel}`}>{t('morePage.voiceprint')}</span>
          </div>
          <div className={s.menuItemRight}>
            <RightOutlined className={s.menuArrow} aria-hidden />
          </div>
        </button>

        <div className={s.divider} aria-hidden />

        <button type="button" className={s.menuItem} onClick={openSheet}>
          <div className={s.menuItemLeft}>
            <span className={`cnHeadlineMs ${s.menuLabel}`}>{t('morePage.transcribeLang')}</span>
            <span className={`cnBodyS ${s.menuDesc}`}>{t('morePage.transcribeLangDesc')}</span>
          </div>
          <div className={s.menuItemRight}>
            <span className={`cnHeadlineMs ${s.menuStatus}`}>{currentLangLabel}</span>
            <RightOutlined className={s.menuArrow} aria-hidden />
          </div>
        </button>
      </div>

      {sheetOpen ? (
        <div className={s.sheetRoot}>
          <button type="button" className={s.backdrop} aria-label={t('morePage.transcribeSheet.closeAria')} onClick={closeSheet} />
          <div className={s.sheet} role="dialog" aria-modal="true" aria-labelledby={sheetTitleId} onClick={(e) => e.stopPropagation()}>
            <div className={s.sheetPanel}>
              <header className={s.sheetHeader}>
                <h2 id={sheetTitleId} className={`cnHeadlineMsStrong ${s.sheetTitle}`}>
                  {t('morePage.transcribeSheet.title')}
                </h2>
                <button
                  type="button"
                  className={s.sheetClose}
                  onClick={closeSheet}
                  aria-label={t('morePage.transcribeSheet.closeAria')}
                >
                  <CloseOutlined className={s.sheetCloseIcon} />
                </button>
              </header>

              <div className={s.sheetList}>
                {TRANSCRIBE_LANG_ROWS.map((row) => (
                  <button
                    key={row.id}
                    type="button"
                    className={s.langRow}
                    onClick={() => setDraftLangId(row.id)}
                  >
                    <div className={s.langTexts}>
                      <span className={`cnHeadlineMs ${s.langMain}`}>{t(row.mainKey)}</span>
                      <span className={`cnBodyS ${s.langSub}`}>{t(row.subKey)}</span>
                    </div>
                    {draftLangId === row.id ? (
                      <CheckOutlined className={s.langCheck} aria-hidden />
                    ) : (
                      <span className={s.langCheckSpacer} aria-hidden />
                    )}
                  </button>
                ))}
              </div>

              <div className={s.sheetFooter}>
                <button type="button" className={`cnHeadlineXsStrong ${s.saveBtn}`} onClick={handleSaveSheet}>
                  {t('morePage.transcribeSheet.save')}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default MorePage;
