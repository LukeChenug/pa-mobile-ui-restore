import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Modal, Segmented, message } from 'antd';
import {
  PA_SYSTEM_ICON_LIBRARY_ENTRIES,
  PA_SYSTEM_TWO_TONE_ICON_LIBRARY_ENTRIES,
  PA_BUSINESS_ICON_LIBRARY_ENTRIES,
  PA_BUSINESS_LOGO_ICON_LIBRARY_ENTRIES,
} from './registry';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import HojoButton from '@/components/ui/HojoButton';
import { MOTION_LIBRARY_ITEMS, MotionLottieTile } from './motion-tiles';
import IconIntakeUploader from './IconIntakeUploader';
import IconPreviewModal, { type IPreviewIcon } from './IconPreviewModal';
import { matchesIconLibrarySearch } from './icon-search';
import { ICON_LIBRARY_COPY as COPY } from './copy';
import { UiComponentDocPage } from '../_shared';
import s from './index.module.less';

const UPLOAD_ICON_URL = '/assets/pa/icon/system/system-upload-alt.svg';

export function pageConfig() {
  return {
    title: COPY.pageTitle,
  };
}

type IconTabKey = 'system' | 'business' | 'illust' | 'motion';
type SystemSubTabKey = 'mono' | 'twoTone';

const ICON_TAB_KEYS: readonly IconTabKey[] = ['system', 'business', 'illust', 'motion'];

const categorySectionId = (key: IconTabKey) => `icon-category-${key}`;

const ILLUST_ITEMS = [
  { id: 'illust-chat', label: 'Chat', file: 'illust-chat.svg' },
  { id: 'illust-voice-message', label: 'Voice Message', file: 'illust-voice-message.svg' },
  { id: 'illust-topic', label: 'Topic', file: 'illust-topic.svg' },
  { id: 'illust-gift', label: 'Gift', file: 'illust-gift.svg' },
  { id: 'illust-lock-message', label: 'Lock Message', file: 'illust-lock-message.svg' },
  { id: 'illust-email', label: 'Email', file: 'illust-email.svg' },
  { id: 'illust-cloud-upload', label: 'Cloud Upload', file: 'illust-cloud-upload.svg' },
  { id: 'illust-cloud-error', label: 'Cloud Error', file: 'illust-cloud-error.svg' },
  { id: 'illust-document', label: 'Document', file: 'illust-document.svg' },
  { id: 'illust-layout', label: 'Layout', file: 'illust-layout.svg' },
  { id: 'illust-cloud-sync', label: 'Cloud Sync', file: 'illust-cloud-sync.svg' },
  { id: 'illust-bill', label: 'Bill', file: 'illust-bill.svg' },
  { id: 'illust-task-done', label: 'Task Done', file: 'illust-task-done.svg' },
  { id: 'illust-folder', label: 'Folder', file: 'illust-folder.svg' },
  { id: 'illust-voice-message-gray', label: 'Voice Message (Gray)', file: 'illust-voice-message-gray.svg' },
  { id: 'illust-chat-gray', label: 'Chat (Gray)', file: 'illust-chat-gray.svg' },
  { id: 'illust-music-agent', label: 'Music Agent', file: 'illust-music-agent.svg' },
  { id: 'illust-error', label: 'Error', file: 'illust-error.svg' },
  { id: 'illust-search', label: 'Search', file: 'illust-search.svg' },
  { id: 'illust-points-error', label: 'Points Error', file: 'illust-points-error.svg' },
  { id: 'illust-points-gray', label: 'Points Gray', file: 'illust-points-gray.svg' },
  { id: 'illust-success', label: 'Success', file: 'illust-success.svg' },
  { id: 'illust-deleted', label: 'Deleted', file: 'illust-deleted.svg' },
  { id: 'illust-login-confirm', label: 'Login Confirm', file: 'illust-login-confirm.svg' },
  { id: 'illust-login-failed', label: 'Login Failed', file: 'illust-login-failed.svg' },
];

