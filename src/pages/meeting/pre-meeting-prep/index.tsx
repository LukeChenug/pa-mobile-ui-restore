import React, { useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import i18n from '@/i18n/i18next-config';
import {
  PaBizIconFocusTasks,
  PaBizIconHashtag,
  PaIconCloud,
  PaIconHome,
  PaIconFilePdf,
  PaIconLink,
  PaIconNavBack,
  PaIconPhoto,
} from '@/components/ui/pa-icons';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('preMeetingPrep.previewTitle', { ns: 'meeting-record' }),
  };
}

type TFocusStatusTone = 'rose' | 'amber' | 'green';

type TFocusProgressItem = {
  textKey: string;
  statusKey: string;
  statusTone: TFocusStatusTone;
  sourceKey: string;
};

type TFocusItem = {
  priorityKey: 'high' | 'medium';
  titleKey: string;
  descKey: string;
  decisionKey: string;
  progress: TFocusProgressItem[];
};

type TQuestionVariant = 'green' | 'purple';

type TQuestionItem = {
  variant: TQuestionVariant;
  indexKey: string;
  titleKey: string;
  progressKey: string;
  adviceKey: string;
  collaboratorsKey: string;
  statusKey: string;
};

type TAttendeeVariant = 'green' | 'purple';

type TAttendeeItem = {
  variant: TAttendeeVariant;
  nameKey: string;
  roleKey: string;
  focusKeys: string[];
};

type TActiveAskItem = {
  titleKey: string;
  hintKey: string;
  targetKey: string;
};

type TRiskItem = {
  titleKey: string;
  subtitleKey: string;
  tags: { key: string; tone: 'high' | 'medium' | 'neutral' }[];
};

const META_ITEMS = [
  { labelKey: 'preMeetingPrep.meta.meetingName', valueKey: 'preMeetingPrep.meta.meetingNameValue', Icon: PaIconLink },
  { labelKey: 'preMeetingPrep.meta.meetingGoal', valueKey: 'preMeetingPrep.meta.meetingGoalValue', Icon: PaIconHome },
  { labelKey: 'preMeetingPrep.meta.importance', valueKey: 'preMeetingPrep.meta.importanceValue', Icon: PaIconCloud },
] as const;

const FOCUS_ITEMS: TFocusItem[] = [
  {
    priorityKey: 'high',
    titleKey: 'preMeetingPrep.focus.item1Title',
    descKey: 'preMeetingPrep.focus.item1Desc',
    decisionKey: 'preMeetingPrep.focus.item1Decision',
    progress: [
      {
        textKey: 'preMeetingPrep.focus.item1Progress1Text',
        statusKey: 'preMeetingPrep.focus.statusConfirmedRose',
        statusTone: 'rose',
        sourceKey: 'preMeetingPrep.focus.source0511',
      },
      {
        textKey: 'preMeetingPrep.focus.item1Progress2Text',
        statusKey: 'preMeetingPrep.focus.statusDisputed',
        statusTone: 'amber',
        sourceKey: 'preMeetingPrep.focus.source0511',
      },
    ],
  },
  {
    priorityKey: 'medium',
    titleKey: 'preMeetingPrep.focus.item2Title',
    descKey: 'preMeetingPrep.focus.item2Desc',
    decisionKey: 'preMeetingPrep.focus.item2Decision',
    progress: [
      {
        textKey: 'preMeetingPrep.focus.item2Progress1Text',
        statusKey: 'preMeetingPrep.focus.statusConfirmedRose',
        statusTone: 'rose',
        sourceKey: 'preMeetingPrep.focus.source0511',
      },
      {
        textKey: 'preMeetingPrep.focus.item2Progress2Text',
        statusKey: 'preMeetingPrep.focus.statusDisputed',
        statusTone: 'amber',
        sourceKey: 'preMeetingPrep.focus.source0511',
      },
      {
        textKey: 'preMeetingPrep.focus.item2Progress3Text',
        statusKey: 'preMeetingPrep.focus.statusConfirmedGreen',
        statusTone: 'green',
        sourceKey: 'preMeetingPrep.focus.source0511',
      },
    ],
  },
];

const QUESTION_QUOTE_DECOR_SRC = '/assets/meeting/pre-meeting-prep/question-quote-decor.png';

