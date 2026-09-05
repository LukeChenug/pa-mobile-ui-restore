import React from 'react';
import { useTranslation } from 'react-i18next';
import showHojoMessage from '@/components/ui/HojoMessage';
import i18n from '@/i18n/i18next-config';
import backgroundImage from '@/assets/message-home/day2/background-image.png';
import heroImage from '@/assets/message-home/day2/hero-image.png';
import heroBadgeClose from '@/assets/message-home/day2/hero-badge-container.svg';
import taskSectionBacking from '@/assets/message-home/day2/image-6347168.png';
import rewardTagLight from '@/assets/message-home/day2/reward-tag-light.svg';
import rewardTagDark from '@/assets/message-home/day2/reward-tag-dark.svg';
import badgeRewardIcon from '@/assets/message-home/day2/badge-reward-icon.svg';
import dayTwoLockIcon from '@/assets/message-home/day2/day-two-lock-icon.svg';
import progressRewardIcon from '@/assets/message-home/day2/progress-reward-icon.svg';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('messageHub.pageTitle', { ns: 'message-home' }),
  };
}

type TaskItem = {
  id: string;
  titleKey: string;
  descKey: string;
  rewardKey: string;
  rewardDark?: boolean;
  statusKey?: string;
};

const TASK_ITEMS: TaskItem[] = [
  {
    id: 'memory',
    titleKey: 'dayTwo.tasks.memory.title',
    descKey: 'dayTwo.tasks.memory.desc',
    rewardKey: 'dayTwo.tasks.memory.reward',
  },
  {
    id: 'notification',
    titleKey: 'dayTwo.tasks.notification.title',
    descKey: 'dayTwo.tasks.notification.desc',
    rewardKey: 'dayTwo.tasks.notification.reward',
  },
  {
    id: 'notion',
    titleKey: 'dayTwo.tasks.notion.title',
    descKey: 'dayTwo.tasks.notion.desc',
    rewardKey: 'dayTwo.tasks.notion.reward',
    rewardDark: true,
    statusKey: 'dayTwo.tasks.notion.status',
  },
  {
    id: 'googleCalendar',
    titleKey: 'dayTwo.tasks.googleCalendar.title',
    descKey: 'dayTwo.tasks.googleCalendar.desc',
    rewardKey: 'dayTwo.tasks.googleCalendar.reward',
  },
  {
    id: 'systemCalendar',
    titleKey: 'dayTwo.tasks.systemCalendar.title',
    descKey: 'dayTwo.tasks.systemCalendar.desc',
    rewardKey: 'dayTwo.tasks.systemCalendar.reward',
  },
];

export default function MainMessagesPage() {
  const { t } = useTranslation('message-home');

  return (
    <div className={s.page}>
      {/* Figma 2712:2550 — Background Image（含欢迎文案） */}
      <div className={s.backgroundImage} aria-hidden>
        <img className={s.backgroundImageAsset} src={backgroundImage} alt="" />
      </div>

      {/* Figma 2712:2555 — Background（半透明黑色蒙层） */}
      <div className={s.backgroundMask} aria-hidden />

      <div className={s.pageForeground}>
        <h1 className={s.a11yOnly}>{t('dayTwo.greeting')}</h1>
        <p className={s.a11yOnly}>{t('dayTwo.subtitle')}</p>

        <main className={s.content}>
          <section className={s.heroCard}>
            <div className={s.heroImageLayer} style={{ backgroundImage: `url(${heroImage})` }} aria-hidden />
            <div className={s.heroToolbar}>
              <button
                type="button"
                className={s.heroCloseButton}
                aria-label={t('a11yClose')}
                onClick={() => showHojoMessage({ content: t('a11yClose'), showIcon: false })}
              >
                <img className={s.heroBadgeClose} src={heroBadgeClose} alt="" />
              </button>
            </div>
            <div className={s.heroDescription}>
              <div className={s.heroTextGroup}>
                <div className={s.heroDateTitle}>
                  <p className={`cnBodyXs ${s.heroDate}`}>{t('dayTwo.hero.dateRange')}</p>
                  <h2 className={`cnHeadlineCustom ${s.heroTitle}`}>{t('dayTwo.hero.title')}</h2>
                </div>
                <p className={`cnBodyS ${s.heroDesc}`}>{t('dayTwo.hero.desc')}</p>
              </div>
              <p className={`cnHeadlineXxsStrong ${s.heroRules}`}>{t('dayTwo.hero.rules')}</p>
            </div>
          </section>

          <section className={s.taskSection}>
            <div className={s.taskSectionBackdrop} aria-hidden>
              <img className={s.taskSectionBackdropImage} src={taskSectionBacking} alt="" />
            </div>

            <div className={s.taskSectionInner}>
              <div className={s.dayTabs}>
                <div className={s.dayTabsLeft}>
                  <span className={`cnHeadlineMs ${s.dayTabMuted}`}>{t('dayTwo.tabs.day1')}</span>
                  <span className={s.dayTabActiveWrap}>
                    <img className={s.dayTwoLockIcon} src={dayTwoLockIcon} alt="" />
                    <span className={`cnHeadlineMs ${s.dayTabActiveText}`}>{t('dayTwo.tabs.day2')}</span>
                  </span>
                </div>
                <div className={s.progressWrap}>
                  <img className={s.progressRewardIcon} src={progressRewardIcon} alt="" />
                  <span className={`cnAiHeadlineXxs ${s.progressText}`}>{t('dayTwo.tabs.progress')}</span>
                </div>
              </div>

              <ul className={s.taskList}>
              {TASK_ITEMS.map((task) => {
                const rewardBg = task.rewardDark ? rewardTagDark : rewardTagLight;
                const rewardClass = task.rewardDark ? s.rewardTextDark : s.rewardTextLight;
                return (
                  <li key={task.id} className={s.taskCard}>
                    <div className={s.rewardTag} style={{ backgroundImage: `url(${rewardBg})` }}>
                      <div className={s.rewardBadgeInner}>
                        <div className={s.rewardBadgeFrame}>
                          <img className={s.badgeRewardIcon} src={badgeRewardIcon} alt="" />
                        </div>
                        <span className={`cnAiHeadlineXsStrong ${rewardClass}`}>{t(task.rewardKey)}</span>
                      </div>
                    </div>

                    <div className={s.taskTextBlock}>
                      <h3 className={`cnHeadlineMsStrong ${s.taskTitle}`}>{t(task.titleKey)}</h3>
                      <p className={`cnBodyS ${s.taskDesc}`}>{t(task.descKey)}</p>
                      {task.statusKey ? <span className={`cnAiHeadlineXxs ${s.taskStatus}`}>{t(task.statusKey)}</span> : null}
                    </div>
                  </li>
                );
              })}
              </ul>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
