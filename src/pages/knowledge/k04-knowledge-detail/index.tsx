import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import { format, isValid, parseISO } from 'date-fns';
import { enUS, es, fr, ja, zhCN, zhHK, type Locale } from 'date-fns/locale';
import HojoCalendarMonth from '@/components/ui/HojoCalendarMonth';
import i18n from '@/i18n/i18next-config';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import HojoPopup from '@/components/ui/HojoPopup';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoCardMorePopover, {
  HOJO_CARD_MORE_DELETE_ICON_SRC,
  HOJO_CARD_MORE_K04_ARCHIVE_ICON_SRC,
  HOJO_CARD_MORE_K04_CHANGE_ICON_SRC,
  HOJO_CARD_MORE_K04_UPLOAD_ICON_SRC,
  HojoCardMorePopoverItem,
} from '@/components/ui/HojoCardMorePopover';
import { workbenchSheetPopupContainerStyle } from '@/pages/meeting/voiceprint-popup-container-style';
import { PaIconEdit, PaIconChevronRight, PaIconMore } from '@/components/ui/pa-icons';
import { getKnowledgeChangeIconList } from './change-icon-sources';
import s from './index.module.less';

// 模拟数据来源
const OSS = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com';

export function pageConfig() {
  return {
    title: '',
  };
}

const KNOWLEDGE_CHANGE_ICON_LIST = getKnowledgeChangeIconList();

type TKnowledgeAttrKey = 'skillMethod' | 'insight' | 'factAndConcept' | 'experienceReview' | 'hobbyLife';
type TCognitiveAttrKey = 'fact' | 'view' | 'data' | 'concept' | 'rule' | 'process';
type TLastUsedPreset = 'last7' | 'last30' | 'last90' | 'last180' | 'thisYear';

interface IVeinsFilterState {
  knowledgeAttrs: TKnowledgeAttrKey[];
  cognitiveAttrs: TCognitiveAttrKey[];
  lastUsedPreset: TLastUsedPreset | null;
  startDate: string;
  endDate: string;
}

const EMPTY_VEINS_FILTER: IVeinsFilterState = {
  knowledgeAttrs: [],
  cognitiveAttrs: [],
  lastUsedPreset: null,
  startDate: '',
  endDate: '',
};

const KNOWLEDGE_ATTR_KEYS: TKnowledgeAttrKey[] = [
  'skillMethod',
  'insight',
  'factAndConcept',
  'experienceReview',
  'hobbyLife',
];

const COGNITIVE_ATTR_KEYS: TCognitiveAttrKey[] = ['fact', 'view', 'data', 'concept', 'rule', 'process'];

const LAST_USED_PRESET_KEYS: TLastUsedPreset[] = ['last7', 'last30', 'last90', 'last180', 'thisYear'];

const KNOWLEDGE_ATTR_I18N: Record<TKnowledgeAttrKey, string> = {
  skillMethod: 'k04TagSkillMethod',
  insight: 'k04TagInsight',
  factAndConcept: 'k04TagFactAndConcept',
  experienceReview: 'k04DetailFilterTagExperienceReview',
  hobbyLife: 'k04DetailFilterTagHobbyLife',
};

const COGNITIVE_ATTR_I18N: Record<TCognitiveAttrKey, string> = {
  fact: 'k04DetailFilterCognitiveFact',
  view: 'k04DetailFilterCognitiveView',
  data: 'k04DetailFilterCognitiveData',
  concept: 'k04DetailFilterCognitiveConcept',
  rule: 'k04DetailFilterCognitiveRule',
  process: 'k04DetailFilterCognitiveProcess',
};

const LAST_USED_PRESET_I18N: Record<TLastUsedPreset, string> = {
  last7: 'k04DetailFilterLast7Days',
  last30: 'k04DetailFilterLast30Days',
  last90: 'k04DetailFilterLast90Days',
  last180: 'k04DetailFilterLast180Days',
  thisYear: 'k04DetailFilterThisYear',
};

