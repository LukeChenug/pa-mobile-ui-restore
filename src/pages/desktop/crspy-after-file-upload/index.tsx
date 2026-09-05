import React, { useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import DesktopFrameworkShell from '@/components/feature/desktop/DesktopFrameworkShell';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const ASSET_BASE = '/assets/workspace/desktop/crspy-after-file-upload';
const ICON_KG = '/assets/pa/icon/business/icon-pa-kg-s.svg';
const ICON_VOLUME = '/assets/pa/icon/system/system-volume-on.svg';
const ICON_CLOSE_QUOTE = '/assets/pa/icon/system/system-close-outline.svg';
const ICON_VOICE = `${ASSET_BASE}/voice-wave-icon.svg`;
const ICON_CLOSE_ATTACHMENT = `${ASSET_BASE}/attachment-remove-icon.svg`;
const ICON_ADD = '/assets/pa/icon/system/system-schedule-add-attachment.svg';
const ICON_SKILLS = '/assets/pa/icon/system/system-skills.svg';
const ICON_MODEL = '/assets/pa/icon/system/system-input-network.svg';
const ICON_CHEVRON_DOWN = '/assets/pa/icon/system/system-chevron-down.svg';
const ICON_MIC = '/assets/pa/icon/system/system-microphone.svg';
const AUDIO_WAVEFORM = `${ASSET_BASE}/audio-waveform-fill.svg`;
const AUDIO_DOC_ICON = `${ASSET_BASE}/audio-doc-icon.svg`;

const RESPONSE_BULLETS = [
  { titleKey: 'listNlpTitle', descKey: 'listNlpDesc' },
  { titleKey: 'listCvTitle', descKey: 'listCvDesc' },
  { titleKey: 'listSpeechTitle', descKey: 'listSpeechDesc' },
  { titleKey: 'listKgTitle', descKey: 'listKgDesc' },
] as const;

type TAttachment =
  | { id: string; kind: 'audio'; nameKey: string; metaKey: string; partial?: boolean }
  | { id: string; kind: 'image'; thumbSrc: string; clipped?: boolean };

const ATTACHMENTS: TAttachment[] = [
  { id: 'audio1', kind: 'audio', nameKey: 'attachment1Name', metaKey: 'attachment1Meta' },
  { id: 'audio2', kind: 'audio', nameKey: 'attachment2Name', metaKey: 'attachment2Meta', partial: true },
  { id: 'img1', kind: 'image', thumbSrc: `${ASSET_BASE}/thumb-1.jpg` },
  { id: 'img2', kind: 'image', thumbSrc: `${ASSET_BASE}/thumb-2.jpg` },
  { id: 'img3', kind: 'image', thumbSrc: `${ASSET_BASE}/thumb-3.jpg` },
  { id: 'img4', kind: 'image', thumbSrc: `${ASSET_BASE}/thumb-4.jpg` },
  { id: 'img5', kind: 'image', thumbSrc: `${ASSET_BASE}/thumb-5.jpg`, clipped: true },
];

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'crspy-after-file-upload' }),
  };
}

function AudioCardContent({ name, meta }: { name: string; meta: string }) {
  return (
    <>
      <div className={s.audioCardCopy}>
        <span className={classNames('cnHeadlineXxsStrong', s.audioCardTitle)}>{name}</span>
        <span className={classNames('cnBodyS', s.audioCardMeta)}>{meta}</span>
      </div>
      <div className={s.audioCardVisual} aria-hidden>
        <img src={AUDIO_DOC_ICON} alt="" className={s.audioDocIcon} width={16} height={16} decoding="async" />
        <img src={AUDIO_WAVEFORM} alt="" className={s.audioWaveFill} width={37} height={47} decoding="async" />
      </div>
    </>
  );
}

