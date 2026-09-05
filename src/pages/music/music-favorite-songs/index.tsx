import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { history, useSearchParams } from 'ice';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import Lottie from 'lottie-react';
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
const ICONS = `${OSS}/icons`;
const PA_ICONS = `${OSS}/hojo-pa/icons`;

const ICON_LIST_SORT = `${ICONS}/system-list.svg`;
const ICON_SKIP_NEXT = `${ICONS}/system-player-skip-next.svg`;
const ICON_UNFAV = `${PA_ICONS}/pa-icon-system-like-actve.svg`;
const ICON_ADD = `${PA_ICONS}/icon-pa-add.svg`;
const PLAYING_LOTTIE = `${PA_ICONS}/icon-music-playing-animation.json`;

type TActivePopup = 'addToPlaylist' | 'newPlaylist' | null;

interface ISongRow {
  id: string;
  cover: string;
  playing?: boolean;
}

interface IHistorySection {
  id: string;
  titleKey: 'm03HistoryToday' | 'm03HistoryYesterday' | 'm03HistoryDate311';
  songs: ISongRow[];
}

const FAVORITE_SONGS: ISongRow[] = [
  { id: 'f1', cover: `${MUSIC}/music_cover_list_09.png`, playing: true },
  { id: 'f2', cover: `${MUSIC}/music_cover_list_08.png` },
  { id: 'f3', cover: `${MUSIC}/music_cover_list_10.png` },
  { id: 'f4', cover: `${MUSIC}/music_cover_list_06.png` },
  { id: 'f5', cover: `${MUSIC}/music_cover_list_07.png` },
];

const HISTORY_SECTIONS: IHistorySection[] = [
  {
    id: 'h-today',
    titleKey: 'm03HistoryToday',
    songs: [
      { id: 'h1', cover: `${MUSIC}/music_cover_list_09.png`, playing: true },
      { id: 'h2', cover: `${MUSIC}/music_cover_list_08.png` },
    ],
  },
  {
    id: 'h-yesterday',
    titleKey: 'm03HistoryYesterday',
    songs: [
      { id: 'h3', cover: `${MUSIC}/music_cover_list_10.png` },
      { id: 'h4', cover: `${MUSIC}/music_cover_list_06.png` },
    ],
  },
  {
    id: 'h-0311',
    titleKey: 'm03HistoryDate311',
    songs: [{ id: 'h5', cover: `${MUSIC}/music_cover_list_07.png` }],
  },
];

const ADD_TO_PLAYLIST_ROWS = [
  { id: 'create', type: 'create' as const },
  { id: 'my-fav', type: 'fav' as const, countKey: 'm03PlaylistCount24' as const },
  { id: 'vlog', type: 'cover' as const, cover: `${MUSIC}/music_cover_list_08.png`, titleKey: 'm03PlaylistVlog' as const },
  { id: 'sleep', type: 'cover' as const, cover: `${MUSIC}/music_cover_list_09.png`, titleKey: 'm03PlaylistSleep' as const },
  {
    id: 'home',
    type: 'coverMuted' as const,
    cover: `${MUSIC}/music_cover_list_10.png`,
    titleKey: 'm03PlaylistHome' as const,
    countKey: 'm03PlaylistCount70' as const,
  },
];

