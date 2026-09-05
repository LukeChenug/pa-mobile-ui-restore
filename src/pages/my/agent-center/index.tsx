import React, { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import HojoMobileCard from '@/components/ui/HojoMobileCard';
import HojoMobileSectionDivider from '@/components/ui/HojoMobileSectionDivider';
import MobileSettingsTopBar from '@/components/feature/MobileSettingsTopBar';
import {
  PaIconEdit,
  PaIconMessage,
  PaIconMicrophone,
  PaIconLanguage,
} from '@/components/ui/pa-icons';
import type { IPaSystemIconProps } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import s from './index.module.less';

type AgentCardKey = 'meetingRecord' | 'casualNote' | 'translate' | 'email';

const CARD_ICONS: Record<AgentCardKey, React.FC<IPaSystemIconProps>> = {
  meetingRecord: PaIconMicrophone,
  casualNote: PaIconEdit,
  translate: PaIconLanguage,
  email: PaIconMessage,
};

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'agent-center' }),
  };
}

export default function AgentCenterPage() {
  const { t } = useTranslation('agent-center');
  const handleBack = useCallback(() => goBackOrHome(), []);

  const cards = useMemo(
    () =>
      (['meetingRecord', 'casualNote', 'translate', 'email'] as const).map((key) => {
        const examples = t(`cards.${key}.examples`, { returnObjects: true }) as string[];
        return {
          key,
          Icon: CARD_ICONS[key],
          title: t(`cards.${key}.title`),
          description: t(`cards.${key}.description`),
          examples: Array.isArray(examples) ? examples : [],
        };
      }),
    [t],
  );

  return (
    <div className={s.container}>
      <MobileSettingsTopBar title={t('pageTitle')} onBack={handleBack} backAriaLabel={t('a11y.back')} />
      <div className={s.scroll}>
        <main className={s.main}>
          <ul className={s.cardList}>
            {cards.map((card) => {
              const CardIcon = card.Icon;
              return (
                <li key={card.key} className={s.cardListItem}>
                  <HojoMobileCard as="article" maxWidth="full">
                    <div className={s.cardBody}>
                      <div className={s.cardHead}>
                        <div className={s.cardIconWrap}>
                          <CardIcon className={s.cardIcon} />
                        </div>
                        <span className={`cnHeadlineMsStrong ${s.cardTitle}`}>{card.title}</span>
                      </div>
                      <p className={`cnBodyS ${s.cardDesc}`}>{card.description}</p>
                    </div>
                    <HojoMobileSectionDivider variant="listCard" className={s.cardDivider} />
                    <div className={s.cardFoot}>
                      <div className={s.quickLabel}>
                        <span className="cnBodyS">{t('quickCommands')}</span>
                      </div>
                      <div className={s.examples}>
                        {card.examples.map((phrase, i) => (
                          <React.Fragment key={`${card.key}-${i}`}>
                            {i > 0 ? <span className="cnBodyS">{t('enumSep')}</span> : null}
                            <span className={`cnBodyS ${s.examplePhrase}`}>{phrase}</span>
                          </React.Fragment>
                      ))}
                      </div>
                    </div>
                  </HojoMobileCard>
                </li>
              );
            })}
          </ul>
        </main>
      </div>
    </div>
  );
}