function countVeinsFilterSelections(filter: IVeinsFilterState): number {
  let count = filter.knowledgeAttrs.length + filter.cognitiveAttrs.length;
  if (filter.lastUsedPreset) count += 1;
  if (filter.startDate.trim()) count += 1;
  if (filter.endDate.trim()) count += 1;
  return count;
}

function isVeinsFilterActive(filter: IVeinsFilterState): boolean {
  return countVeinsFilterSelections(filter) > 0;
}

function toggleListItem<T extends string>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

type TFilterDateFocus = 'start' | 'end' | null;

function getDateFnsLocale(): Locale {
  switch (i18n.language) {
    case 'zh-CN':
      return zhCN;
    case 'zh-HK':
      return zhHK;
    case 'es-ES':
      return es;
    case 'fr-FR':
      return fr;
    case 'ja-JP':
      return ja;
    case 'en-US':
    default:
      return enUS;
  }
}

/** i18n 日期模板（如 YYYY年M月D日）→ date-fns 模式（yyyy年M月d日） */
function toDateFnsFormatPattern(pattern: string): string {
  return pattern.replace(/YYYY/g, 'yyyy').replace(/D/g, 'd');
}

function parseFilterDateIso(iso: string): Date | undefined {
  const trimmed = iso.trim();
  if (!trimmed) return undefined;
  const parsed = parseISO(trimmed);
  return isValid(parsed) ? parsed : undefined;
}

function formatFilterDateIso(iso: string, pattern: string, locale: Locale): string {
  const date = parseFilterDateIso(iso);
  if (!date) return '';
  return format(date, toDateFnsFormatPattern(pattern), { locale });
}

