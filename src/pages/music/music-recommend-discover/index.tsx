import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import { history } from 'ice';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoPopup from '@/components/ui/HojoPopup';
import HojoCardMorePopover, {
  HOJO_CARD_MORE_DELETE_ICON_SRC,
  HojoCardMorePopoverItem,
} from '@/components/ui/HojoCardMorePopover';
import { PaIconMore } from '@/components/ui/pa-icons';
import { workbenchSheetPopupContainerStyle } from '@/pages/meeting/voiceprint-popup-container-style';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const OSS = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design';
const MUSIC = `${OSS}/music`;
const PA_ICONS = `${OSS}/hojo-pa/icons`;

const ICON_FAV = `${PA_ICONS}/icon-pa-music-fav.svg`;
const ICON_LIST = `${PA_ICONS}/icon-pa-list.svg`;
const ICON_EDIT = `${PA_ICONS}/icon-pa-edit.svg`;
const ICON_UNFAV = `${PA_ICONS}/pa-icon-system-like-actve.svg`;

type TMainTab = 'discover' | 'collection';
type TActivePopup = 'sort' | 'edit' | null;
type TSortOption = 'recent' | 'name' | 'created';

interface IPlaylistTile {
  id: string;
  title: string;
  caption: string;
  cover: string;
  navigable?: boolean;
}

interface IRoamTrack {
  id: string;
  title: string;
  artist: string;
  cover: string;
  liked?: boolean;
}

interface ICollectionPlaylist {
  id: string;
  metaKey: 'm01PlaylistVlogMeta1' | 'm01PlaylistVlogMeta2';
  cover: string;
  menu: 'editDelete' | 'unfavorite';
}

const PLAYLIST_TILES: IPlaylistTile[] = [
  {
    id: 'sport',
    title: '运动燃脂',
    caption: '从《Eye of the Tiger》开始，踩准节拍，彻底燃动。',
    cover: `${MUSIC}/music_cover_list_06.png`,
    navigable: true,
  },
  {
    id: 'focus',
    title: '深度专注',
    caption: '从《Weightless》开始，屏蔽外界干扰，一键进入心流。',
    cover: `${MUSIC}/s35067647.jpg`,
  },
  {
    id: 'stop',
    title: 'Stop Making Sense',
    caption: 'Lorde ·《Take Me to the River》。A24 Music 致敬精选。',
    cover: `${MUSIC}/music_cover_list_10.png`,
  },
  {
    id: 'commute',
    title: '城市通勤',
    caption: '从《Yellow》开始，隔绝在耳机外，通勤也有仪式感。',
    cover: `${MUSIC}/music_cover_list_08.png`,
  },
];

