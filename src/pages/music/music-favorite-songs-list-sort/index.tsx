import React, { useCallback, useMemo, useRef, useState } from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoPopup from '@/components/ui/HojoPopup';
import { workbenchSheetPopupContainerStyle } from '@/pages/meeting/voiceprint-popup-container-style';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const SONG_COUNT = 70;

const TRACK_POOL = [
  { title: 'The Flood', artist: 'Lyn Lapid' },
  { title: 'Midnight City', artist: 'M83' },
  { title: 'Blinding Lights', artist: 'The Weeknd' },
  { title: 'Golden Hour', artist: 'JVKE' },
  { title: 'Night Dancer', artist: 'imase' },
  { title: 'Flowers', artist: 'Miley Cyrus' },
  { title: 'As It Was', artist: 'Harry Styles' },
  { title: 'Anti-Hero', artist: 'Taylor Swift' },
  { title: 'Cruel Summer', artist: 'Taylor Swift' },
  { title: 'Shape of You', artist: 'Ed Sheeran' },
  { title: 'Levitating', artist: 'Dua Lipa' },
  { title: 'Peaches', artist: 'Justin Bieber' },
  { title: 'Stay', artist: 'The Kid LAROI' },
  { title: 'Heat Waves', artist: 'Glass Animals' },
  { title: 'Bad Habit', artist: 'Steve Lacy' },
  { title: 'About Damn Time', artist: 'Lizzo' },
  { title: 'Unholy', artist: 'Sam Smith' },
  { title: 'Shivers', artist: 'Ed Sheeran' },
  { title: 'Easy On Me', artist: 'Adele' },
  { title: 'drivers license', artist: 'Olivia Rodrigo' },
  { title: 'good 4 u', artist: 'Olivia Rodrigo' },
  { title: 'Montero', artist: 'Lil Nas X' },
  { title: 'Save Your Tears', artist: 'The Weeknd' },
  { title: 'Kiss Me More', artist: 'Doja Cat' },
  { title: 'Positions', artist: 'Ariana Grande' },
  { title: 'Watermelon Sugar', artist: 'Harry Styles' },
  { title: 'Sunroof', artist: 'Nicky Youre' },
  { title: 'abcdefu', artist: 'GAYLE' },
  { title: 'Cold Heart', artist: 'Elton John' },
  { title: 'Ghost', artist: 'Justin Bieber' },
  { title: 'Industry Baby', artist: 'Lil Nas X' },
  { title: 'My Universe', artist: 'Coldplay' },
  { title: 'Starboy', artist: 'The Weeknd' },
  { title: 'Someone Like You', artist: 'Adele' },
  { title: 'Rolling in the Deep', artist: 'Adele' },
  { title: 'Counting Stars', artist: 'OneRepublic' },
  { title: 'Believer', artist: 'Imagine Dragons' },
  { title: 'Radioactive', artist: 'Imagine Dragons' },
  { title: 'Closer', artist: 'The Chainsmokers' },
  { title: 'Something Just Like This', artist: 'Coldplay' },
  { title: 'Faded', artist: 'Alan Walker' },
  { title: 'Alone', artist: 'Alan Walker' },
  { title: 'Let Her Go', artist: 'Passenger' },
  { title: 'Photograph', artist: 'Ed Sheeran' },
  { title: 'Perfect', artist: 'Ed Sheeran' },
  { title: 'Castle on the Hill', artist: 'Ed Sheeran' },
  { title: 'Senorita', artist: 'Shawn Mendes' },
  { title: 'Señorita', artist: 'Camila Cabello' },
  { title: 'Dynamite', artist: 'BTS' },
  { title: 'Butter', artist: 'BTS' },
  { title: 'Spring Day', artist: 'BTS' },
  { title: 'Love Scenario', artist: 'iKON' },
  { title: 'Celebrity', artist: 'IU' },
  { title: 'Blueming', artist: 'IU' },
  { title: 'Palette', artist: 'IU' },
  { title: '起风了', artist: '买辣椒也用券' },
  { title: '孤勇者', artist: '陈奕迅' },
  { title: '晴天', artist: '周杰伦' },
  { title: '七里香', artist: '周杰伦' },
  { title: '稻香', artist: '周杰伦' },
  { title: '告白气球', artist: '周杰伦' },
  { title: '演员', artist: '薛之谦' },
  { title: '体面', artist: '于文文' },
  { title: '后来', artist: '刘若英' },
  { title: '平凡之路', artist: '朴树' },
  { title: '夜曲', artist: '周杰伦' },
  { title: '小幸运', artist: '田馥甄' },
  { title: '光年之外', artist: 'G.E.M. 邓紫棋' },
  { title: '泡沫', artist: 'G.E.M. 邓紫棋' },
  { title: '喜欢你', artist: 'G.E.M. 邓紫棋' },
] as const;