const ACTIVE_ASK_ITEMS: TActiveAskItem[] = [
  {
    titleKey: 'preMeetingPrep.questions.ask1Title',
    hintKey: 'preMeetingPrep.questions.ask1Hint',
    targetKey: 'preMeetingPrep.questions.ask1Target',
  },
  {
    titleKey: 'preMeetingPrep.questions.ask2Title',
    hintKey: 'preMeetingPrep.questions.ask2Hint',
    targetKey: 'preMeetingPrep.questions.ask2Target',
  },
  {
    titleKey: 'preMeetingPrep.questions.ask3Title',
    hintKey: 'preMeetingPrep.questions.ask3Hint',
    targetKey: 'preMeetingPrep.questions.ask3Target',
  },
  {
    titleKey: 'preMeetingPrep.questions.ask4Title',
    hintKey: 'preMeetingPrep.questions.ask4Hint',
    targetKey: 'preMeetingPrep.questions.ask4Target',
  },
];

const QUESTION_ITEMS: TQuestionItem[] = [
  {
    variant: 'green',
    indexKey: 'preMeetingPrep.questions.q1Index',
    titleKey: 'preMeetingPrep.questions.q1Title',
    progressKey: 'preMeetingPrep.questions.q1Progress',
    adviceKey: 'preMeetingPrep.questions.q1Advice',
    collaboratorsKey: 'preMeetingPrep.questions.q1Collaborators',
    statusKey: 'preMeetingPrep.questions.q1Status',
  },
  {
    variant: 'purple',
    indexKey: 'preMeetingPrep.questions.q2Index',
    titleKey: 'preMeetingPrep.questions.q2Title',
    progressKey: 'preMeetingPrep.questions.q2Progress',
    adviceKey: 'preMeetingPrep.questions.q2Advice',
    collaboratorsKey: 'preMeetingPrep.questions.q2Collaborators',
    statusKey: 'preMeetingPrep.questions.q2Status',
  },
];

const ATTENDEE_ITEMS: TAttendeeItem[] = [
  {
    variant: 'green',
    nameKey: 'preMeetingPrep.attendees.person1Name',
    roleKey: 'preMeetingPrep.attendees.person1Role',
    focusKeys: [
      'preMeetingPrep.attendees.person1Focus1',
      'preMeetingPrep.attendees.person1Focus2',
      'preMeetingPrep.attendees.person1Focus3',
      'preMeetingPrep.attendees.person1Focus4',
    ],
  },
  {
    variant: 'purple',
    nameKey: 'preMeetingPrep.attendees.person2Name',
    roleKey: 'preMeetingPrep.attendees.person2Role',
    focusKeys: [
      'preMeetingPrep.attendees.person2Focus1',
      'preMeetingPrep.attendees.person2Focus2',
      'preMeetingPrep.attendees.person2Focus3',
    ],
  },
];

const RISK_ITEMS: TRiskItem[] = [
  {
    titleKey: 'preMeetingPrep.risks.item1Title',
    subtitleKey: 'preMeetingPrep.risks.item1Subtitle',
    tags: [
      { key: 'preMeetingPrep.risks.tagHigh', tone: 'high' },
      { key: 'preMeetingPrep.risks.tagInfoGap', tone: 'neutral' },
    ],
  },
  {
    titleKey: 'preMeetingPrep.risks.item2Title',
    subtitleKey: 'preMeetingPrep.risks.item2Subtitle',
    tags: [
      { key: 'preMeetingPrep.risks.tagMedium', tone: 'medium' },
      { key: 'preMeetingPrep.risks.tagLowConfidence', tone: 'neutral' },
    ],
  },
];

type TAppendixHistoryItem = {
  titleKey: string;
  hintKey: string;
  statusKey: string;
  statusTone: 'neutral' | 'pending';
};

type TAppendixFileItem = {
  titleKey: string;
  hintKey: string;
  icon: 'photo' | 'pdf';
};

const APPENDIX_HISTORY_ITEMS: TAppendixHistoryItem[] = [
  {
    titleKey: 'preMeetingPrep.appendix.history1Title',
    hintKey: 'preMeetingPrep.appendix.history1Hint',
    statusKey: 'preMeetingPrep.appendix.history1Status',
    statusTone: 'neutral',
  },
  {
    titleKey: 'preMeetingPrep.appendix.history2Title',
    hintKey: 'preMeetingPrep.appendix.history2Hint',
    statusKey: 'preMeetingPrep.appendix.history2Status',
    statusTone: 'pending',
  },
];