function getViewParam(search: string): 'favorites' | 'history' {
  return new URLSearchParams(search).get('view') === 'history' ? 'history' : 'favorites';
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightTitle(title: string, query: string) {
  const q = query.trim();
  if (!q) return title;
  const pattern = new RegExp(`(${escapeRegExp(q)})`, 'gi');
  const parts = title.split(pattern);
  const qLower = q.toLowerCase();
  return parts.map((part, i) =>
    (part.toLowerCase() === qLower ? (
      <mark key={i} className={s.titleMark}>
        {part}
      </mark>
    ) : (
      part
    )),
  );
}

export function pageConfig() {
  return {
    title: i18n.t('m03PageTitle', { ns: 'message-music' }),
  };
}

function PlayAllButton({ ariaLabel }: { ariaLabel: string }) {
  return (
    <button type="button" className={classNames(s.playBtn, s.playBtnLg)} aria-label={ariaLabel}>
      <span className={s.playBtnGlyph} aria-hidden />
    </button>
  );
}

function PlayingIndicator() {
  const [animationData, setAnimationData] = useState<object | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(PLAYING_LOTTIE)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setAnimationData(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  if (!animationData) {
    return <div className={s.roamPlaying} aria-hidden />;
  }

  return (
    <div className={s.roamPlaying} role="img" aria-label={i18n.t('m03PlayingAria', { ns: 'message-music' })}>
      <Lottie animationData={animationData} loop autoplay style={{ width: 16, height: 16 }} />
    </div>
  );
}

export default function MusicFavoriteSongsPage() {
  const { t } = useTranslation('message-music');
  const [searchParams] = useSearchParams();
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const popupMount = workbenchPopupMount ?? pageRootEl;

  const isHistory = useMemo(
    () => getViewParam(`?${searchParams.toString()}`) === 'history',
    [searchParams],
  );

  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [moreOpenId, setMoreOpenId] = useState<string | null>(null);
  const [activePopup, setActivePopup] = useState<TActivePopup>(null);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const popupMountRef = popupMount;

  useEffect(() => {
    if (!moreOpenId) return;
    const onDocClick = () => setMoreOpenId(null);
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [moreOpenId]);

  const sheetPopupProps = useMemo(
    () => ({
      fullWidth: true as const,
      sheetNaturalHeight: true as const,
      showHeader: true as const,
      getContainer: popupMountRef ? () => popupMountRef : undefined,
      /** 与 k04 一致：不在 customerPopupContainer 上 padding，避免与标题栏内部留白叠加 */
      containerStyle: workbenchSheetPopupContainerStyle(),
      maskStyle: { background: 'rgba(43, 45, 40, 0.4)' },
      type: 'close' as const,
    }),
    [popupMountRef],
  );

  const filterSheetPopupProps = useMemo(
    () => ({
      ...sheetPopupProps,
      className: classNames(s.detailSheetPopupFont, s.filterSheetHojoPopupBody),
      closeButtonClassName: s.closeBtnSurface,
    }),
    [sheetPopupProps],
  );

  const closePopups = useCallback(() => {
    setActivePopup(null);
    setMoreOpenId(null);
  }, []);

  const allSongs = useMemo(() => {
    if (isHistory) {
      return HISTORY_SECTIONS.flatMap((sec) => sec.songs);
    }
    return FAVORITE_SONGS;
  }, [isHistory]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const title = t('m03TrackTitle');
    return allSongs.filter(() => title.toLowerCase().includes(q));
  }, [allSongs, searchQuery, t]);

  const hasSearchQuery = searchQuery.trim().length > 0;

  const enterSearch = useCallback(() => {
    setIsSearching(true);
    requestAnimationFrame(() => searchInputRef.current?.focus());
  }, []);

  const exitSearch = useCallback(() => {
    setIsSearching(false);
    setSearchQuery('');
    searchInputRef.current?.blur();
  }, []);

  const onOpenAddToPlaylist = useCallback(() => {
    setMoreOpenId(null);
    setActivePopup('addToPlaylist');
  }, []);

  const onOpenNewPlaylist = useCallback(() => {
    setActivePopup('newPlaylist');
    setNewPlaylistName('');
  }, []);

  const canSubmitNewPlaylist = newPlaylistName.trim().length > 0;

  const pageRootClass = classNames(
    s.pageRoot,
    isHistory && s.pageRootHistory,
    isSearching && s.pageRootSearching,
    isSearching && hasSearchQuery && s.pageRootSearchingHasQuery,
  );

  const searchPlaceholder = isHistory ? t('m03SearchSongsPlaceholder') : t('m03SearchFavoritesPlaceholder');

  const searchBar = (
    <label className={s.favSearch}>
      <span className={s.favSearchIcon} aria-hidden />
      <input
        ref={searchInputRef}
        className={classNames(s.favSearchInput, 'cnBodyM')}
        type="text"
        value={searchQuery}
        placeholder={searchPlaceholder}
        aria-label={searchPlaceholder}
        autoComplete="off"
        onChange={(e) => setSearchQuery(e.target.value)}
        onFocus={enterSearch}
      />
      {hasSearchQuery ? (
        <button
          type="button"
          className={s.favSearchClear}
          aria-label={t('m03SearchClearAria')}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setSearchQuery('');
            searchInputRef.current?.focus();
          }}
        />
      ) : null}
    </label>
  );

  const renderSongRow = (row: ISongRow, popoverKey: string, titleOverride?: React.ReactNode) => (
    <div key={row.id} className={classNames(s.roamRow, row.playing && s.roamRowPlaying)}>
      <div className={s.roamArt}>
        <div className={s.roamDisc} aria-hidden />
        <div className={s.roamSleeve}>
          <img src={row.cover} alt="" />
        </div>
      </div>
      <div className={s.roamMeta}>
        <div className={classNames(s.roamTitle, 'cnHeadlineXsStrong')}>
          {titleOverride ?? t('m03TrackTitle')}
        </div>
        <p className={classNames(s.roamArtist, 'cnBodyS')}>{t('m03TrackArtistMeta')}</p>
      </div>
      <div className={row.playing ? s.roamRowActions : s.rowMoreWrap}>
        {row.playing ? <PlayingIndicator /> : null}
        <HojoCardMorePopover
          open={moreOpenId === popoverKey}
          onOpenChange={(open) => setMoreOpenId(open ? popoverKey : null)}
          triggerAriaLabel={t('m03MoreAria')}
          trigger={<PaIconMore size={20} />}
        >
          <HojoCardMorePopoverItem
            icon={<img src={ICON_SKIP_NEXT} alt="" width={24} height={24} />}
            onClick={(e) => e.stopPropagation()}
          >
            {t('m03PlayNext')}
          </HojoCardMorePopoverItem>
          <HojoCardMorePopoverItem
            icon={<img src={ICON_UNFAV} alt="" width={24} height={24} />}
            onClick={(e) => e.stopPropagation()}
          >
            {t('m03Unfavorite')}
          </HojoCardMorePopoverItem>
          <HojoCardMorePopoverItem
            icon={<img src={ICON_ADD} alt="" width={24} height={24} />}
            onClick={(e) => {
              e.stopPropagation();
              onOpenAddToPlaylist();
            }}
          >
            {t('m03AddToPlaylist')}
          </HojoCardMorePopoverItem>
          <HojoCardMorePopoverItem
            danger
            icon={<img src={HOJO_CARD_MORE_DELETE_ICON_SRC} alt="" width={24} height={24} />}
            onClick={(e) => {
              e.stopPropagation();
              setMoreOpenId(null);
            }}
          >
            {t('m03Delete')}
          </HojoCardMorePopoverItem>
        </HojoCardMorePopover>
      </div>
    </div>
  );

  return (
    <div ref={setPageRootEl} className={pageRootClass} data-theme="light">
      <HojoHeader
        backgroundColor="var(--background)"
        showBack={!isSearching}
        title={isSearching ? searchBar : isHistory ? t('m03HistoryTitle') : t('m03PageTitle')}
        titleClassName={isSearching ? s.headerSearchTitleSlot : 'cnHeadlineMsStrong'}
        rightContent={
          isSearching ? (
            <button type="button" className={classNames(s.navSearchCancel, 'cnBodyM')} onClick={exitSearch}>
              {t('m03SearchCancel')}
            </button>
          ) : undefined
        }
        onBack={() => history?.push('/music/music-recommend-discover')}
      />

      <div className={s.scrollContent}>
        <main className={s.pageBody}>
          <div className={s.favSearchHost} onClick={enterSearch} onKeyDown={undefined} role="presentation">
            {searchBar}
          </div>

          <section className={s.searchResults} aria-label={t('m03SearchResultsAria')}>
            <div className={s.roamList}>
              {!searchResults.length && hasSearchQuery ? (
                <p className={classNames(s.searchResultsEmpty, 'cnBodyM')}>{t('m03SearchEmpty')}</p>
              ) : (
                searchResults.map((row, index) =>
                  renderSongRow(
                    row,
                    `search-${row.id}-${index}`,
                    highlightTitle(t('m03TrackTitle'), searchQuery.trim()),
                  ),
                )
              )}
            </div>
          </section>

          <section className={s.favPlayAll} aria-label={isHistory ? t('m03HistoryPlayAllAria') : t('m03PlayAllAria')}>
            <PlayAllButton ariaLabel={t('m03PlayAllAria')} />
            <div className={s.favPlayAllMeta}>
              <div className={classNames(s.favPlayAllTitle, 'cnHeadlineXsStrong')}>
                {isHistory ? t('m03HistoryTotal') : t('m03PlayAllTitle')}
              </div>
              {!isHistory ? <p className={classNames(s.favPlayAllSub, 'cnBodyS')}>{t('m03PlayAllSub')}</p> : null}
            </div>
            {!isHistory ? (
              <button
                type="button"
                className={s.favPlayAllSort}
                aria-label={t('m03SortListAria')}
                onClick={() => history?.push('/music/music-favorite-songs-list-sort')}
              >
                <img src={ICON_LIST_SORT} alt="" />
              </button>
            ) : null}
          </section>

          <section className={s.viewFavorites} aria-label={t('m03FavoritesListAria')}>
            <div className={s.roamList}>
              {FAVORITE_SONGS.map((row) => renderSongRow(row, `fav-${row.id}`))}
            </div>
          </section>

          <section className={s.viewHistory} aria-label={t('m03HistoryListAria')}>
            {HISTORY_SECTIONS.map((sec) => (
              <section key={sec.id} className={s.historySection}>
                <h2 className={classNames(s.subsectionTitle, 'cnBodyS')}>{t(sec.titleKey)}</h2>
                <div className={s.roamList}>
                  {sec.songs.map((row) => renderSongRow(row, `hist-${sec.id}-${row.id}`))}
                </div>
              </section>
            ))}
          </section>
        </main>
      </div>

      <HojoPopup
        visible={activePopup === 'addToPlaylist'}
        title={t('m03AddToSheetTitle')}
        onClose={closePopups}
        {...filterSheetPopupProps}
      >
        <div className={s.filterSheetScroll}>
          <div className={s.addToSheetList} role="list">
            {ADD_TO_PLAYLIST_ROWS.map((item) => {
            if (item.type === 'create') {
              return (
                <button
                  key={item.id}
                  type="button"
                  className={s.addToSheetRow}
                  role="listitem"
                  onClick={onOpenNewPlaylist}
                >
                  <span className={classNames(s.addToSheetThumb, s.addToSheetThumbGlyph)} aria-hidden>
                    <img src={ICON_ADD} alt="" />
                  </span>
                  <span className={s.addToSheetCopy}>
                    <span className={classNames(s.addToSheetTitle, 'cnHeadlineXsStrong')}>{t('m03CreatePlaylist')}</span>
                  </span>
                </button>
              );
            }
            const muted = item.type === 'coverMuted';
            return (
              <button
                key={item.id}
                type="button"
                className={classNames(s.addToSheetRow, muted && s.addToSheetRowMuted)}
                role="listitem"
              >
                <span className={classNames(s.addToSheetThumb, item.type === 'fav' && s.addToSheetThumbGlyph)} aria-hidden>
                  {item.type === 'fav' ? (
                    <img src={ICON_UNFAV} alt="" />
                  ) : (
                    <img src={item.cover} alt="" />
                  )}
                </span>
                <span className={s.addToSheetCopy}>
                  <span className={classNames(s.addToSheetTitle, 'cnHeadlineXsStrong')}>
                    {item.type === 'fav' ? t('m03MyFavoritesPlaylist') : t(item.titleKey)}
                  </span>
                  {'countKey' in item && item.countKey ? (
                    <span className={classNames(s.addToSheetSub, 'cnBodyS')}>{t(item.countKey)}</span>
                  ) : null}
                </span>
              </button>
            );
          })}
          </div>
        </div>
      </HojoPopup>

      <HojoPopup
        visible={activePopup === 'newPlaylist'}
        title={t('m03NewPlaylistTitle')}
        onClose={() => setActivePopup(null)}
        {...filterSheetPopupProps}
      >
        <div className={s.filterSheetScroll}>
          <div className={s.newPlaylistInputWrap}>
            <input
              type="text"
              className={classNames(s.newPlaylistInput, 'cnBodyM')}
              value={newPlaylistName}
              placeholder={t('m03NewPlaylistPlaceholder')}
              onChange={(e) => setNewPlaylistName(e.target.value)}
            />
          </div>
          <button
            type="button"
            className={classNames(
            s.newPlaylistSubmit,
            'cnHeadlineXsStrong',
            canSubmitNewPlaylist ? s.newPlaylistSubmitEnabled : s.newPlaylistSubmitDisabled,
          )}
            disabled={!canSubmitNewPlaylist}
            onClick={() => {
            if (!canSubmitNewPlaylist) return;
            setActivePopup(null);
          }}
          >
            {t('m03NewPlaylistDone')}
          </button>
        </div>
      </HojoPopup>
    </div>
  );
}