const ROAM_PAGES: IRoamTrack[][] = [
  [
    { id: 'r0-0', title: 'Starting Over', artist: 'Niykee Heaton', cover: `${MUSIC}/music_cover_list_09.png` },
    { id: 'r0-1', title: 'Take Me to the River', artist: 'Lorde · A24 Music', cover: `${MUSIC}/music_cover_list_10.png` },
    { id: 'r0-2', title: 'Weightless', artist: 'Marconi Union', cover: `${MUSIC}/s35067647.jpg` },
    { id: 'r0-3', title: 'Yellow', artist: 'Coldplay', cover: `${MUSIC}/music_cover_list_06.png`, liked: true },
    { id: 'r0-4', title: 'Here Comes The Sun', artist: 'The Beatles', cover: `${MUSIC}/music_cover_list_08.png` },
  ],
  [
    { id: 'r1-0', title: 'Blinding Lights', artist: 'The Weeknd', cover: `${MUSIC}/music_cover_list_06.png` },
    { id: 'r1-1', title: 'As It Was', artist: 'Harry Styles', cover: `${MUSIC}/music_cover_list_07.png` },
    { id: 'r1-2', title: 'Anti-Hero', artist: 'Taylor Swift', cover: `${MUSIC}/music_cover_list_08.png` },
    { id: 'r1-3', title: 'Heat Waves', artist: 'Glass Animals', cover: `${MUSIC}/music_cover_list_09.png` },
    { id: 'r1-4', title: 'Flowers', artist: 'Miley Cyrus', cover: `${MUSIC}/music_cover_list_10.png` },
  ],
  [
    { id: 'r2-0', title: 'Stay', artist: 'The Kid LAROI · Justin Bieber', cover: `${MUSIC}/music_cover_list_07.png` },
    { id: 'r2-1', title: 'Unholy', artist: 'Sam Smith · Kim Petras', cover: `${MUSIC}/music_cover_list_09.png` },
    { id: 'r2-2', title: 'Shivers', artist: 'Ed Sheeran', cover: `${MUSIC}/music_cover_list_08.png` },
    { id: 'r2-3', title: 'good 4 u', artist: 'Olivia Rodrigo', cover: `${MUSIC}/music_cover_list_06.png` },
    { id: 'r2-4', title: 'Levitating', artist: 'Dua Lipa', cover: `${MUSIC}/music_cover_list_10.png` },
  ],
  [
    { id: 'r3-0', title: 'Dance Monkey', artist: 'Tones and I', cover: `${MUSIC}/music_cover_list_08.png` },
    { id: 'r3-1', title: 'Believer', artist: 'Imagine Dragons', cover: `${MUSIC}/music_cover_list_06.png` },
    { id: 'r3-2', title: 'Circles', artist: 'Post Malone', cover: `${MUSIC}/music_cover_list_09.png` },
    { id: 'r3-3', title: 'Peaches', artist: 'Justin Bieber', cover: `${MUSIC}/music_cover_list_07.png` },
    { id: 'r3-4', title: 'Easy On Me', artist: 'Adele', cover: `${MUSIC}/music_cover_list_10.png` },
  ],
];

const COLLECTION_PLAYLISTS: ICollectionPlaylist[] = [
  { id: 'pl1', metaKey: 'm01PlaylistVlogMeta1', cover: `${MUSIC}/music_cover_list_08.png`, menu: 'editDelete' },
  { id: 'pl2', metaKey: 'm01PlaylistVlogMeta2', cover: `${MUSIC}/music_cover_list_09.png`, menu: 'editDelete' },
  { id: 'pl3', metaKey: 'm01PlaylistVlogMeta2', cover: `${MUSIC}/music_cover_list_10.png`, menu: 'editDelete' },
  { id: 'pl4', metaKey: 'm01PlaylistVlogMeta2', cover: `${MUSIC}/music_cover_list_06.png`, menu: 'unfavorite' },
];

export function pageConfig() {
  return {
    title: i18n.t('m01PageTitle', { ns: 'message-music' }),
  };
}

function PlayButton({
  size,
  ariaLabel,
  className,
  onClick,
}: {
  size: 'lg' | 'sm';
  ariaLabel: string;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
}) {
  return (
    <button
      type="button"
      className={classNames(s.playBtn, size === 'lg' ? s.playBtnLg : s.playBtnSm, className)}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <span className={s.playBtnGlyph} aria-hidden />
    </button>
  );
}

