import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import HojoHeader from '@/components/ui/HojoHeader';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('k07PageTitle', { ns: 'message-knowledge' }),
  };
}

type KbSegment = 'task' | 'topic';

type CardStatus = 'inProgress' | 'stopped';

interface IKbListCard {
  id: string;
  kbType: KbSegment;
  status: CardStatus;
  titleKey: 'card1Title' | 'card2Title' | 'card3Title' | 'card4Title';
  fragments: number;
  veins: number;
  archiveRate: string;
  updatedKey: 'updated1' | 'updated2' | 'updated3' | 'updated4';
}

const MOCK_CARDS: IKbListCard[] = [
  {
    id: '1',
    kbType: 'task',
    status: 'inProgress',
    titleKey: 'card1Title',
    fragments: 45,
    veins: 5,
    archiveRate: '5%',
    updatedKey: 'updated1',
  },
  {
    id: '2',
    kbType: 'topic',
    status: 'stopped',
    titleKey: 'card2Title',
    fragments: 12,
    veins: 2,
    archiveRate: '100%',
    updatedKey: 'updated2',
  },
  {
    id: '3',
    kbType: 'task',
    status: 'inProgress',
    titleKey: 'card3Title',
    fragments: 28,
    veins: 3,
    archiveRate: '65%',
    updatedKey: 'updated3',
  },
  {
    id: '4',
    kbType: 'topic',
    status: 'stopped',
    titleKey: 'card4Title',
    fragments: 8,
    veins: 1,
    archiveRate: '0%',
    updatedKey: 'updated4',
  },
];

export default function KnowledgeMoreK07Page() {
  const { t } = useTranslation('message-knowledge');
  const [segment, setSegment] = useState<KbSegment>('task');

  const onBack = useCallback(() => {
    window.history.back?.();
  }, []);

  const visibleCards = useMemo(() => MOCK_CARDS.filter((c) => c.kbType === segment), [segment]);

  const panelLabelledBy = segment === 'task' ? 'navSegmentTask' : 'navSegmentTopic';

  return (
    <div className={s.cardContainer}>
      <HojoHeader
        backgroundColor="transparent"
        onBack={onBack}
        title={
          <div
            className={s.navTitleSegment}
            role="tablist"
            aria-label={t('k07KbTypeTablist')}
          >
            <button
              type="button"
              id="navSegmentTask"
              className={classNames('cnHeadlineMsStrong', s.navSegmentItem, segment === 'task' && s.navSegmentItemActive)}
              role="tab"
              aria-selected={segment === 'task'}
              onClick={() => setSegment('task')}
            >
              {t('tagTask')}
            </button>
            <button
              type="button"
              id="navSegmentTopic"
              className={classNames('cnHeadlineMsStrong', s.navSegmentItem, segment === 'topic' && s.navSegmentItemActive)}
              role="tab"
              aria-selected={segment === 'topic'}
              onClick={() => setSegment('topic')}
            >
              {t('tagTheme')}
            </button>
          </div>
        }
      />

      <div className={s.scrollContent}>
        <div className={s.feedList} role="tabpanel" aria-labelledby={panelLabelledBy}>
          {visibleCards.map((card) => (
            <article key={card.id} className={s.contentCard}>
              <div className={s.cardTags}>
                <span className={classNames(s.cardTag, s.tagType, 'cnBodyS')}>
                  {card.kbType === 'task' ? t('tagTask') : t('tagTheme')}
                </span>
                {card.status === 'inProgress' ? (
                  <span className={classNames(s.cardTag, s.tagProcessing, 'cnBodyS')}>{t('tagInProgress')}</span>
                  ) : (
                    <span className={classNames(s.cardTag, s.tagStopped, 'cnBodyS')}>{t('tagStopped')}</span>
                  )}
              </div>
              <div className={s.cardText}>
                <div className="cnHeadlineMsStrong">{t(card.titleKey)}</div>
              </div>
              <div className={s.cardStats}>
                <div className={s.statItem}>
                  <span className={classNames(s.statLabel, 'cnBodyS')}>{t('statFragments')}</span>
                  <span className={classNames(s.statValue, 'cnHeadlineSStrong')}>{card.fragments}</span>
                </div>
                <div className={s.statItem}>
                  <span className={classNames(s.statLabel, 'cnBodyS')}>{t('statVeins')}</span>
                  <span className={classNames(s.statValue, 'cnHeadlineSStrong')}>{card.veins}</span>
                </div>
                <div className={s.statItem}>
                  <span className={classNames(s.statLabel, 'cnBodyS')}>{t('statArchiveRate')}</span>
                  <span className={classNames(s.statValue, 'cnHeadlineSStrong')}>{card.archiveRate}</span>
                </div>
              </div>
              <div className={s.cardFooter}>
                <div className={classNames('cnBodyS', s.textSecondary)}>{t(card.updatedKey)}</div>
              </div>
            </article>
            ))}
        </div>
      </div>
    </div>
  );
}