export default function KnowledgeDetailPage() {
  const { t } = useTranslation('message-knowledge');
  const { t: tCommon } = useTranslation('common');
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [cardContainerEl, setCardContainerEl] = useState<HTMLDivElement | null>(null);
  const popupMount = workbenchPopupMount ?? cardContainerEl;

  // 状态管理
  const [title, setTitle] = useState(t('k04DetailTitleDefault'));
  const [desc, setDesc] = useState(t('k04DetailDescDefault'));
  const [kbType, setKbType] = useState<'task' | 'topic'>('task');
  const [selectedIconUrl, setSelectedIconUrl] = useState(KNOWLEDGE_CHANGE_ICON_LIST[1].url);

  const [moreVisible, setMoreVisible] = useState(false);
  const [editBasicOpen, setEditBasicOpen] = useState(false);
  const [changeIconOpen, setChangeIconOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterDateFocus, setFilterDateFocus] = useState<TFilterDateFocus>(null);
  const [filterDatePickerDraft, setFilterDatePickerDraft] = useState<Date>(() => new Date());
  const [appliedVeinsFilter, setAppliedVeinsFilter] = useState<IVeinsFilterState>(EMPTY_VEINS_FILTER);
  const [draftVeinsFilter, setDraftVeinsFilter] = useState<IVeinsFilterState>(EMPTY_VEINS_FILTER);
  // 编辑表单临时状态
  const [tempTitle, setTempTitle] = useState(title);
  const [tempDesc, setTempDesc] = useState(desc);
  const [tempKbType, setTempKbType] = useState(kbType);
  const [tempIconUrl, setTempIconUrl] = useState(selectedIconUrl);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustTextareaHeight = useCallback(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      const { scrollHeight } = el;
      const computed = window.getComputedStyle(el);
      const lineHeight = parseFloat(computed.lineHeight) || 14 * 1.6;
      const paddingTop = parseFloat(computed.paddingTop) || 0;
      const paddingBottom = parseFloat(computed.paddingBottom) || 0;
      const maxHeight = lineHeight * 3 + paddingTop + paddingBottom;

      const newHeight = Math.min(scrollHeight, maxHeight);
      el.style.height = `${newHeight}px`;
      el.style.overflowY = scrollHeight > maxHeight ? 'auto' : 'hidden';
    }
  }, []);

  useEffect(() => {
    if (editBasicOpen) {
      setTimeout(adjustTextareaHeight, 0);
    }
  }, [editBasicOpen, adjustTextareaHeight]);

  const handleOpenEditBasic = useCallback(() => {
    setTempTitle(title);
    setTempDesc(desc);
    setTempKbType(kbType);
    setMoreVisible(false);
    setEditBasicOpen(true);
  }, [title, desc, kbType]);

  const handleSaveEditBasic = useCallback(() => {
    setTitle(tempTitle);
    setDesc(tempDesc);
    setKbType(tempKbType);
    setEditBasicOpen(false);
  }, [tempTitle, tempDesc, tempKbType]);

  const handleOpenChangeIcon = useCallback(() => {
    setTempIconUrl(selectedIconUrl);
    setMoreVisible(false);
    setChangeIconOpen(true);
  }, [selectedIconUrl]);

  const handleSaveChangeIcon = useCallback(() => {
    setSelectedIconUrl(tempIconUrl);
    setChangeIconOpen(false);
  }, [tempIconUrl]);

  const sheetPopupProps = useMemo(
    () => ({
      fullWidth: true as const,
      sheetNaturalHeight: true as const,
      showHeader: true as const,
      getContainer: popupMount ? () => popupMount : undefined,
      /** 与 k04-merge-fragments 一致：不在 customerPopupContainer 上 padding，避免与标题栏内部留白叠加 */
      containerStyle: {
        ...workbenchSheetPopupContainerStyle(),
      },
      maskStyle: { background: 'rgba(43, 45, 40, 0.4)' },
    }),
    [popupMount],
  );

  /** 与 c04-my-feedback「联系我们」弹窗同源：Upload Popup + 右侧关闭 */
  const filterSheetPopupProps = useMemo(
    () => ({
      ...sheetPopupProps,
      type: 'close' as const,
    }),
    [sheetPopupProps],
  );

  const veinsFilterCount = useMemo(
    () => countVeinsFilterSelections(appliedVeinsFilter),
    [appliedVeinsFilter],
  );
  const veinsFilterActive = veinsFilterCount > 0;

  const dateLocale = useMemo(() => getDateFnsLocale(), []);
  const filterDateDisplayPattern = tCommon('dateFormatFull');

  const formatVeinsFilterDate = useCallback(
    (iso: string) => formatFilterDateIso(iso, filterDateDisplayPattern, dateLocale),
    [filterDateDisplayPattern, dateLocale],
  );

  const openVeinsFilter = useCallback(() => {
    setDraftVeinsFilter(appliedVeinsFilter);
    setFilterDateFocus(null);
    setFilterOpen(true);
  }, [appliedVeinsFilter]);

  const closeVeinsFilter = useCallback(() => {
    setFilterDateFocus(null);
    setFilterOpen(false);
  }, []);

  const openFilterDatePicker = useCallback(
    (field: 'start' | 'end') => {
      const iso = field === 'start' ? draftVeinsFilter.startDate : draftVeinsFilter.endDate;
      setFilterDatePickerDraft(parseFilterDateIso(iso) ?? new Date());
      setFilterDateFocus(field);
    },
    [draftVeinsFilter.startDate, draftVeinsFilter.endDate],
  );

  const closeFilterDatePicker = useCallback(() => {
    setFilterDateFocus(null);
  }, []);

  const onFilterDatePickerCalendarSelect = useCallback((date: Date | undefined) => {
    if (date) setFilterDatePickerDraft(date);
  }, []);

  const handleFilterDateSelect = useCallback((field: 'start' | 'end', date: Date | undefined) => {
    if (!date) return;
    const iso = format(date, 'yyyy-MM-dd');
    setDraftVeinsFilter((prev) => {
      const next: IVeinsFilterState = {
        ...prev,
        lastUsedPreset: null,
        ...(field === 'start' ? { startDate: iso } : { endDate: iso }),
      };
      if (field === 'start') {
        const end = parseFilterDateIso(prev.endDate);
        if (end && date > end) {
          next.endDate = iso;
        }
      }
      return next;
    });
  }, []);

  const confirmFilterDatePicker = useCallback(() => {
    if (!filterDateFocus) return;
    handleFilterDateSelect(filterDateFocus, filterDatePickerDraft);
    setFilterDateFocus(null);
  }, [filterDateFocus, filterDatePickerDraft, handleFilterDateSelect]);

  const onConfirmVeinsFilter = useCallback(() => {
    setAppliedVeinsFilter(draftVeinsFilter);
    setFilterOpen(false);
  }, [draftVeinsFilter]);

  const onClearDraftVeinsFilter = useCallback(() => {
    setFilterDateFocus(null);
    setDraftVeinsFilter(EMPTY_VEINS_FILTER);
  }, []);

  // 模拟片段数据
  const sections = [
    {
      title: '手冲咖啡',
      count: 12,
      snippets: [t('k04DetailSnippet1'), t('k04DetailSnippet2'), t('k04DetailSnippet3')],
    },
    {
      title: '意式咖啡',
      count: 8,
      snippets: [t('k04DetailSnippet4'), t('k04DetailSnippet5')],
    },
  ];

  return (
    <>
      <div ref={setCardContainerEl} className={s.cardContainer}>
        <HojoHeader
          backgroundColor="transparent"
          onBack={() => window.history.back?.()}
          rightContent={
            <div className={s.moreWrap}>
              <HojoCardMorePopover
                open={moreVisible}
                onOpenChange={setMoreVisible}
                triggerAriaLabel={t('k04DetailNavMoreA11y')}
                trigger={<PaIconMore />}
              >
                <HojoCardMorePopoverItem
                  icon={<img src={HOJO_CARD_MORE_K04_UPLOAD_ICON_SRC} alt="" width={24} height={24} />}
                  onClick={(e) => {
                    e.stopPropagation();
                    setMoreVisible(false);
                  }}
                >
                  {t('k04DetailUploadToKb')}
                </HojoCardMorePopoverItem>
                <HojoCardMorePopoverItem
                  icon={<PaIconEdit size={16} />}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenEditBasic();
                  }}
                >
                  {t('k04DetailEditBasic')}
                </HojoCardMorePopoverItem>
                <HojoCardMorePopoverItem
                  icon={<img src={HOJO_CARD_MORE_K04_CHANGE_ICON_SRC} alt="" width={24} height={24} />}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenChangeIcon();
                  }}
                >
                  {t('k04DetailChangeIcon')}
                </HojoCardMorePopoverItem>
                <HojoCardMorePopoverItem
                  icon={<img src={HOJO_CARD_MORE_K04_ARCHIVE_ICON_SRC} alt="" width={24} height={24} />}
                  onClick={(e) => {
                    e.stopPropagation();
                    setMoreVisible(false);
                  }}
                >
                  {t('k04DetailArchive')}
                </HojoCardMorePopoverItem>
                <HojoCardMorePopoverItem
                  danger
                  icon={<img src={HOJO_CARD_MORE_DELETE_ICON_SRC} alt="" width={24} height={24} />}
                  onClick={(e) => {
                    e.stopPropagation();
                    setMoreVisible(false);
                  }}
                >
                  {t('k04DetailDelete')}
                </HojoCardMorePopoverItem>
              </HojoCardMorePopover>
            </div>
          }
        />

        <div className={s.scrollContent}>
          {/* 详情头部 */}
          <div className={s.headerSection}>
            <div className={s.infoRow}>
              <div className={s.coverIcon}>
                <img src={selectedIconUrl} alt="" width={64} height={64} />
              </div>
              <div className={s.infoText}>
                <h1 className={`cnHeadlineMsStrong ${s.title}`}>{title}</h1>
                <div className={s.tagRow}>
                  <span className={`${s.kbTypeTag} ${kbType === 'task' ? s.task : s.topic} cnBodyS`}>
                    {kbType === 'task' ? t('tagTask') : t('tagTheme')}
                  </span>
                  <span className={`${s.statusTag} cnBodyS`}>{t('tagInProgress')}</span>
                </div>
              </div>
            </div>
            <p className={`cnBodyS ${s.desc}`}>{desc}</p>
            <div className={s.metaRow}>
              <span className={`${s.metaItem} cnBodyXs`}>
                <span className={s.metaIcon} aria-hidden="true">
                  ✦
                </span>
                {t('k04DetailAcquiredAt', { time: 'MAR 4 7:44 PM' })}
              </span>
              <span className={`${s.metaItem} cnBodyXs`}>
                <span className={s.metaIcon} aria-hidden="true">
                  ✦
                </span>
                {t('k04DetailUpdatedAt', { time: 'MAR 4 9:44 PM' })}
              </span>
            </div>
            <div className={s.statsRow}>
              <div className={s.statItem}>
                <span className="cnDisplayXxsStrong">45</span>
                <span className="cnBodyS">{t('k04DetailFragmentsCount')}</span>
              </div>
              <div className={s.statItem}>
                <span className="cnDisplayXxsStrong">5</span>
                <span className="cnBodyS">{t('k04DetailVeinsCount')}</span>
              </div>
              <div className={s.statItem}>
                <span className="cnDisplayXxsStrong">95%</span>
                <span className="cnBodyS">{t('k04DetailArchiveRate')}</span>
              </div>
            </div>
          </div>

          <div className={s.pageContent}>
            {/* AI Banners */}
            <div className={s.aiBannerGroup}>
              <div className={`${s.aiBanner} ${s.inverse}`}>
                <div className={s.aiContent}>
                  <img src={`${OSS}/hojo-design/hojo-pa/icons/icon-pa-speak-16-dark.svg`} alt="" width={16} height={16} />
                  <span className="cnBodyS">{t('k04DetailAiBannerUnarchived', { count: 3 })}</span>
                </div>
                <PaIconChevronRight className={s.aiBannerChevronInverse} size={12} />
              </div>
              <div className={s.aiBanner}>
                <div className={s.aiContent}>
                  <img src={`${OSS}/hojo-design/hojo-pa/icons/icon-pa-speak-16.svg`} alt="" width={16} height={16} />
                  <span className="cnBodyS">{t('k04DetailAiBannerMergeRecommendation', { count: 6 })}</span>
                </div>
                <PaIconChevronRight size={12} />
              </div>
            </div>

            <div className={s.veinsSectionHeader} aria-label={t('k04DetailVeinsSectionHeaderAria')}>
              <h2 className={classNames('cnHeadlineXsStrong', s.veinsSectionHeaderTitle)}>{t('k04DetailVeinsSectionTitle')}</h2>
              <div className={s.veinsSectionHeaderFilters}>
                <button
                  type="button"
                  className={classNames(s.veinsFilterBtn, 'cnBodyS', veinsFilterActive && s.veinsFilterBtnFiltered)}
                  aria-label={
                    veinsFilterCount > 0
                      ? t('k04DetailVeinsFilterA11yWithCount', { count: veinsFilterCount })
                      : t('k04DetailVeinsFilter')
                  }
                  aria-haspopup="dialog"
                  aria-expanded={filterOpen}
                  onClick={(e) => {
                    e.stopPropagation();
                    openVeinsFilter();
                  }}
                >
                  <span>
                    {veinsFilterCount > 0
                      ? t('k04DetailVeinsFilterWithCount', { count: veinsFilterCount })
                      : t('k04DetailVeinsFilter')}
                  </span>
                  <span className={s.veinsFilterBtnIcon} aria-hidden />
                </button>
              </div>
            </div>

            {/* 内容板块 */}
            <div className={s.sectionsContainer}>
              {sections.map((section, idx) => (
                <React.Fragment key={idx}>
                  <div className={s.sectionBlock}>
                    <div className={s.sectionHeader}>
                      <div className={s.sectionTitle}>
                        <img src={`${OSS}/hojo-design/hojo-pa/icons/icon-pa-tag.svg`} alt="" width={16} height={16} />
                        <h2 className="cnHeadlineXsStrong">{section.title}</h2>
                      </div>
                      <div className={s.sectionCount}>
                        <span className="cnBodyS">{t('k04DetailSectionFragmentsCount', { count: section.count })}</span>
                        <PaIconChevronRight className={s.sectionCountChevron} size={12} />
                      </div>
                    </div>
                    <div className={s.chipList}>
                      {section.snippets.map((snippet, sIdx) => (
                        <div key={sIdx} className={s.chipCard}>
                          <span className={`${s.chipCardText} cnBodyS`}>{snippet}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {idx < sections.length - 1 && <div className={s.sectionDivider} />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 编辑基本信息弹窗：HojoPopup 左关闭 + 中标题 + 右保存（closePosition="left" + rightElement） */}
      <HojoPopup
        {...sheetPopupProps}
        className={classNames(s.detailSheetPopupFont, s.detailSheetHojoPopupBody)}
        visible={editBasicOpen}
        onClose={() => setEditBasicOpen(false)}
        title={t('k04DetailEditBasicPopupTitle')}
        closePosition="left"
        rightElement={
          <button type="button" className={classNames(s.sheetPopupAction, 'cnBodyM')} onClick={handleSaveEditBasic}>
            {t('k04DetailEditBasicSave')}
          </button>
        }
      >
        <div className={s.sheetPopupBody}>
          <div className={s.editForm}>
            <div className={s.field}>
              <label className="cnHeadlineXsStrong">{t('k04DetailEditBasicFieldName')}</label>
              <input className="cnBodyM" value={tempTitle} onChange={(e) => setTempTitle(e.target.value)} />
            </div>
            <div className={s.field}>
              <label className="cnHeadlineXsStrong">{t('k04DetailEditBasicFieldIntro')}</label>
              <textarea
                ref={textareaRef}
                className="cnBodyM"
                rows={1}
                value={tempDesc}
                onChange={(e) => {
                setTempDesc(e.target.value);
                adjustTextareaHeight();
              }}
              />
            </div>
            <div className={s.field}>
              <label className="cnHeadlineXsStrong">{t('k04DetailEditBasicFieldType')}</label>
              <div className={s.typeRow}>
                <button
                  className={`${s.typeBtn} ${tempKbType === 'task' ? s.active : ''} cnBodyM`}
                  onClick={() => setTempKbType('task')}
                >
                  {t('tagTask')}
                </button>
                <button
                  className={`${s.typeBtn} ${tempKbType === 'topic' ? s.active : ''} cnBodyM`}
                  onClick={() => setTempKbType('topic')}
                >
                  {t('tagTheme')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </HojoPopup>

      {/* 更换图标弹窗 */}
      <HojoPopup
        {...sheetPopupProps}
        className={classNames(s.detailSheetPopupFont, s.detailSheetHojoPopupBody)}
        visible={changeIconOpen}
        onClose={() => setChangeIconOpen(false)}
        title={t('k04DetailChangeIconPopupTitle')}
        closePosition="left"
        rightElement={
          <button type="button" className={classNames(s.sheetPopupAction, 'cnBodyM')} onClick={handleSaveChangeIcon}>
            {t('k04DetailEditBasicSave')}
          </button>
        }
      >
        <div className={s.sheetPopupBody}>
          <div className={s.iconGrid}>
            {KNOWLEDGE_CHANGE_ICON_LIST.map((icon) => (
              <div
                key={icon.id}
                className={`${s.iconCell} ${tempIconUrl === icon.url ? s.active : ''}`}
                onClick={() => setTempIconUrl(icon.url)}
              >
                <img src={icon.url} alt="" width={30} height={30} />
              </div>
            ))}
          </div>
        </div>
      </HojoPopup>

      {/* 全部筛选：壳层复用 c04-my-feedback 联系我们 HojoPopup */}
      <HojoPopup
        {...filterSheetPopupProps}
        visible={filterOpen}
        onClose={closeVeinsFilter}
        title={t('k04DetailFilterPopupTitle')}
        className={classNames(s.detailSheetPopupFont, s.filterSheetHojoPopupBody)}
        closeButtonClassName={s.closeBtnSurface}
      >
        <div className={s.filterSheetScroll}>
          <section className={s.filterSection} aria-labelledby="k04-filter-knowledge-heading">
            <h3 id="k04-filter-knowledge-heading" className={classNames(s.filterSectionTitle, 'cnHeadlineXsStrong')}>
              {t('k04FieldKnowledgeAttr')}
            </h3>
            <div
              className={classNames(s.filterTagGrid, s.filterTagGridCols2)}
              role="group"
              aria-label={t('k04FieldKnowledgeAttr')}
            >
              {KNOWLEDGE_ATTR_KEYS.map((key) => {
                const active = draftVeinsFilter.knowledgeAttrs.includes(key);
                return (
                  <button
                    key={key}
                    type="button"
                    className={classNames(s.filterTag, 'cnBodyS', active && s.filterTagActive)}
                    aria-pressed={active}
                    onClick={() =>
                      setDraftVeinsFilter((prev) => ({
                        ...prev,
                        knowledgeAttrs: toggleListItem(prev.knowledgeAttrs, key),
                      }))}
                  >
                    {t(KNOWLEDGE_ATTR_I18N[key])}
                  </button>
                );
              })}
            </div>
          </section>

          <section className={s.filterSection} aria-labelledby="k04-filter-cognitive-heading">
            <h3 id="k04-filter-cognitive-heading" className={classNames(s.filterSectionTitle, 'cnHeadlineXsStrong')}>
              {t('k04FieldCognitiveAttr')}
            </h3>
            <div
              className={classNames(s.filterTagGrid, s.filterTagGridCols2)}
              role="group"
              aria-label={t('k04FieldCognitiveAttr')}
            >
              {COGNITIVE_ATTR_KEYS.map((key) => {
                const active = draftVeinsFilter.cognitiveAttrs.includes(key);
                return (
                  <button
                    key={key}
                    type="button"
                    className={classNames(s.filterTag, 'cnBodyS', active && s.filterTagActive)}
                    aria-pressed={active}
                    onClick={() =>
                      setDraftVeinsFilter((prev) => ({
                        ...prev,
                        cognitiveAttrs: toggleListItem(prev.cognitiveAttrs, key),
                      }))}
                  >
                    {t(COGNITIVE_ATTR_I18N[key])}
                  </button>
                );
              })}
            </div>
          </section>

          <section className={s.filterSection} aria-labelledby="k04-filter-lastused-heading">
            <h3 id="k04-filter-lastused-heading" className={classNames(s.filterSectionTitle, 'cnHeadlineXsStrong')}>
              {t('k04DetailFilterLastUsedTitle')}
            </h3>
            <div
              className={classNames(s.filterTagGrid, s.filterTagGridCols3)}
              role="group"
              aria-label={t('k04DetailFilterLastUsedTitle')}
            >
              {LAST_USED_PRESET_KEYS.map((key) => {
                const active = draftVeinsFilter.lastUsedPreset === key;
                return (
                  <button
                    key={key}
                    type="button"
                    className={classNames(s.filterTag, 'cnBodyS', active && s.filterTagActive)}
                    aria-pressed={active}
                    onClick={() => {
                      setFilterDateFocus(null);
                      setDraftVeinsFilter((prev) => ({
                        ...prev,
                        lastUsedPreset: prev.lastUsedPreset === key ? null : key,
                        startDate: '',
                        endDate: '',
                      }));
                    }}
                  >
                    {t(LAST_USED_PRESET_I18N[key])}
                  </button>
                );
              })}
            </div>
            <div className={s.filterDateRow}>
              <button
                type="button"
                className={classNames(
                  s.filterDateInput,
                  'cnBodyS',
                  draftVeinsFilter.startDate.trim() ? s.filterDateInputFilled : s.filterDateInputPlaceholder,
                  filterDateFocus === 'start' && s.filterDateInputFocused,
                )}
                aria-label={t('k04DetailFilterStartTime')}
                aria-expanded={filterDateFocus === 'start'}
                onClick={() => openFilterDatePicker('start')}
              >
                {draftVeinsFilter.startDate.trim()
                  ? formatVeinsFilterDate(draftVeinsFilter.startDate)
                  : t('k04DetailFilterStartTime')}
              </button>
              <span className={classNames(s.filterDateDash, 'cnBodyS')} aria-hidden>
                -
              </span>
              <button
                type="button"
                className={classNames(
                  s.filterDateInput,
                  'cnBodyS',
                  draftVeinsFilter.endDate.trim() ? s.filterDateInputFilled : s.filterDateInputPlaceholder,
                  filterDateFocus === 'end' && s.filterDateInputFocused,
                )}
                aria-label={t('k04DetailFilterEndTime')}
                aria-expanded={filterDateFocus === 'end'}
                onClick={() => openFilterDatePicker('end')}
              >
                {draftVeinsFilter.endDate.trim()
                  ? formatVeinsFilterDate(draftVeinsFilter.endDate)
                  : t('k04DetailFilterEndTime')}
              </button>
            </div>
          </section>

          <div className={s.filterFooter}>
            <button
              type="button"
              className={classNames(s.filterFooterBtn, s.filterFooterBtnClear, 'cnHeadlineMs')}
              onClick={onClearDraftVeinsFilter}
            >
              {t('k04DetailFilterClear')}
            </button>
            <button
              type="button"
              className={classNames(s.filterFooterBtn, s.filterFooterBtnConfirm, 'cnHeadlineMs')}
              onClick={onConfirmVeinsFilter}
            >
              {t('k04DetailFilterConfirm')}
            </button>
          </div>
        </div>
      </HojoPopup>

      {/* 日期选择：壳层与全部筛选弹窗一致（标题栏右侧关闭 + 底部确定） */}
      <HojoPopup
        {...filterSheetPopupProps}
        visible={filterDateFocus !== null}
        onClose={closeFilterDatePicker}
        title={filterDateFocus === 'start' ? t('k04DetailFilterStartTime') : t('k04DetailFilterEndTime')}
        className={classNames(s.detailSheetPopupFont, s.filterSheetHojoPopupBody)}
        closeButtonClassName={s.closeBtnSurface}
      >
        <div className={s.filterSheetScroll}>
          <div className={s.filterDatePickerBody}>
            <HojoCalendarMonth
              value={filterDatePickerDraft}
              onSelect={onFilterDatePickerCalendarSelect}
              enableYearMonthPicker
              disabledDate={(date) => {
                if (filterDateFocus !== 'end') return false;
                const startIso = draftVeinsFilter.startDate.trim();
                if (!startIso) return false;
                const start = parseFilterDateIso(startIso);
                return start ? date < start : false;
              }}
            />
          </div>
          <div className={s.filterFooter}>
            <button
              type="button"
              className={classNames(s.filterFooterBtn, s.filterFooterBtnConfirm, 'cnHeadlineMs')}
              onClick={confirmFilterDatePicker}
            >
              {t('k04DetailFilterConfirm')}
            </button>
          </div>
        </div>
      </HojoPopup>
    </>
  );
}