export default function MusicRecommendDiscoverPage() {
  const { t } = useTranslation('message-music');
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const popupMount = workbenchPopupMount ?? pageRootEl;

  const [mainTab, setMainTab] = useState<TMainTab>('discover');
  const [roamPage, setRoamPage] = useState(0);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    ROAM_PAGES.flat().forEach((tr) => {
      if (tr.liked) init[tr.id] = true;
    });
    return init;
  });
  const [activePopup, setActivePopup] = useState<TActivePopup>(null);
  const [sortOption, setSortOption] = useState<TSortOption>('recent');
  const [moreOpenId, setMoreOpenId] = useState<string | null>(null);
  const [editPlaylistId, setEditPlaylistId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editIntro, setEditIntro] = useState('');
  const [playlistTitleOverrides, setPlaylistTitleOverrides] = useState<Record<string, string>>({});

  const roamPanelsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!moreOpenId) return;
    const onDocClick = () => setMoreOpenId(null);
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [moreOpenId]);

  const syncRoamPageFromScroll = useCallback(() => {
    const panels = roamPanelsRef.current;
    if (!panels) return;
    const slides = panels.querySelectorAll<HTMLElement>(`.${s.roamPanel}`);
    if (!slides.length) return;
    const sl = panels.scrollLeft;
    const viewportMid = sl + panels.clientWidth * 0.5;
    let best = 0;
    let bestDist = Infinity;
    slides.forEach((el, i) => {
      const mid = el.offsetLeft + el.offsetWidth * 0.5;
      const d = Math.abs(viewportMid - mid);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setRoamPage(best);
  }, []);

  useEffect(() => {
    const panels = roamPanelsRef.current;
    if (!panels) return;
    let tick = 0;
    const onScroll = () => {
      if (tick) cancelAnimationFrame(tick);
      tick = requestAnimationFrame(syncRoamPageFromScroll);
    };
    panels.addEventListener('scroll', onScroll);
    panels.addEventListener('scrollend', syncRoamPageFromScroll);
    return () => {
      panels.removeEventListener('scroll', onScroll);
      panels.removeEventListener('scrollend', syncRoamPageFromScroll);
      if (tick) cancelAnimationFrame(tick);
    };
  }, [syncRoamPageFromScroll]);

  const scrollToRoamPage = (idx: number) => {
    const panels = roamPanelsRef.current;
    if (!panels) return;
    const slide = panels.querySelectorAll<HTMLElement>(`.${s.roamPanel}`)[idx];
    if (slide) panels.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' });
  };

  const sheetPopupProps = useMemo(
    () => ({
      fullWidth: true as const,
      sheetNaturalHeight: true as const,
      showHeader: true as const,
      getContainer: popupMount ? () => popupMount : undefined,
      containerStyle: {
        ...workbenchSheetPopupContainerStyle(),
      },
      maskStyle: { background: 'rgba(43, 45, 40, 0.4)' },
    }),
    [popupMount],
  );

  /** 与 k04 全部筛选弹窗同源：Upload Popup + 右侧关闭 */
  const filterSheetPopupProps = useMemo(
    () => ({
      ...sheetPopupProps,
      type: 'close' as const,
    }),
    [sheetPopupProps],
  );

  const closePopups = useCallback(() => {
    setActivePopup(null);
    setMoreOpenId(null);
  }, []);

  const onOpenEdit = useCallback(
    (playlistId: string) => {
      setMoreOpenId(null);
      setEditPlaylistId(playlistId);
      setEditName(playlistTitleOverrides[playlistId] ?? t('m01PlaylistVlog'));
      setEditIntro('');
      setActivePopup('edit');
    },
    [playlistTitleOverrides, t],
  );

  const canSaveEdit = editName.trim().length > 0;

  const onSubmitEdit = useCallback(() => {
    if (!canSaveEdit || !editPlaylistId) return;
    setPlaylistTitleOverrides((prev) => ({ ...prev, [editPlaylistId]: editName.trim() }));
    setActivePopup(null);
    setEditPlaylistId(null);
  }, [canSaveEdit, editName, editPlaylistId]);

  const headerTabs = (
    <div className={s.navTextTabs} role="tablist" aria-label={t('m01NavTabsAria')}>
      {(['discover', 'collection'] as const).map((tab) => {
        const active = mainTab === tab;
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={active}
            className={classNames(
              active ? 'cnHeadlineMsStrong' : 'cnHeadlineMs',
              s.navTab,
              active && s.navTabActive,
            )}
            onClick={() => setMainTab(tab)}
          >
            {tab === 'discover' ? t('m01TabDiscover') : t('m01TabCollection')}
          </button>
        );
      })}
    </div>
  );

  const sortOptions: { id: TSortOption; labelKey: string }[] = [
    { id: 'recent', labelKey: 'm01SortRecent' },
    { id: 'name', labelKey: 'm01SortName' },
    { id: 'created', labelKey: 'm01SortCreated' },
  ];

  return (
    <div ref={setPageRootEl} className={s.pageRoot} data-theme="light">
      <HojoHeader backgroundColor="var(--background)" title={headerTabs} titleClassName="" onBack={() => window.history.back?.()} />

      <div className={s.scrollContent}>
        <main className={s.pageBody}>
          <div className={classNames(s.mainStack, mainTab !== 'discover' && s.mainStackHidden)}>
            <section className={s.featureCard} aria-labelledby="feat-morning-title">
              <div className={s.featureMedia}>
                <div className={s.featureArt}>
                  <div className={s.featureDisc} aria-hidden />
                  <div className={s.featureSleeve}>
                    <img src={`${MUSIC}/music_cover_list_09.png`} alt="" />
                  </div>
                  <PlayButton size="lg" ariaLabel={t('m01PlayMorningAria')} className={s.playOnArt} />
                </div>
              </div>
              <div className={s.featureText}>
                <h2 id="feat-morning-title" className={classNames(s.featureTitle, 'cnHeadlineXsStrong')}>
                  {t('m01MorningTitle')}
                </h2>
                <p className={classNames(s.featureDesc, 'cnBodyS')}>{t('m01MorningDesc')}</p>
              </div>
            </section>

            <section aria-labelledby="sec-playlists">
              <div className={s.sectionHead}>
                <h2 id="sec-playlists" className={classNames(s.sectionTitle, 'cnHeadlineXsStrong')}>
                  {t('m01SectionPlaylists')}
                </h2>
              </div>
              <div className={s.playlistScroll}>
                {PLAYLIST_TILES.map((tile) => (
                  <article
                    key={tile.id}
                    className={classNames(s.playlistTile, tile.navigable && s.playlistTileNav)}
                    role={tile.navigable ? 'link' : undefined}
                    tabIndex={tile.navigable ? 0 : undefined}
                    aria-label={tile.navigable ? t('m01OpenPlaylistAria', { name: tile.title }) : undefined}
                    onClick={
                      tile.navigable
                        ? (e) => {
                            if ((e.target as HTMLElement).closest('button')) return;
                            history?.push('/music/music-recommend-playlist-detail?view=recommended');
                          }
                        : undefined
                    }
                    onKeyDown={
                      tile.navigable
                        ? (e) => {
                            if ((e.target as HTMLElement).closest('button')) return;
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              history?.push('/music/music-recommend-playlist-detail?view=recommended');
                            }
                          }
                        : undefined
                    }
                  >
                    <div className={s.playlistCover}>
                      <img src={tile.cover} alt="" />
                      <div className={s.playlistOverlay}>
                        <div className={s.playlistOverlayRow}>
                          <span className={classNames(s.playlistOverlayTitle, 'cnHeadlineXsStrong')}>{tile.title}</span>
                          <PlayButton
                            size="sm"
                            ariaLabel={t('m01PlayPlaylistAria', { name: tile.title })}
                            onClick={(e) => e.stopPropagation()}
                          />
                        </div>
                      </div>
                    </div>
                    <p className={classNames(s.playlistCaption, 'cnBodyS')}>{tile.caption}</p>
                  </article>
                ))}
              </div>
            </section>

            <section aria-labelledby="sec-roam">
              <div className={classNames(s.sectionHead, s.sectionHeadTight)}>
                <h2 id="sec-roam" className={classNames(s.sectionTitle, 'cnHeadlineXsStrong')}>
                  {t('m01SectionRoam')}
                </h2>
                <PlayButton size="sm" ariaLabel={t('m01PlayRoamAria')} />
              </div>
              <div className={s.roamCarousel}>
                <div ref={roamPanelsRef} className={s.roamPanels} aria-label={t('m01SectionRoam')}>
                  {ROAM_PAGES.map((page, pageIdx) => (
                    <div key={pageIdx} className={s.roamPanel} data-roam-page={pageIdx}>
                      <div className={s.roamList}>
                        {page.map((track) => {
                          const liked = !!likedMap[track.id];
                          return (
                            <div key={track.id} className={s.roamRow}>
                              <div className={s.roamArt}>
                                <div className={s.roamDisc} aria-hidden />
                                <div className={s.roamSleeve}>
                                  <img src={track.cover} alt="" />
                                </div>
                                <PlayButton
                                  size="sm"
                                  ariaLabel={t('m01PlayPlaylistAria', { name: track.title })}
                                  className={s.playOnArt}
                                />
                              </div>
                              <div className={s.roamMeta}>
                                <div className={classNames(s.roamTitle, 'cnHeadlineXsStrong')}>{track.title}</div>
                                <p className={classNames(s.roamArtist, 'cnBodyS')}>{track.artist}</p>
                              </div>
                              <button
                                type="button"
                                className={classNames(s.roamFav, liked && s.roamFavLiked)}
                                aria-label={liked ? t('m01FavLikedAria') : t('m01FavAria')}
                                onClick={() =>
                                  setLikedMap((prev) => ({
                                    ...prev,
                                    [track.id]: !prev[track.id],
                                  }))}
                              >
                                <span className={s.roamFavIcon} aria-hidden />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
                <div className={s.roamDots} role="group" aria-label={t('m01RoamDotsAria')}>
                  {ROAM_PAGES.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      className={classNames(s.roamDot, roamPage === i && s.roamDotActive)}
                      aria-label={t('m01RoamDotLabel', { n: i + 1 })}
                      aria-current={roamPage === i}
                      onClick={() => scrollToRoamPage(i)}
                    />
                  ))}
                </div>
              </div>
            </section>
          </div>

          <div className={classNames(s.mainStack, mainTab !== 'collection' && s.mainStackHidden)} aria-label={t('m01TabCollection')}>
            <div className={s.collectionSummaryRow}>
              <a
                href="/music/music-favorite-songs"
                className={s.collectionSummaryCard}
                onClick={(e) => {
                  e.preventDefault();
                  history?.push('/music/music-favorite-songs');
                }}
              >
                <div className={s.collectionSummaryIcon}>
                  <img src={ICON_FAV} alt="" />
                </div>
                <div>
                  <div className={classNames(s.collectionSummaryTitle, 'cnHeadlineXsStrong')}>{t('m01CollectionFavTitle')}</div>
                  <p className={classNames(s.collectionSummarySub, 'cnBodyS')}>{t('m01CollectionFavSub')}</p>
                </div>
              </a>
              <a
                href="/music/music-favorite-songs?view=history"
                className={s.collectionSummaryCard}
                onClick={(e) => {
                  e.preventDefault();
                  history?.push('/music/music-favorite-songs?view=history');
                }}
              >
                <div className={s.collectionSummaryIcon}>
                  <img src={ICON_LIST} alt="" />
                </div>
                <div>
                  <div className={classNames(s.collectionSummaryTitle, 'cnHeadlineXsStrong')}>
                    {t('m01CollectionHistoryTitle')}
                  </div>
                  <p className={classNames(s.collectionSummarySub, 'cnBodyS')}>{t('m01CollectionHistorySub')}</p>
                </div>
              </a>
            </div>

            <section aria-labelledby="sec-pl-lib">
              <div className={s.collectionPlHead}>
                <h2 id="sec-pl-lib" className={classNames(s.collectionPlTitle, 'cnHeadlineXsStrong')}>
                  {t('m01CollectionPlaylists')}
                </h2>
                <button
                  type="button"
                  className={classNames(s.collectionFilter, 'cnBodyM')}
                  aria-label={t('m01Sort')}
                  aria-haspopup="dialog"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMoreOpenId(null);
                    setActivePopup('sort');
                  }}
                >
                  {t('m01Sort')}
                  <span className={s.collectionFilterChev} aria-hidden />
                </button>
              </div>

              <div className={s.roamList}>
                {COLLECTION_PLAYLISTS.map((pl) => (
                  <div key={pl.id} className={s.roamRow}>
                    <div className={s.roamArt}>
                      <div className={s.roamDisc} aria-hidden />
                      <div className={s.roamSleeve}>
                        <img src={pl.cover} alt="" />
                      </div>
                    </div>
                    <div className={s.roamMeta}>
                      <div className={classNames(s.roamTitle, 'cnHeadlineXsStrong')}>
                        {playlistTitleOverrides[pl.id] ?? t('m01PlaylistVlog')}
                      </div>
                      <p className={classNames(s.roamArtist, 'cnBodyS')}>{t(pl.metaKey)}</p>
                    </div>
                    <div className={s.rowMoreWrap}>
                      <HojoCardMorePopover
                        open={moreOpenId === pl.id}
                        onOpenChange={(open) => setMoreOpenId(open ? pl.id : null)}
                        triggerAriaLabel={t('m01MoreAria')}
                        trigger={<PaIconMore size={24} />}
                      >
                        {pl.menu === 'editDelete' ? (
                          <>
                            <HojoCardMorePopoverItem
                              icon={<img src={ICON_EDIT} alt="" width={24} height={24} />}
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenEdit(pl.id);
                              }}
                            >
                              {t('m01Edit')}
                            </HojoCardMorePopoverItem>
                            <HojoCardMorePopoverItem
                              danger
                              icon={<img src={HOJO_CARD_MORE_DELETE_ICON_SRC} alt="" width={24} height={24} />}
                              onClick={(e) => {
                                e.stopPropagation();
                                setMoreOpenId(null);
                              }}
                            >
                              {t('m01Delete')}
                            </HojoCardMorePopoverItem>
                          </>
                        ) : (
                          <HojoCardMorePopoverItem
                            icon={<img src={ICON_UNFAV} alt="" width={24} height={24} />}
                            onClick={(e) => {
                              e.stopPropagation();
                              setMoreOpenId(null);
                            }}
                          >
                            {t('m01Unfavorite')}
                          </HojoCardMorePopoverItem>
                        )}
                      </HojoCardMorePopover>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>

      <HojoPopup
        {...filterSheetPopupProps}
        visible={activePopup === 'sort'}
        onClose={closePopups}
        title={t('m01SortPopupTitle')}
        className={classNames(s.detailSheetPopupFont, s.filterSheetHojoPopupBody)}
        closeButtonClassName={s.closeBtnSurface}
      >
        <div className={s.filterSheetScroll}>
          {sortOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={classNames(
                s.sortOption,
                'cnHeadlineMs',
                sortOption === opt.id && s.sortOptionActive,
              )}
              aria-pressed={sortOption === opt.id}
              onClick={() => {
                setSortOption(opt.id);
                setActivePopup(null);
              }}
            >
              <span>{t(opt.labelKey)}</span>
              <span className={s.sortOptionCheck} aria-hidden />
            </button>
          ))}
        </div>
      </HojoPopup>

      <HojoPopup
        {...filterSheetPopupProps}
        visible={activePopup === 'edit'}
        onClose={closePopups}
        title={t('m01EditPlaylistTitle')}
        className={classNames(s.detailSheetPopupFont, s.filterSheetHojoPopupBody)}
        closeButtonClassName={s.closeBtnSurface}
      >
        <div className={s.filterSheetScroll}>
          <div className={s.editBody}>
            <div className={s.editField}>
              <label className={classNames(s.editLabel, 'cnBodyS')} htmlFor="editPlaylistName">
                {t('m01PlaylistNameLabel')}
              </label>
              <div className={s.editControl}>
                <input
                  id="editPlaylistName"
                  type="text"
                  className={classNames(s.editInput, 'cnBodyM')}
                  value={editName}
                  autoComplete="off"
                  placeholder={t('m01PlaylistNamePlaceholder')}
                  onChange={(e) => setEditName(e.target.value)}
                />
              </div>
            </div>
            <div className={s.editField}>
              <label className={classNames(s.editLabel, 'cnBodyS')} htmlFor="editPlaylistIntro">
                {t('m01PlaylistIntroLabel')}
              </label>
              <div className={classNames(s.editControl, s.editControlTextarea)}>
                <textarea
                  id="editPlaylistIntro"
                  className={classNames(s.editTextarea, 'cnBodyM')}
                  rows={3}
                  spellCheck={false}
                  placeholder={t('m01PlaylistIntroPlaceholder')}
                  value={editIntro}
                  onChange={(e) => setEditIntro(e.target.value)}
                />
              </div>
            </div>
            <button
              type="button"
              className={classNames(s.editSave, 'cnHeadlineXsStrong')}
              disabled={!canSaveEdit}
              onClick={onSubmitEdit}
            >
              {t('m01Save')}
            </button>
          </div>
        </div>
      </HojoPopup>
    </div>
  );
}