function ComposerWithAttachments({ placeholder }: { placeholder: string }) {
  const { t } = useTranslation('crspy-after-file-upload');
  const { t: tWorkspace } = useTranslation('workspace');
  const [attachments, setAttachments] = useState(ATTACHMENTS);

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section className={s.composerCard} aria-label={t('composerAria')}>
      <div className={s.attachmentZone}>
        <div className={s.attachmentScroll} aria-label={t('attachmentListAria')}>
          {attachments.map((item) => (
            <div key={item.id} className={s.attachmentItemWrap}>
              {item.kind === 'audio' ? (
                item.partial ? (
                  <div className={s.audioCardPartial}>
                    <div className={s.audioCardPartialInner}>
                      <AudioCardContent name={t(item.nameKey)} meta={t(item.metaKey)} />
                    </div>
                  </div>
                ) : (
                  <div className={s.audioCard}>
                    <AudioCardContent name={t(item.nameKey)} meta={t(item.metaKey)} />
                  </div>
                )
              ) : item.clipped ? (
                <div className={s.imageThumbPartialWrap}>
                  <img src={item.thumbSrc} alt="" className={s.imageThumbPartial} decoding="async" />
                </div>
              ) : (
                <img src={item.thumbSrc} alt="" className={s.imageThumb} width={56} height={56} decoding="async" />
              )}
              {!item.clipped ? (
                <button
                  type="button"
                  className={s.attachmentRemoveBtn}
                  aria-label={t('removeAttachmentAria')}
                  onClick={() => removeAttachment(item.id)}
                >
                  <img src={ICON_CLOSE_ATTACHMENT} alt="" className={s.attachmentRemoveIcon} width={12} height={12} decoding="async" aria-hidden />
                </button>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <div className={s.composerInputSpacer} aria-hidden />

      <div className={s.composerInputRow}>
        <span className={s.composerCaret} aria-hidden />
        <p className={classNames('cnHeadlineMs', s.composerPlaceholder)}>{placeholder}</p>
      </div>

      <div className={s.composerToolbarSpacer} aria-hidden />

      <div className={s.composerToolbar}>
        <div className={s.composerToolbarLeft}>
          <button type="button" className={s.composerAddBtn} aria-label={tWorkspace('composerAddAria')}>
            <HojoRemoteSvgIcon url={ICON_ADD} color="var(--icon-primary)" className={s.iconAdd} />
          </button>
          <button type="button" className={s.skillsPill} aria-label={tWorkspace('taskPlanSkillsLabel')}>
            <HojoRemoteSvgIcon url={ICON_SKILLS} color="var(--icon-primary)" className={s.iconSkills} />
            <span className={s.skillsLabel}>{tWorkspace('taskPlanSkillsLabel')}</span>
          </button>
          <button type="button" className={s.modelPill} aria-label={tWorkspace('modelSelectAria')}>
            <span className={s.modelPillMain}>
              <HojoRemoteSvgIcon url={ICON_MODEL} color="var(--text-inverse)" className={s.iconModel} />
              <span className={s.modelLabel}>{tWorkspace('modelName')}</span>
            </span>
            <HojoRemoteSvgIcon url={ICON_CHEVRON_DOWN} color="var(--text-inverse)" className={s.iconChevron} />
          </button>
        </div>
        <button type="button" className={s.micBtn} aria-label={tWorkspace('micAria')}>
          <HojoRemoteSvgIcon url={ICON_MIC} color="var(--icon-primary)" className={s.iconMic} />
        </button>
      </div>
    </section>
  );
}

export default function CrspyAfterFileUploadPage() {
  const { t } = useTranslation('crspy-after-file-upload');
  const [quoteVisible, setQuoteVisible] = useState(true);

  return (
    <div className={s.pageRoot} data-theme="light">
      <DesktopFrameworkShell
        className={s.shellFill}
        mainClassName={s.mainPanel}
        mainScrollable={false}
        showProjectList
        defaultActiveNavIndex={0}
        defaultActiveHistoryIndex={2}
      >
        <div className={s.pageLayout} aria-label={t('pageAria')}>
          <section className={s.chatArea} aria-label={t('chatAreaAria')}>
            <header className={s.chatHeader}>
              <h1 className={classNames('cnHeadlineXsStrong', s.chatTitle)}>{t('chatTitle')}</h1>
              <div className={s.chatHeaderActions}>
                <button type="button" className={s.chatHeaderBtn} aria-label={t('headerActionLeftAria')}>
                  <HojoRemoteSvgIcon url={ICON_KG} style={{ fontSize: 24 }} />
                </button>
                <button type="button" className={s.chatHeaderBtn} aria-label={t('headerActionRightAria')}>
                  <HojoRemoteSvgIcon url={ICON_VOLUME} style={{ fontSize: 24 }} />
                </button>
              </div>
            </header>
            <div className={s.chatHeaderDivider} aria-hidden />

            <div className={s.chatBody}>
              <div className={s.chatColumn}>
                <div className={s.userMessages}>
                  <div className={s.voiceBubble}>
                    <div className={s.voiceBubbleInner}>
                      <span className={classNames('cnBodyL', s.voiceLabel)}>{t('userVoiceLabel')}</span>
                      <span className={s.voiceWaveIconWrap} aria-hidden>
                        <img src={ICON_VOICE} alt="" className={s.voiceWaveIcon} width={24} height={24} decoding="async" />
                      </span>
                    </div>
                  </div>
                  {quoteVisible ? (
                    <div className={s.quoteChip}>
                      <p className={classNames('cnBodyS', s.quoteText)}>{t('quoteSample')}</p>
                      <button
                        type="button"
                        className={s.quoteClearBtn}
                        aria-label={t('quoteClearAria')}
                        onClick={() => setQuoteVisible(false)}
                      >
                        <HojoRemoteSvgIcon url={ICON_CLOSE_QUOTE} color="var(--icon-primary)" style={{ fontSize: 12 }} />
                      </button>
                    </div>
                  ) : null}
                </div>

                <article className={s.aiMessage}>
                  <h2 className={classNames('cnHeadlineMsStrong', s.responseTitle)}>{t('responseTitle')}</h2>
                  <p className={classNames('cnBodyL', s.responseIntro)}>{t('responseIntro')}</p>
                  <ul className={s.responseList}>
                    {RESPONSE_BULLETS.map((item) => (
                      <li key={item.titleKey} className={classNames('cnBodyL', s.responseListItem)}>
                        <span className="cnHeadlineMsStrong">{t(item.titleKey)}</span>
                        {t(item.descKey)}
                      </li>
                    ))}
                  </ul>
                  <div className={s.resourceRow}>
                    <span className={s.resourceAvatar} aria-hidden />
                    <span className={classNames('cnBodyXs', s.resourceLabel)}>{t('resourceLabel')}</span>
                  </div>
                </article>
              </div>
            </div>

            <div className={s.composerDock}>
              <ComposerWithAttachments placeholder={t('composerPlaceholder')} />
            </div>
          </section>
        </div>
      </DesktopFrameworkShell>
    </div>
  );
}