const APPENDIX_FILE_ITEMS: TAppendixFileItem[] = [
  {
    titleKey: 'preMeetingPrep.appendix.file1Title',
    hintKey: 'preMeetingPrep.appendix.file1Hint',
    icon: 'photo',
  },
  {
    titleKey: 'preMeetingPrep.appendix.file2Title',
    hintKey: 'preMeetingPrep.appendix.file2Hint',
    icon: 'pdf',
  },
];

/** Figma 2448:2849 — 引用卡背景切图 */
const QUOTE_CARD_BG_SRC = '/assets/meeting/pre-meeting-prep/quote-card-bg.png';
/** Figma 1400:22651 — business-hashtag 16×16 */
const QUOTE_HASH_ICON_SRC = '/assets/meeting/pre-meeting-prep/quote-hash-icon.svg';

function SectionRail() {
  return (
    <div className={s.sectionRail} aria-hidden>
      <PaBizIconHashtag className={s.sectionRailIcon} size={16} />
      <span className={s.sectionRailLine} />
    </div>
  );
}

function FocusCard({ item }: { item: TFocusItem }) {
  const { t } = useTranslation('meeting-record');
  const [expanded, setExpanded] = useState(false);
  const panelId = `focus-panel-${item.titleKey}`;

  return (
    <article className={s.focusCard}>
      <span
        className={classNames(
          s.priorityTag,
          'cnBodyXs',
          item.priorityKey === 'high' ? s.priorityTagHigh : s.priorityTagMedium,
        )}
      >
        {t(`preMeetingPrep.focus.priority${item.priorityKey === 'high' ? 'High' : 'Medium'}`)}
      </span>
      <h3 className={classNames(s.focusCardTitle, 'cnHeadlineXsStrong')}>{t(item.titleKey)}</h3>
      <p className={classNames(s.focusCardDesc, 'cnBodyS')}>{t(item.descKey)}</p>

      <hr className={s.focusCardDivider} />

      <button
        type="button"
        className={s.focusAccordionToggle}
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((prev) => !prev)}
      >
        <span className={s.focusAccordionLead}>
          <span className={s.focusAccordionDot} aria-hidden />
          <span className={classNames(s.focusAccordionLabel, 'cnBodyM')}>
            {t('preMeetingPrep.focus.accordionLabel')}
          </span>
        </span>
        <span className={s.focusAccordionAction}>
          <span className={classNames(s.focusAccordionActionText, 'cnBodyM')}>
            {t(expanded ? 'preMeetingPrep.focus.collapse' : 'preMeetingPrep.focus.expand')}
          </span>
          <PaIconNavBack
            className={classNames(
              s.focusAccordionChevron,
              s.prepExpandChevron,
              expanded && s.prepExpandChevronExpanded,
            )}
            size={16}
            aria-hidden
          />
        </span>
      </button>

      <div
        id={panelId}
        className={classNames(s.prepExpandPanelWrap, expanded && s.prepExpandPanelWrapExpanded)}
        aria-hidden={!expanded}
      >
        <div className={classNames(s.prepExpandPanelInner, s.focusAccordionPanel)}>
          <div className={s.focusDecisionBlock}>
            <p className={classNames(s.focusDecisionTitle, 'cnBodyM')}>{t('preMeetingPrep.focus.decisionTitle')}</p>
            <p className={classNames(s.focusDecisionBody, 'cnBodyS')}>{t(item.decisionKey)}</p>
          </div>

          <div className={s.focusProgressSection}>
            <p className={classNames(s.focusProgressTitle, 'cnBodyM')}>{t('preMeetingPrep.focus.progressTitle')}</p>
            <ul className={s.focusTimeline}>
              {item.progress.map((progressItem) => (
                <li key={progressItem.textKey} className={s.focusTimelineItem}>
                  <span className={s.focusTimelineRail} aria-hidden>
                    <span className={s.focusTimelineDot} />
                  </span>
                  <div className={s.focusTimelineContent}>
                    <p className={classNames(s.focusTimelineText, 'cnBodyS')}>{t(progressItem.textKey)}</p>
                    <div className={s.focusTimelineTags}>
                      <span
                        className={classNames(
                          s.focusStatusPill,
                          'cnBodyXs',
                          progressItem.statusTone === 'rose'
                            ? s.focusStatusPillRose
                            : progressItem.statusTone === 'amber'
                              ? s.focusStatusPillAmber
                              : s.focusStatusPillGreen,
                        )}
                      >
                        {t(progressItem.statusKey)}
                      </span>
                      <span className={classNames(s.focusSourcePill, 'cnBodyXs')}>{t(progressItem.sourceKey)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}

function ActiveQuestionsExpand() {
  const { t } = useTranslation('meeting-record');
  const [expanded, setExpanded] = useState(false);
  const panelId = 'prep-active-questions-panel';

  return (
    <article className={s.questionAskCard}>
      <button
        type="button"
        className={s.questionAskToggle}
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((prev) => !prev)}
      >
        <span className={s.questionAskHeaderTexts}>
          <span className={classNames(s.questionAskTitle, 'cnBodyM')}>
            {t('preMeetingPrep.questions.expandTitle')}
          </span>
          <span className={classNames(s.questionAskSubtitle, 'cnBodyS')}>
            {t('preMeetingPrep.questions.expandSubtitle')}
          </span>
        </span>
        <PaIconNavBack
          className={classNames(
            s.questionAskChevron,
            s.prepExpandChevron,
            expanded && s.prepExpandChevronExpanded,
          )}
          size={20}
          aria-hidden
        />
      </button>

      <div
        id={panelId}
        className={classNames(s.prepExpandPanelWrap, expanded && s.prepExpandPanelWrapExpanded)}
        aria-hidden={!expanded}
      >
        <div className={classNames(s.prepExpandPanelInner, s.questionAskPanel)}>
          {ACTIVE_ASK_ITEMS.map((item) => (
            <div key={item.titleKey} className={s.questionAskItem}>
              <p className={classNames(s.questionAskItemTitle, 'cnBodyM')}>{t(item.titleKey)}</p>
              <p className={classNames(s.questionAskItemHint, 'cnBodyS')}>{t(item.hintKey)}</p>
              <span className={classNames(s.questionAskTarget, 'cnBodyS')}>{t(item.targetKey)}</span>
            </div>
          ))}
          <div className={s.questionAskTip}>
            <span className={classNames(s.questionAskTipLabel, 'cnBodyS')}>
              {t('preMeetingPrep.questions.askTipLabel')}
            </span>
            <p className={classNames(s.questionAskTipBody, 'cnBodyS')}>{t('preMeetingPrep.questions.askTipBody')}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

function AppendixExpandCard({
  panelId,
  titleKey,
  subtitleKey,
  variant,
}: {
  panelId: string;
  titleKey: string;
  subtitleKey: string;
  variant: 'history' | 'files';
}) {
  const { t } = useTranslation('meeting-record');
  const [expanded, setExpanded] = useState(false);

  return (
    <article className={s.questionAskCard}>
      <button
        type="button"
        className={s.questionAskToggle}
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((prev) => !prev)}
      >
        <span className={s.questionAskHeaderTexts}>
          <span className={classNames(s.questionAskTitle, 'cnBodyM')}>{t(titleKey)}</span>
          <span className={classNames(s.questionAskSubtitle, 'cnBodyS')}>{t(subtitleKey)}</span>
        </span>
        <PaIconNavBack
          className={classNames(
            s.questionAskChevron,
            s.prepExpandChevron,
            expanded && s.prepExpandChevronExpanded,
          )}
          size={20}
          aria-hidden
        />
      </button>

      <div
        id={panelId}
        className={classNames(s.prepExpandPanelWrap, expanded && s.prepExpandPanelWrapExpanded)}
        aria-hidden={!expanded}
      >
        <div className={classNames(s.prepExpandPanelInner, s.questionAskPanel)}>
          {variant === 'history'
            ? APPENDIX_HISTORY_ITEMS.map((item) => (
                <div key={item.titleKey} className={s.questionAskItem}>
                  <p className={classNames(s.questionAskItemTitle, 'cnBodyM')}>{t(item.titleKey)}</p>
                  <p className={classNames(s.questionAskItemHint, 'cnBodyS')}>{t(item.hintKey)}</p>
                  <span
                    className={classNames(
                      s.appendixStatusPill,
                      'cnBodyS',
                      item.statusTone === 'pending' ? s.appendixStatusPending : s.appendixStatusNeutral,
                    )}
                  >
                    {t(item.statusKey)}
                  </span>
                </div>
              ))
            : APPENDIX_FILE_ITEMS.map((item) => (
                <div key={item.titleKey} className={s.appendixFileItem}>
                  {item.icon === 'photo' ? (
                    <PaIconPhoto className={s.appendixFileIcon} size={24} aria-hidden />
                  ) : (
                    <PaIconFilePdf className={s.appendixFileIcon} size={24} aria-hidden />
                  )}
                  <div className={s.appendixFileTexts}>
                    <p className={classNames(s.appendixFileTitle, 'cnBodyM')}>{t(item.titleKey)}</p>
                    <p className={classNames(s.appendixFileHint, 'cnBodyS')}>{t(item.hintKey)}</p>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </article>
  );
}

const PreMeetingPrepPage: React.FC = () => {
  const { t } = useTranslation('meeting-record');

  return (
    <div className={s.pageRoot} data-theme="light">
      <div className={s.scrollContent}>
        <header className={s.heroBlock}>
          <div className={s.heroIconWrap}>
            <PaBizIconFocusTasks className={s.heroIcon} size={32} />
          </div>
          <div>
            <h1 className={classNames(s.heroTitle, 'cnHeadlineCustom')}>{t('preMeetingPrep.pageTitle')}</h1>
            <dl className={s.metaList}>
              {META_ITEMS.map((item, index) => (
                <React.Fragment key={item.labelKey}>
                  {index > 0 ? <hr className={s.metaDivider} /> : null}
                  <div className={s.metaItem}>
                    <dt className={classNames(s.metaLabelCol, 'cnBodyM')}>
                      <item.Icon className={s.metaLabelIcon} size={16} aria-hidden />
                      <span>{t(item.labelKey)}</span>
                    </dt>
                    <dd className={classNames(s.metaValue, 'cnBodyM')}>{t(item.valueKey)}</dd>
                  </div>
                </React.Fragment>
              ))}
            </dl>
          </div>
          <section className={s.quoteCard} aria-label={t('preMeetingPrep.quote.aria')}>
            <img src={QUOTE_CARD_BG_SRC} alt="" className={s.quoteCardBg} aria-hidden />
            <div className={s.quoteCardInner}>
              <div className={s.quoteLead}>
                <img src={QUOTE_HASH_ICON_SRC} alt="" className={s.quoteHashIcon} width={16} height={16} aria-hidden />
                <p className={classNames(s.quoteTitle, 'cnHeadlineMsStrong')}>{t('preMeetingPrep.quote.title')}</p>
              </div>
              <p className={classNames(s.quoteBody, 'cnBodyS')}>{t('preMeetingPrep.quote.body')}</p>
            </div>
          </section>
        </header>

        <section className={s.section} aria-labelledby="prep-focus-heading">
          <SectionRail />
          <div className={s.sectionBody}>
            <h2 id="prep-focus-heading" className={classNames(s.sectionTitle, 'cnHeadlineMsStrong')}>
              {t('preMeetingPrep.focus.sectionTitle')}
            </h2>
            <div className={s.focusStack}>
              {FOCUS_ITEMS.map((item) => (
                <FocusCard key={item.titleKey} item={item} />
              ))}
            </div>
          </div>
        </section>

        <section className={s.section} aria-labelledby="prep-questions-heading">
          <SectionRail />
          <div className={s.sectionBody}>
            <h2 id="prep-questions-heading" className={classNames(s.sectionTitle, 'cnHeadlineMsStrong')}>
              {t('preMeetingPrep.questions.sectionTitle')}
            </h2>
            <div className={s.questionStack}>
              {QUESTION_ITEMS.map((item) => (
                <article
                  key={item.titleKey}
                  className={classNames(
                    s.questionCard,
                    item.variant === 'green' ? s.questionCardGreen : s.questionCardPurple,
                  )}
                >
                  <img src={QUESTION_QUOTE_DECOR_SRC} alt="" className={s.questionQuoteDecor} aria-hidden />
                  <p className={classNames(s.questionIndex, 'cnBodyMTight')}>{t(item.indexKey)}</p>
                  <h3 className={classNames(s.questionTitle, 'cnHeadlineXsStrong')}>{t(item.titleKey)}</h3>
                  <span className={classNames(s.progressPill, 'cnBodyS')}>{t(item.progressKey)}</span>
                  <p className={classNames(s.questionAdvice, 'cnBodyMTight')}>{t(item.adviceKey)}</p>
                  <div className={s.questionFooter}>
                    <p className={classNames(s.questionCollaborators, 'cnBodyM')}>{t(item.collaboratorsKey)}</p>
                    <span className={classNames(s.statusPill, 'cnBodyS')}>{t(item.statusKey)}</span>
                  </div>
                </article>
              ))}
              <ActiveQuestionsExpand />
            </div>
          </div>
        </section>

        <section className={s.section} aria-labelledby="prep-attendees-heading">
          <SectionRail />
          <div className={s.sectionBody}>
            <h2 id="prep-attendees-heading" className={classNames(s.sectionTitle, 'cnHeadlineMsStrong')}>
              {t('preMeetingPrep.attendees.sectionTitle')}
            </h2>
            <div
              className={s.attendeeScroller}
              role="region"
              aria-label={t('preMeetingPrep.attendees.sectionTitle')}
              tabIndex={0}
            >
              <div className={s.attendeeTrack}>
              {ATTENDEE_ITEMS.map((person) => (
                <article
                  key={person.nameKey}
                  className={classNames(
                    s.attendeeCard,
                    person.variant === 'green' ? s.attendeeCardGreen : s.attendeeCardPurple,
                  )}
                >
                  <div className={s.attendeeHead}>
                    <div className={s.attendeeHeadRow}>
                      <span className={s.attendeeAvatar} aria-hidden />
                      <span className={classNames(s.attendeeName, 'cnBodyS')}>{t(person.nameKey)}</span>
                    </div>
                    <div className={s.attendeeHeadRowRole}>
                      <span className={classNames(s.attendeeRole, 'cnBodyS')}>{t(person.roleKey)}</span>
                    </div>
                  </div>
                  <div className={s.attendeeFocusBlock}>
                    <p className={classNames(s.attendeeFocusLabel, 'cnBodyS')}>
                      {t('preMeetingPrep.attendees.focusLabel')}
                    </p>
                    <ul className={s.attendeeFocusList}>
                      {person.focusKeys.map((focusKey, index) => (
                        <li key={focusKey} className={s.attendeeFocusItem}>
                          <span className={classNames(s.attendeeFocusIndex, 'cnHeadlineXxsStrong')}>{index + 1}.</span>
                          <span className={classNames(s.attendeeFocusText, 'cnBodyS')}>{t(focusKey)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
              </div>
            </div>
          </div>
        </section>

        <section className={s.section} aria-labelledby="prep-risks-heading">
          <SectionRail />
          <div className={s.sectionBody}>
            <h2 id="prep-risks-heading" className={classNames(s.sectionTitle, 'cnHeadlineMsStrong')}>
              {t('preMeetingPrep.risks.sectionTitle')}
            </h2>
            <article className={s.riskCard}>
              {RISK_ITEMS.map((item, index) => (
                <React.Fragment key={item.titleKey}>
                  {index > 0 ? <hr className={s.riskDivider} /> : null}
                  <div className={s.riskItem}>
                    <span className={s.riskBullet} aria-hidden />
                    <div className={s.riskContent}>
                      <p className={classNames(s.riskTitle, 'cnBodyM')}>{t(item.titleKey)}</p>
                      <p className={classNames(s.riskSubtitle, 'cnBodyS')}>{t(item.subtitleKey)}</p>
                      <div className={s.riskTags}>
                        {item.tags.map((tag) => (
                          <span
                            key={tag.key}
                            className={classNames(
                              s.riskTag,
                              'cnBodyXs',
                              tag.tone === 'high'
                                ? s.riskTagHigh
                                : tag.tone === 'medium'
                                  ? s.riskTagMedium
                                  : s.riskTagNeutral,
                            )}
                          >
                            {t(tag.key)}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </article>
          </div>
        </section>

        <section className={s.section} aria-labelledby="prep-appendix-heading">
          <SectionRail />
          <div className={s.sectionBody}>
            <h2 id="prep-appendix-heading" className={classNames(s.sectionTitle, 'cnHeadlineMsStrong')}>
              {t('preMeetingPrep.appendix.sectionTitle')}
            </h2>
            <div className={s.cardStack}>
              <AppendixExpandCard
                panelId="prep-appendix-history-panel"
                titleKey="preMeetingPrep.appendix.historyTitle"
                subtitleKey="preMeetingPrep.appendix.historySubtitle"
                variant="history"
              />
              <AppendixExpandCard
                panelId="prep-appendix-files-panel"
                titleKey="preMeetingPrep.appendix.filesTitle"
                subtitleKey="preMeetingPrep.appendix.filesSubtitle"
                variant="files"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PreMeetingPrepPage;
