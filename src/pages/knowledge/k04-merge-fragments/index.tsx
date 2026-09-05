import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import s from './index.module.less';

// Components
import HojoHeader from '@/components/ui/HojoHeader';
import HojoPopup from '@/components/ui/HojoPopup';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import i18n from '@/i18n/i18next-config';

export function pageConfig() {
  return {
    title: i18n.t('k04NavTitle', { ns: 'message-knowledge' }),
  };
}

interface IAtom {
  content: string;
  source?: string;
  data_source?: string;
}

interface IHub {
  hub_node?: { label: string };
  atoms_in_hub: IAtom[];
}

const CONTENT_CONFIRM_TAG_KEYS = ['k04TagSkillMethod', 'k04TagInsight', 'k04TagFactAndConcept'] as const;

export default function MergeFragmentsPage() {
  const { t, i18n } = useTranslation('message-knowledge');

  // States
  const [hubs, setHubs] = useState<IHub[]>([]);
  const [currentHubIndex] = useState(0);
  const [activePopup, setActivePopup] = useState<'mergePref' | 'contentConfirm' | 'archive' | null>(null);
  const [selectedArchives, setSelectedArchives] = useState<boolean[]>([true, true, true]);
  const [mergeStrategy, setMergeStrategy] = useState<'keep-a' | 'keep-b' | 'combine' | 'invalidate-both'>('combine');
  const [fragmentContent, setFragmentContent] = useState(
    '产品设计的核心原则是以用户为中心的，所有的产品设计的核心原则是以用户为中心的是。',
  );
  const [knowledgeAttr, setKnowledgeAttr] = useState(t('k04TagInsight'));
  const [cognitiveAttr, setCognitiveAttr] = useState(t('k04TagInsight'));

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const contentConfirmTagGridRef = useRef<HTMLDivElement>(null);
  const contentConfirmTagMeasureRef = useRef<HTMLSpanElement>(null);
  const [contentConfirmTagGridEqualThree, setContentConfirmTagGridEqualThree] = useState(true);
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const popupMount = workbenchPopupMount ?? pageRootEl;

  // Mock data loading
  useEffect(() => {
    // In a real app, this would be a fetch call or from props/store
    const mockData = {
      hubs: [
        {
          hub_node: { label: '知识智能体' },
          atoms_in_hub: [
            { content: '典型的水洗处理豆，通常带有浓郁的茉莉花香和明亮的柠檬酸质。', source: '《世界咖啡地图》' },
            { content: 'SCA定义的理想可溶物质萃取比例区间，平衡的酸感与苦感。', source: '《咖啡烘焙艺术》' },
            { content: '产品设计的核心原则是以用户为中心的。', source: '设计周刊' },
            { content: '所有的产品设计的核心原则是以用户为中心的是。', source: '知乎专栏' },
          ],
        },
      ],
    };
    setHubs(mockData.hubs);
  }, []);

  const autoResizeTextarea = useCallback((el: HTMLTextAreaElement) => {
    el.style.height = 'auto';
    const scrollH = el.scrollHeight;
    // Approximate line height from font-size 14px * 1.6
    const lineHeight = 22.4;
    const maxH = lineHeight * 3;
    el.style.height = `${Math.min(scrollH, maxH)}px`;
    el.style.overflowY = scrollH > maxH ? 'auto' : 'hidden';
  }, []);

  useEffect(() => {
    if (textareaRef.current && activePopup === 'contentConfirm') {
      autoResizeTextarea(textareaRef.current);
    }
  }, [fragmentContent, activePopup, autoResizeTextarea]);

  const updateContentConfirmTagLayout = useCallback(() => {
    const grid = contentConfirmTagGridRef.current;
    const measure = contentConfirmTagMeasureRef.current;
    if (!grid || !measure) return;
    const w = grid.clientWidth;
    if (w <= 0) return;
    const gapStr = getComputedStyle(grid).gap || getComputedStyle(grid).columnGap || '0';
    const gap = parseFloat(String(gapStr).trim().split(/\s+/)[0] || '0') || 0;
    const cellW = (w - gap * 2) / 3;
    let allFit = true;
    for (const key of CONTENT_CONFIRM_TAG_KEYS) {
      measure.textContent = t(key);
      if (measure.offsetWidth > cellW + 0.5) {
        allFit = false;
        break;
      }
    }
    setContentConfirmTagGridEqualThree(allFit);
  }, [t]);

  useLayoutEffect(() => {
    if (activePopup !== 'contentConfirm') return;
    updateContentConfirmTagLayout();
    const grid = contentConfirmTagGridRef.current;
    if (!grid) return;
    const ro = new ResizeObserver(() => {
      updateContentConfirmTagLayout();
    });
    ro.observe(grid);
    return () => ro.disconnect();
  }, [activePopup, i18n.language, updateContentConfirmTagLayout]);

  const currentHub = hubs[currentHubIndex];
  const atoms = currentHub?.atoms_in_hub || [];

  const handleArchiveToggle = (index: number) => {
    const newSelected = [...selectedArchives];
    newSelected[index] = !newSelected[index];
    setSelectedArchives(newSelected);
  };

  const isAllArchiveSelected = selectedArchives.every((v) => v);
  const hasAnyArchiveSelected = selectedArchives.some((v) => v);

  const toggleAllArchive = () => {
    const nextVal = !isAllArchiveSelected;
    setSelectedArchives(selectedArchives.map(() => nextVal));
  };

  const onBack = () => {
    window.history.back?.();
  };

  const isMergePrefPopup = activePopup === 'mergePref';
  const isContentConfirmPopup = activePopup === 'contentConfirm';
  const useHojoSheetHeader = isMergePrefPopup || isContentConfirmPopup;

  return (
    <div ref={setPageRootEl} className={s.pageRoot}>
      <HojoHeader title={t('k04NavTitle')} backgroundColor="transparent" onBack={onBack} />

      <div className={s.scrollContent}>
        <div className={s.hubCards}>
          {/* Recommendation Group */}
          {atoms.length >= 2 && (
            <div className={s.mergePairGroup}>
              <div className={s.mergePairTitleRow}>
                <span className={s.mergePairJoinIcon} />
                <span className={classNames(s.mergePairTitle, 'cnHeadlineXsStrong')}>
                  {t('k04MergeRecommendation', { percent: 98 })}
                </span>
              </div>

              {/* Card A */}
              <div className={s.knowledgeCard}>
                <div className={s.cardHeader}>
                  <div className={s.cardHeaderMain}>
                    <div className={s.cardTags}>
                      <span className={classNames(s.cardTag, s.cardTagType, 'cnBodyS')}>{t('k04TagInsight')}</span>
                      <span className={classNames(s.cardTag, 'cnBodyS')}>观点</span>
                    </div>
                    <h2 className={classNames(s.cardHeaderTitle, 'cnBodyM')}>{atoms[0].content}</h2>
                    <div className={classNames(s.cardMeta, 'cnBodyS')}>
                      {t('k04CardRecentUse', { time: '2016-09-12 23:00' })}
                    </div>
                  </div>
                  <span className={s.fragmentSlotBadge}>
                    <span className={classNames(s.fragmentSlotLetter, 'cnHeadlineXsStrong')}>A</span>
                  </span>
                </div>
                <div className={s.cardFooter}>
                  <div className={s.iconLink} />
                  <span className="cnBodyS">{t('k04CardSource', { source: atoms[0].source })}</span>
                </div>
              </div>

              {/* Card B */}
              <div className={s.knowledgeCard}>
                <div className={s.cardHeader}>
                  <div className={s.cardHeaderMain}>
                    <div className={s.cardTags}>
                      <span className={classNames(s.cardTag, s.cardTagType, 'cnBodyS')}>{t('k04TagInsight')}</span>
                      <span className={classNames(s.cardTag, 'cnBodyS')}>观点</span>
                    </div>
                    <h2 className={classNames(s.cardHeaderTitle, 'cnBodyM')}>{atoms[1].content}</h2>
                    <div className={classNames(s.cardMeta, 'cnBodyS')}>
                      {t('k04CardRecentUse', { time: '2016-09-12 23:00' })}
                    </div>
                  </div>
                  <span className={s.fragmentSlotBadge}>
                    <span className={classNames(s.fragmentSlotLetter, 'cnHeadlineXsStrong')}>B</span>
                  </span>
                </div>
                <div className={s.cardFooter}>
                  <div className={s.iconLink} />
                  <span className="cnBodyS">{t('k04CardSource', { source: atoms[1].source })}</span>
                </div>
              </div>

              <div className={s.mergePairActions}>
                <button type="button" className={classNames(s.mergePairBtn, s.btnXsSecondary, 'cnBodyS')}>
                  {t('k04ActionIgnore')}
                </button>
                <button
                  type="button"
                  className={classNames(s.mergePairBtn, s.btnXsPrimary, 'cnBodyS')}
                  onClick={() => setActivePopup('mergePref')}
                >
                  {t('k04ActionMerge')}
                </button>
              </div>
            </div>
          )}

          <div className={s.mergePairGroupsDivider} role="separator" aria-hidden="true" />

          {/* Example of individual cards if needed, or more merge pairs */}
        </div>
      </div>

      <HojoPopup
        visible={activePopup !== null}
        onClose={() => setActivePopup(null)}
        showHeader={useHojoSheetHeader}
        title={
          isMergePrefPopup
            ? t('k04MergePrefPopupTitle')
            : isContentConfirmPopup
              ? t('k04ContentConfirmTitle')
              : ''
        }
        showButton={!useHojoSheetHeader}
        closePosition="left"
        rightElement={
          isMergePrefPopup ? (
            <button
              type="button"
              className={classNames(s.mergePrefPopupNext, 'cnBodyM')}
              onClick={() => setActivePopup('contentConfirm')}
            >
              {t('k04MergePrefNext')}
            </button>
          ) : isContentConfirmPopup ? (
            <button
              type="button"
              className={classNames(s.mergePrefPopupNext, 'cnBodyM')}
              onClick={() => setActivePopup(null)}
            >
              {t('k04ActionConfirm')}
            </button>
          ) : undefined
        }
        getContainer={popupMount ? () => popupMount : undefined}
        containerStyle={{ height: 'auto', maxHeight: '92%' }}
        className={classNames(
          s.mergeFragmentsPopupFont,
          useHojoSheetHeader && s.mergePrefHojoPopupBody,
        )}
      >
        {activePopup === 'mergePref' ? (
          <div className={s.actionPopupSheet} role="dialog" aria-modal="true">
            <div className={s.actionPopupBody}>
              <div className={s.mergePrefCards} role="radiogroup">
                <button
                  type="button"
                  className={classNames(s.mergePrefCard, mergeStrategy === 'keep-a' && s.selected)}
                  onClick={() => setMergeStrategy('keep-a')}
                  role="radio"
                  aria-checked={mergeStrategy === 'keep-a'}
                >
                  <span className={classNames(s.mergePrefCardTitle, 'cnHeadlineXsStrong')}>
                    {t('k04MergeStrategyKeepA')}
                  </span>
                  <span className={classNames(s.mergePrefCardDesc, 'cnBodyS')}>{t('k04MergeStrategyKeepADesc')}</span>
                </button>
                <button
                  type="button"
                  className={classNames(s.mergePrefCard, mergeStrategy === 'keep-b' && s.selected)}
                  onClick={() => setMergeStrategy('keep-b')}
                  role="radio"
                  aria-checked={mergeStrategy === 'keep-b'}
                >
                  <span className={classNames(s.mergePrefCardTitle, 'cnHeadlineXsStrong')}>
                    {t('k04MergeStrategyKeepB')}
                  </span>
                  <span className={classNames(s.mergePrefCardDesc, 'cnBodyS')}>{t('k04MergeStrategyKeepBDesc')}</span>
                </button>
                <button
                  type="button"
                  className={classNames(s.mergePrefCard, mergeStrategy === 'combine' && s.selected)}
                  onClick={() => setMergeStrategy('combine')}
                  role="radio"
                  aria-checked={mergeStrategy === 'combine'}
                >
                  <span className={classNames(s.mergePrefCardTitle, 'cnHeadlineXsStrong')}>
                    {t('k04MergeStrategyCombine')}
                  </span>
                  <span className={classNames(s.mergePrefCardDesc, 'cnBodyS')}>{t('k04MergeStrategyCombineDesc')}</span>
                </button>
                <button
                  type="button"
                  className={classNames(s.mergePrefCard, mergeStrategy === 'invalidate-both' && s.selected)}
                  onClick={() => setMergeStrategy('invalidate-both')}
                  role="radio"
                  aria-checked={mergeStrategy === 'invalidate-both'}
                >
                  <span className={classNames(s.mergePrefCardTitle, 'cnHeadlineXsStrong')}>
                    {t('k04MergeStrategyInvalidBoth')}
                  </span>
                  <span className={classNames(s.mergePrefCardDesc, 'cnBodyS')}>
                    {t('k04MergeStrategyInvalidBothDesc')}
                  </span>
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {activePopup === 'contentConfirm' ? (
          <div className={s.actionPopupSheet} role="dialog" aria-modal="true">
            <div className={s.actionPopupBody}>
              <section className={s.contentConfirmSection}>
                <div className={s.editBasicField}>
                  <label
                    className={classNames(s.editBasicLabel, 'cnHeadlineXsStrong')}
                    htmlFor="content-confirm-fragment"
                  >
                    {t('k04FieldFragmentContent')}
                  </label>
                  <textarea
                    id="content-confirm-fragment"
                    ref={textareaRef}
                    className={classNames(s.editBasicTextarea, 'cnBodyM')}
                    value={fragmentContent}
                    onChange={(e) => setFragmentContent(e.target.value)}
                    rows={1}
                    spellCheck={false}
                  />
                </div>
              </section>
              <section className={s.contentConfirmSection}>
                <h4 className={classNames(s.contentConfirmSectionTitle, 'cnHeadlineXsStrong')}>
                  {t('k04FieldKnowledgeAttr')}
                </h4>
                <div
                  ref={contentConfirmTagGridRef}
                  className={classNames(
                    s.contentConfirmTagGrid,
                    !contentConfirmTagGridEqualThree && s.contentConfirmTagGridFlow,
                  )}
                  role="radiogroup"
                >
                  <span
                    ref={contentConfirmTagMeasureRef}
                    className={classNames(s.cardTag, s.cardTagType, 'cnBodyS', s.contentConfirmTagMeasure)}
                    aria-hidden
                  />
                  {CONTENT_CONFIRM_TAG_KEYS.map((key) => {
                    const label = t(key);
                    const isActive = knowledgeAttr === label;
                    return (
                      <button
                        key={key}
                        type="button"
                        className={classNames(s.cardTag, 'cnBodyS', s.contentConfirmTagBtn, isActive && s.cardTagType)}
                        onClick={() => setKnowledgeAttr(label)}
                        role="radio"
                        aria-checked={isActive}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </section>
              <section className={s.contentConfirmSection}>
                <h4 className={classNames(s.contentConfirmSectionTitle, 'cnHeadlineXsStrong')}>
                  {t('k04FieldCognitiveAttr')}
                </h4>
                <div
                  className={classNames(
                    s.contentConfirmTagGrid,
                    !contentConfirmTagGridEqualThree && s.contentConfirmTagGridFlow,
                  )}
                  role="radiogroup"
                >
                  {CONTENT_CONFIRM_TAG_KEYS.map((key) => {
                    const label = t(key);
                    const isActive = cognitiveAttr === label;
                    return (
                      <button
                        key={key}
                        type="button"
                        className={classNames(s.cardTag, 'cnBodyS', s.contentConfirmTagBtn, isActive && s.cardTagType)}
                        onClick={() => setCognitiveAttr(label)}
                        role="radio"
                        aria-checked={isActive}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          </div>
        ) : null}

        {activePopup === 'archive' ? (
          <div className={s.actionPopupSheet} role="dialog" aria-modal="true">
            <div className={s.actionPopupHeader}>
              <h3 className={classNames(s.actionPopupTitle, 'cnHeadlineMsStrong')}>{t('k04ArchivePopupTitle')}</h3>
              <button type="button" className={classNames(s.actionPopupAction, 'cnBodyM')} onClick={toggleAllArchive}>
                {isAllArchiveSelected ? t('k04ArchivePopupDeselectAll') : t('k04ArchivePopupSelectAll')}
              </button>
            </div>
            <div className={s.actionPopupBody}>
              {[0, 1, 2].map((idx) => (
                <div key={idx} className={s.archiveCard}>
                  <div className={s.archiveCardLocationRow}>
                    <span className={classNames(s.archiveCardLocation, 'cnBodyS')}>
                      {t('k04ArchiveLocationPrefix')}430知识智能体产品 / 增长模型与客群 最多一行超过字符...
                    </span>
                    <div
                      className={classNames(s.archiveCardCheck, selectedArchives[idx] && s.pressed)}
                      onClick={() => handleArchiveToggle(idx)}
                      role="checkbox"
                      aria-checked={selectedArchives[idx]}
                      tabIndex={0}
                    />
                  </div>
                  <div className={s.cardTags}>
                    <span className={classNames(s.cardTag, s.cardTagType, 'cnBodyS')}>{t('k04TagFactAndConcept')}</span>
                    <span className={classNames(s.cardTag, 'cnBodyS')}>{t('k04TagDoc')}</span>
                  </div>
                  <p className={classNames(s.archiveCardBody, 'cnBodyM')}>
                    产品设计的核心原则是以用户为中心的，所有的产品设计的核心原则是以用户为中心的是。
                  </p>
                  <div className={classNames(s.cardMeta, 'cnBodyS')}>创建于 2016-09-12 23:00</div>
                </div>
              ))}
            </div>
            <div className={s.actionPopupFooter}>
              <button
                type="button"
                className={classNames(s.btnConfirm, 'cnBodyM')}
                disabled={!hasAnyArchiveSelected}
                onClick={() => setActivePopup(null)}
              >
                {t('k04ArchivePopupConfirm')}
              </button>
            </div>
          </div>
        ) : null}
      </HojoPopup>
    </div>
  );
}