const SYSTEM_MONO_TOTAL = PA_SYSTEM_ICON_LIBRARY_ENTRIES.length;
const SYSTEM_TWO_TONE_TOTAL = PA_SYSTEM_TWO_TONE_ICON_LIBRARY_ENTRIES.length;
const BUSINESS_ICONS_TOTAL = PA_BUSINESS_ICON_LIBRARY_ENTRIES.length;
const BUSINESS_LOGO_TOTAL = PA_BUSINESS_LOGO_ICON_LIBRARY_ENTRIES.length;

const TAB_TOTALS: Record<IconTabKey, number> = {
  system: SYSTEM_MONO_TOTAL + SYSTEM_TWO_TONE_TOTAL,
  business: BUSINESS_ICONS_TOTAL + BUSINESS_LOGO_TOTAL,
  illust: ILLUST_ITEMS.length,
  motion: MOTION_LIBRARY_ITEMS.length,
};

const CATALOG_TOTAL = Object.values(TAB_TOTALS).reduce((sum, n) => sum + n, 0);

const sortByAssetFile = <T extends { libraryAssetPath: string }>(entries: readonly T[]) =>
  [...entries].sort((a, b) => a.libraryAssetPath.localeCompare(b.libraryAssetPath));

const USAGE_SYSTEM_CODE = `import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';

<HojoRemoteSvgIcon
  url="/assets/pa/icon/system/system-copy-fill.svg"
  color="var(--icon-primary)"
  style={{ fontSize: 24 }}
/>`;

const USAGE_BUSINESS_CODE = `import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';

<HojoRemoteSvgIcon
  url="/assets/pa/icon/business/business-add-voice.svg"
  style={{ fontSize: 24 }}
/>`;

const USAGE_MOTION_CODE = `// Lottie JSON 路径示例
'/assets/pa/motion/motion-ai-loading.json'`;

const IconLibraryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<IconTabKey>('system');
  const [systemSubTab, setSystemSubTab] = useState<SystemSubTabKey>('mono');
  const [usageExpanded, setUsageExpanded] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [previewIcon, setPreviewIcon] = useState<IPreviewIcon | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const scrollSpyLockRef = useRef(false);
  const isSearching = searchQuery.trim().length > 0;

  const systemIcons = useMemo(() => {
    const sorted = sortByAssetFile(PA_SYSTEM_ICON_LIBRARY_ENTRIES);
    return sorted.filter(({ id, label, libraryAssetPath }) =>
      matchesIconLibrarySearch(searchQuery, [id, label, libraryAssetPath]),
    );
  }, [searchQuery]);

  const systemTwoToneIcons = useMemo(() => {
    const sorted = sortByAssetFile(PA_SYSTEM_TWO_TONE_ICON_LIBRARY_ENTRIES);
    return sorted.filter(({ id, label, libraryAssetPath }) =>
      matchesIconLibrarySearch(searchQuery, [id, label, libraryAssetPath]),
    );
  }, [searchQuery]);

  const businessIcons = useMemo(() => {
    const sorted = sortByAssetFile(PA_BUSINESS_ICON_LIBRARY_ENTRIES);
    return sorted.filter(({ id, label, libraryAssetPath }) =>
      matchesIconLibrarySearch(searchQuery, [id, label, libraryAssetPath]),
    );
  }, [searchQuery]);

  const logoIcons = useMemo(() => {
    const sorted = sortByAssetFile(PA_BUSINESS_LOGO_ICON_LIBRARY_ENTRIES);
    return sorted.filter(({ id, label, libraryAssetPath }) =>
      matchesIconLibrarySearch(searchQuery, [id, label, libraryAssetPath]),
    );
  }, [searchQuery]);

  const illustItems = useMemo(
    () =>
      ILLUST_ITEMS.filter(({ id, label, file }) =>
        matchesIconLibrarySearch(searchQuery, [id, label, file]),
      ),
    [searchQuery],
  );

  const motionItems = useMemo(
    () =>
      MOTION_LIBRARY_ITEMS.filter(({ id, label, lottiePath }) =>
        matchesIconLibrarySearch(searchQuery, [id, label, lottiePath]),
      ),
    [searchQuery],
  );

  const itemsByTab: Record<IconTabKey, unknown[]> = useMemo(
    () => ({
      system: [...systemIcons, ...systemTwoToneIcons],
      business: [...businessIcons, ...logoIcons],
      illust: illustItems,
      motion: motionItems,
    }),
    [systemIcons, systemTwoToneIcons, businessIcons, logoIcons, illustItems, motionItems],
  );

  const shownCount = useMemo(
    () => ICON_TAB_KEYS.reduce((sum, key) => sum + itemsByTab[key].length, 0),
    [itemsByTab],
  );

  const visibleTabs = useMemo(
    () => (isSearching ? ICON_TAB_KEYS.filter((key) => itemsByTab[key].length > 0) : ICON_TAB_KEYS),
    [isSearching, itemsByTab],
  );

  const tierCountLabel = (key: IconTabKey) => {
    const shown = itemsByTab[key].length;
    const total = TAB_TOTALS[key];
    return isSearching ? `${shown} / ${total}` : String(total);
  };

  const subCategoryCountLabel = (shown: number, total: number) =>
    isSearching ? `${shown} / ${total}` : String(total);

  const systemSubSegmentOptions = useMemo(
    () =>
      (['mono', 'twoTone'] as const).map((key) => ({
        value: key,
        label: (
          <span className={s.segmentLabel}>
            <span className="cnBodyMTight">{COPY.systemSubTab[key]}</span>
            <span className={`cnBodyS ${s.segmentCount}`}>
              ({key === 'mono' ? SYSTEM_MONO_TOTAL : SYSTEM_TWO_TONE_TOTAL})
            </span>
          </span>
        ),
      })),
    [],
  );

  const segmentOptions = useMemo(
    () =>
      ICON_TAB_KEYS.map((key) => ({
        value: key,
        label: (
          <span className={s.segmentLabel}>
            <span className="cnBodyMTight">{COPY.tab[key]}</span>
            <span className={`cnBodyS ${s.segmentCount}`}>({TAB_TOTALS[key]})</span>
          </span>
        ),
      })),
    [],
  );

  const scrollToCategory = useCallback((key: IconTabKey) => {
    const el = document.getElementById(categorySectionId(key));
    if (!el) return;
    scrollSpyLockRef.current = true;
    setActiveTab(key);
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      scrollSpyLockRef.current = false;
    }, 600);
  }, []);

  useEffect(() => {
    const sections = ICON_TAB_KEYS.map((key) => document.getElementById(categorySectionId(key))).filter(
      (node): node is HTMLElement => Boolean(node),
    );
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (scrollSpyLockRef.current) return;
        const intersecting = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = intersecting[0];
        if (!top) return;
        const key = top.target.id.replace('icon-category-', '') as IconTabKey;
        setActiveTab(key);
      },
      { rootMargin: '-96px 0px -55% 0px', threshold: [0, 0.15, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [visibleTabs.length, isSearching]);

  const renderCategoryEmpty = () => (
    <p className={`cnBodyM ${s.categoryEmpty}`}>{COPY.searchNoResults}</p>
  );

  return (
    <UiComponentDocPage
      title={COPY.pageTitle}
      description={COPY.heroDesc}
      headerActions={
        process.env.NODE_ENV === 'development' ? (
          <HojoButton size="large" className={s.uploadBtn} onClick={() => setUploadOpen(true)}>
            <span className={s.uploadBtnContent}>
              <HojoRemoteSvgIcon
                url={UPLOAD_ICON_URL}
                color="var(--icon-inverse)"
                style={{ fontSize: 18 }}
              />
              {COPY.uploadAction}
            </span>
          </HojoButton>
        ) : undefined
      }
    >
      <section className={s.docSection} id="how-to-use">
        <button
          type="button"
          className={s.sectionToggle}
          onClick={() => setUsageExpanded((prev) => !prev)}
          aria-expanded={usageExpanded}
          aria-controls="usage-panel"
        >
          <h2 className={`cnHeadlineMsStrong ${s.sectionTitleInline}`}>{COPY.usageSectionTitle}</h2>
          <span className={s.sectionChevron} data-expanded={usageExpanded} aria-hidden />
        </button>

        {usageExpanded ? (
          <div className={s.usageBody} id="usage-panel">
            <p className={`cnBodyM ${s.sectionLead}`}>{COPY.usageIntro}</p>

            <div className={s.usageBlock}>
              <h3 className={`cnHeadlineXsStrong ${s.usageSubtitle}`}>{COPY.usageSystemExampleTitle}</h3>
              <pre className={s.codeBlock}>
                <code>{USAGE_SYSTEM_CODE}</code>
              </pre>
            </div>

            <div className={s.usageBlock}>
              <h3 className={`cnHeadlineXsStrong ${s.usageSubtitle}`}>{COPY.usageBusinessExampleTitle}</h3>
              <pre className={s.codeBlock}>
                <code>{USAGE_BUSINESS_CODE}</code>
              </pre>
            </div>

            <div className={s.usageBlock}>
              <h3 className={`cnHeadlineXsStrong ${s.usageSubtitle}`}>{COPY.usageMotionExampleTitle}</h3>
              <pre className={s.codeBlock}>
                <code>{USAGE_MOTION_CODE}</code>
              </pre>
            </div>

            <p className={`cnBodyS ${s.usageHint}`}>{COPY.usageClickHint}</p>
          </div>
        ) : null}
      </section>

      <section className={s.docSection} id="list-of-icons">
        <div className={s.categoryToolbar}>
          <Segmented
            className={s.categorySegmented}
            value={activeTab}
            options={segmentOptions}
            onChange={(value) => scrollToCategory(value as IconTabKey)}
            aria-label={COPY.categoryNavAria}
          />
          <div className={s.searchWrap}>
            <div className={s.searchBar}>
              <input
                type="search"
                className={`cnBodyM ${s.searchInput}`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={COPY.searchPlaceholder}
                aria-label={COPY.searchPlaceholder}
              />
              {isSearching ? (
                <button
                  type="button"
                  className={s.searchClear}
                  onClick={() => setSearchQuery('')}
                  aria-label={COPY.searchClearAria}
                >
                  ×
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {isSearching ? (
          <p className={`cnBodyS ${s.searchSummary}`}>
            {COPY.searchSummary(shownCount, CATALOG_TOTAL)}
          </p>
        ) : null}

        {isSearching && shownCount === 0 ? (
          <p className={`cnBodyM ${s.searchEmpty}`}>{COPY.searchNoResults}</p>
        ) : null}

        {visibleTabs.includes('system') ? (
          <section className={s.categorySection} id={categorySectionId('system')}>
            <div className={s.categoryTitleRow}>
              <h2 className={`cnHeadlineMsStrong ${s.categoryTitle}`}>
                {COPY.tab.system} ({tierCountLabel('system')})
              </h2>
              <Segmented
                className={s.systemSubSegmented}
                value={systemSubTab}
                options={systemSubSegmentOptions}
                onChange={(value) => setSystemSubTab(value as SystemSubTabKey)}
              />
            </div>
            {systemSubTab === 'mono' ? (
              systemIcons.length === 0 ? (
                renderCategoryEmpty()
              ) : (
                <div className={s.grid}>
                  {systemIcons.map(({ id, label, libraryAssetPath }) => {
                    const svgPath = `/assets/pa/icon/system/${libraryAssetPath.split('/').pop()}`;
                    const fileName = svgPath.split('/').pop();
                    return (
                      <button
                        key={id}
                        type="button"
                        className={s.cell}
                        onClick={() =>
                          setPreviewIcon({
                            category: 'system',
                            assetDir: 'system',
                            prefix: 'system-',
                            fileName: libraryAssetPath,
                            id,
                            label,
                            allowColor: true,
                            previewSize: 56,
                          })
                        }
                        title={`${id} · ${svgPath}`}
                      >
                        <span className={s.preview}>
                          <HojoRemoteSvgIcon url={svgPath} style={{ fontSize: 24 }} color="var(--icon-primary)" />
                        </span>
                        <span className={s.textInfo}>
                          <span className={`cnBodyMTight ${s.semanticName}`}>{label}</span>
                          <span className={`cnBodyS ${s.componentName}`}>{fileName}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              )
            ) : systemTwoToneIcons.length === 0 ? (
              renderCategoryEmpty()
            ) : (
              <div className={s.grid}>
                {systemTwoToneIcons.map(({ id, label, libraryAssetPath }) => {
                  const svgPath = `/assets/pa/icon/system/${libraryAssetPath.split('/').pop()}`;
                  const fileName = svgPath.split('/').pop();
                  return (
                    <button
                      key={id}
                      type="button"
                      className={s.cell}
                      onClick={() =>
                        setPreviewIcon({
                          category: 'system',
                          assetDir: 'system',
                          prefix: 'system-',
                          fileName: libraryAssetPath,
                          id,
                          label,
                          allowColor: false,
                          previewSize: 56,
                        })
                      }
                      title={`${id} · ${svgPath}`}
                    >
                      <span className={`${s.preview} ${s.previewTwoTone}`}>
                        <img src={svgPath} alt="" width={24} height={24} />
                      </span>
                      <span className={s.textInfo}>
                        <span className={`cnBodyMTight ${s.semanticName}`}>{label}</span>
                        <span className={`cnBodyS ${s.componentName}`}>{fileName}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        ) : null}

        {visibleTabs.includes('business') ? (
          <section className={s.categorySection} id={categorySectionId('business')}>
            <h2 className={`cnHeadlineMsStrong ${s.categoryTitle}`}>
              {COPY.tab.business} ({tierCountLabel('business')})
            </h2>

            {!isSearching || businessIcons.length > 0 ? (
              <div className={s.subCategoryBlock}>
                <h3 className={`cnHeadlineXsStrong ${s.subCategoryTitle}`}>
                  {COPY.businessSubTab.icons} ({subCategoryCountLabel(businessIcons.length, BUSINESS_ICONS_TOTAL)})
                </h3>
                {businessIcons.length === 0 ? (
                  renderCategoryEmpty()
                ) : (
                  <div className={s.grid}>
                    {businessIcons.map(({ id, label, libraryAssetPath }) => {
                      const svgPath = `/assets/pa/icon/business/${libraryAssetPath.split('/').pop()}`;
                      const fileName = svgPath.split('/').pop();
                      return (
                        <button
                          key={id}
                          type="button"
                          className={s.cell}
                          onClick={() =>
                            setPreviewIcon({
                              category: 'business',
                              assetDir: 'business',
                              prefix: 'business-',
                              fileName: libraryAssetPath,
                              id,
                              label,
                              allowColor: false,
                              previewSize: 56,
                            })
                          }
                          title={`${id} · ${svgPath}`}
                        >
                          <span className={s.preview}>
                            <HojoRemoteSvgIcon url={svgPath} style={{ fontSize: 24 }} />
                          </span>
                          <span className={s.textInfo}>
                            <span className={`cnBodyMTight ${s.semanticName}`}>{label}</span>
                            <span className={`cnBodyS ${s.componentName}`}>{fileName}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : null}

            {!isSearching || logoIcons.length > 0 ? (
              <div className={s.subCategoryBlock}>
                <h3 className={`cnHeadlineXsStrong ${s.subCategoryTitle}`}>
                  {COPY.businessSubTab.logo} ({subCategoryCountLabel(logoIcons.length, BUSINESS_LOGO_TOTAL)})
                </h3>
                {logoIcons.length === 0 ? (
                  renderCategoryEmpty()
                ) : (
                  <div className={s.grid}>
                    {logoIcons.map(({ id, label, libraryAssetPath }) => {
                      const svgPath = `/assets/pa/icon/business/${libraryAssetPath.split('/').pop()}`;
                      const fileName = svgPath.split('/').pop();
                      return (
                        <button
                          key={id}
                          type="button"
                          className={s.cell}
                          onClick={() =>
                            setPreviewIcon({
                              category: 'logo',
                              assetDir: 'business',
                              prefix: 'business-logo-',
                              fileName: libraryAssetPath,
                              id,
                              label,
                              allowColor: false,
                              previewSize: 64,
                            })
                          }
                          title={`${id} · ${svgPath}`}
                        >
                          <span className={s.preview}>
                            <HojoRemoteSvgIcon url={svgPath} style={{ fontSize: 32 }} />
                          </span>
                          <span className={s.textInfo}>
                            <span className={`cnBodyMTight ${s.semanticName}`}>{label}</span>
                            <span className={`cnBodyS ${s.componentName}`}>{fileName}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : null}
          </section>
        ) : null}

        {visibleTabs.includes('illust') ? (
          <section className={s.categorySection} id={categorySectionId('illust')}>
            <h2 className={`cnHeadlineMsStrong ${s.categoryTitle}`}>
              {COPY.tab.illust} ({tierCountLabel('illust')})
            </h2>
            {illustItems.length === 0 ? (
              renderCategoryEmpty()
            ) : (
              <div className={s.grid}>
                {illustItems.map(({ id, label, file }) => {
                  const svgPath = `/assets/pa/icon/illust/${file}`;
                  return (
                    <button
                      key={id}
                      type="button"
                      className={s.cell}
                      onClick={() =>
                        setPreviewIcon({
                          category: 'illust',
                          assetDir: 'illust',
                          prefix: 'illust-',
                          fileName: file,
                          id,
                          label,
                          allowColor: false,
                          previewSize: 72,
                        })
                      }
                      title={`${id} · ${svgPath}`}
                    >
                      <span className={s.preview}>
                        <HojoRemoteSvgIcon url={svgPath} style={{ fontSize: 48 }} />
                      </span>
                      <span className={s.textInfo}>
                        <span className={`cnBodyMTight ${s.semanticName}`}>{label}</span>
                        <span className={`cnBodyS ${s.componentName}`}>{file}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        ) : null}

        {visibleTabs.includes('motion') ? (
          <section className={s.categorySection} id={categorySectionId('motion')}>
            <h2 className={`cnHeadlineMsStrong ${s.categoryTitle}`}>
              {COPY.tab.motion} ({tierCountLabel('motion')})
            </h2>
            {motionItems.length === 0 ? (
              renderCategoryEmpty()
            ) : (
              <div className={s.grid}>
                {motionItems.map((item) => (
                  <MotionLottieTile
                    key={item.id}
                    item={item}
                    onPreview={(motionItem) => {
                      const fileName = motionItem.lottiePath.split('/').pop() ?? motionItem.lottiePath;
                      setPreviewIcon({
                        category: 'motion',
                        prefix: 'motion-',
                        fileName,
                        id: motionItem.id,
                        label: motionItem.label,
                        allowColor: false,
                        previewSize: 72,
                        lottiePath: motionItem.lottiePath,
                      });
                    }}
                  />
                ))}
              </div>
            )}
          </section>
        ) : null}
      </section>

      {process.env.NODE_ENV === 'development' ? (
        <Modal
          title={COPY.uploadModalTitle}
          open={uploadOpen}
          onCancel={() => setUploadOpen(false)}
          footer={null}
          destroyOnClose
          centered
          width={480}
        >
          <IconIntakeUploader embedded />
        </Modal>
      ) : null}

      <IconPreviewModal
        icon={previewIcon}
        onClose={() => setPreviewIcon(null)}
        onRenamed={() => setPreviewIcon(null)}
      />
    </UiComponentDocPage>
  );
};

export default IconLibraryPage;