function pickRandomTrack() {
  return TRACK_POOL[Math.floor(Math.random() * TRACK_POOL.length)];
}

function buildInitialSongs() {
  return Array.from({ length: SONG_COUNT }, (_, index) => {
    const track = pickRandomTrack();
    return {
      id: `song-${index}`,
      title: track.title,
      artist: track.artist,
    };
  });
}

export function pageConfig() {
  return {
    title: i18n.t('m04PageTitle', { ns: 'message-music' }),
  };
}

interface ISortSong {
  id: string;
  title: string;
  artist: string;
}

function RowCheckButton({
  checked,
  label,
  onToggle,
}: {
  checked: boolean;
  label: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className={classNames(s.rowCheck, checked && s.rowCheckOn)}
      aria-label={label}
      aria-pressed={checked}
      onClick={onToggle}
    >
      <span className={s.rowCheckCircle} aria-hidden />
    </button>
  );
}

export default function MusicFavoriteSongsListSortPage() {
  const { t } = useTranslation('message-music');
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const workbenchPopupMount = useWorkbenchPopupMount();
  const popupMount = workbenchPopupMount ?? pageRootEl;

  const [songs, setSongs] = useState<ISortSong[]>(() => buildInitialSongs());
  const [checkedIds, setCheckedIds] = useState<Set<string>>(
    () => new Set(Array.from({ length: SONG_COUNT }, (_, index) => `song-${index}`)),
  );
  const [addToOpen, setAddToOpen] = useState(false);
  const draggingIdRef = useRef<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const selectedCount = checkedIds.size;
  const allChecked = selectedCount === songs.length && songs.length > 0;
  const hasSelection = selectedCount > 0;

  const sheetPopupProps = useMemo(
    () => ({
      fullWidth: true as const,
      sheetNaturalHeight: true as const,
      showHeader: true as const,
      type: 'close' as const,
      getContainer: popupMount ? () => popupMount : undefined,
      containerStyle: workbenchSheetPopupContainerStyle(),
      maskStyle: { background: 'rgba(43, 45, 40, 0.4)' },
    }),
    [popupMount],
  );

  const toggleRow = useCallback((id: string) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleSelectAll = useCallback(() => {
    setCheckedIds((prev) => {
      if (prev.size === songs.length) return new Set();
      return new Set(songs.map((row) => row.id));
    });
  }, [songs]);

  const onDone = useCallback(() => {
    history?.push('/music/music-favorite-songs');
  }, []);

  const openAddToPopup = useCallback(() => {
    if (!hasSelection) return;
    setAddToOpen(true);
  }, [hasSelection]);

  const reorderByDrag = useCallback((targetId: string, insertAfter: boolean) => {
    const dragId = draggingIdRef.current;
    if (!dragId || dragId === targetId) return;

    setSongs((prev) => {
      const fromIndex = prev.findIndex((row) => row.id === dragId);
      const toIndex = prev.findIndex((row) => row.id === targetId);
      if (fromIndex < 0 || toIndex < 0) return prev;

      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      let insertIndex = toIndex;
      if (fromIndex < toIndex) insertIndex -= 1;
      if (insertAfter) insertIndex += 1;
      next.splice(insertIndex, 0, moved);
      return next;
    });
  }, []);

  return (
    <div ref={setPageRootEl} className={s.pageRoot} data-theme="light">
      <HojoHeader
        showBack
        onBack={toggleSelectAll}
        backContent={
          <span className={classNames(s.selectAllCircle, allChecked && s.selectAllCircleOn)} aria-hidden />
        }
        title={t('m04SelectedCount', { count: selectedCount })}
        titleClassName="cnHeadlineMsStrong"
        rightContent={
          <button type="button" className={classNames(s.doneBtn, 'cnHeadlineMs')} onClick={onDone}>
            {t('m04Done')}
          </button>
        }
        backgroundColor="var(--container-primary)"
      />

      <main className={s.sortList} aria-label={t('m04SortListAria')}>
        {songs.map((song) => {
          const checked = checkedIds.has(song.id);
          const isDragging = draggingId === song.id;
          return (
            <article
              key={song.id}
              className={classNames(s.sortRow, isDragging && s.sortRowDragging)}
              draggable
              onDragStart={() => {
                draggingIdRef.current = song.id;
                setDraggingId(song.id);
              }}
              onDragEnd={() => {
                draggingIdRef.current = null;
                setDraggingId(null);
              }}
              onDragOver={(event) => {
                event.preventDefault();
                if (!draggingIdRef.current || draggingIdRef.current === song.id) return;
                const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
                const insertAfter = event.clientY > rect.top + rect.height / 2;
                reorderByDrag(song.id, insertAfter);
              }}
            >
              <RowCheckButton
                checked={checked}
                label={t('m04SelectSongAria', { title: song.title })}
                onToggle={() => toggleRow(song.id)}
              />
              <div className={s.sortRowMeta}>
                <div className={classNames(s.sortRowTitle, 'cnHeadlineXsStrong')}>{song.title}</div>
                <p className={classNames(s.sortRowArtist, 'cnBodyS')}>{song.artist}</p>
              </div>
              <button
                type="button"
                className={s.dragHandle}
                aria-label={t('m04DragSortAria', { title: song.title })}
                onMouseDown={(event) => event.preventDefault()}
              >
                <span className={s.dragHandleLines} aria-hidden>
                  <span />
                  <span />
                  <span />
                </span>
              </button>
            </article>
          );
        })}
      </main>

      <footer className={s.sortToolbar} aria-label={t('m04ToolbarAria')}>
        <button type="button" className={s.sortToolbarAction} disabled={!hasSelection} aria-label={t('m04Delete')}>
          <span className={s.sortToolbarIcon} aria-hidden>
            <span className={classNames(s.sortToolbarGlyph, s.sortToolbarGlyphDelete)} />
          </span>
          <span className={classNames(s.sortToolbarLabel, 'cnBodyS')}>{t('m04Delete')}</span>
        </button>
        <button
          type="button"
          className={s.sortToolbarAction}
          disabled={!hasSelection}
          aria-label={t('m04AddTo')}
          onClick={openAddToPopup}
        >
          <span className={s.sortToolbarIcon} aria-hidden>
            <span className={classNames(s.sortToolbarGlyph, s.sortToolbarGlyphAdd)} />
          </span>
          <span className={classNames(s.sortToolbarLabel, 'cnBodyS')}>{t('m04AddTo')}</span>
        </button>
        <button type="button" className={s.sortToolbarAction} disabled={!hasSelection} aria-label={t('m04Favorite')}>
          <span className={s.sortToolbarIcon} aria-hidden>
            <span className={classNames(s.sortToolbarGlyph, s.sortToolbarGlyphFavorite)} />
          </span>
          <span className={classNames(s.sortToolbarLabel, 'cnBodyS')}>{t('m04Favorite')}</span>
        </button>
      </footer>

      <HojoPopup
        {...sheetPopupProps}
        visible={addToOpen}
        onClose={() => setAddToOpen(false)}
        title={t('m04AddToSheetTitle', { count: selectedCount })}
        className={s.addSheetHojoPopupBody}
        closeButtonClassName={s.closeBtnSurface}
      >
        <div className={s.addSheetScroll}>
          <div className={s.addDestinationList} role="list">
            <button type="button" className={s.addDestinationRow} role="listitem">
              <span className={classNames(s.addDestinationIcon, s.addDestinationIconPlaylist)} aria-hidden />
              <span className={classNames(s.addDestinationLabel, 'cnHeadlineMs')}>{t('m04Playlist')}</span>
              <span className={s.addDestinationChevron} aria-hidden />
            </button>
            <button type="button" className={s.addDestinationRow} role="listitem">
              <span className={classNames(s.addDestinationIcon, s.addDestinationIconSonglist)} aria-hidden />
              <span className={classNames(s.addDestinationLabel, 'cnHeadlineMs')}>{t('m04Songlist')}</span>
              <span className={s.addDestinationChevron} aria-hidden />
            </button>
          </div>
        </div>
      </HojoPopup>
    </div>
  );
}
