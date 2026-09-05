import React, { useEffect, useMemo, useState } from 'react';
import { history, useSearchParams } from 'ice';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import Lottie from 'lottie-react';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoCardMorePopover, { HojoCardMorePopoverItem } from '@/components/ui/HojoCardMorePopover';
import { PaIconMore } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const OSS = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design';
const MUSIC = `${OSS}/music`;
const ICONS = `${OSS}/icons`;
const PA_ICONS = `${OSS}/hojo-pa/icons`;

const ICON_LIST_SORT = `${ICONS}/system-list.svg`;
const ICON_SKIP_NEXT = `${ICONS}/system-player-skip-next.svg`;
const PLAYING_LOTTIE = `${PA_ICONS}/icon-music-playing-animation.json`;

type TDetailView = 'mine' | 'recommended' | 'spotify';

interface ISongRow {
  id: string;
  cover: string;
  playing?: boolean;
  artistWithHeart?: boolean;
}

const SONG_ROWS: ISongRow[] = [
  { id: 's1', cover: `${MUSIC}/music_cover_list_09.png` },
  { id: 's2', cover: `${MUSIC}/music_cover_list_08.png`, playing: true },
  { id: 's3', cover: `${MUSIC}/music_cover_list_10.png` },
  { id: 's4', cover: `${MUSIC}/music_cover_list_06.png` },
  { id: 's5', cover: `${MUSIC}/music_cover_list_07.png` },
  { id: 's6', cover: `${MUSIC}/music_cover_list_02.png`, artistWithHeart: true },
  { id: 's7', cover: `${MUSIC}/music_cover_list_01.png` },
  { id: 's8', cover: `${MUSIC}/music_cover_list_03.png` },
];

function getViewParam(search: string): TDetailView {
  const view = new URLSearchParams(search).get('view');
  if (view === 'recommended') return 'recommended';
  if (view === 'spotify') return 'spotify';
  return 'mine';
}

export function pageConfig() {
  return {
    title: i18n.t('m02PageTitle', { ns: 'message-music' }),
  };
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
    <div className={s.roamPlaying} role="img" aria-label={i18n.t('m02PlayingAria', { ns: 'message-music' })}>
      <Lottie animationData={animationData} loop autoplay style={{ width: 16, height: 16 }} />
    </div>
  );
}

export default function MusicRecommendPlaylistDetailPage() {
  const { t } = useTranslation('message-music');
  const [searchParams] = useSearchParams();
  const view = useMemo(
    () => getViewParam(`?${searchParams.toString()}`),
    [searchParams],
  );
  const [savedPlaylist, setSavedPlaylist] = useState(false);
  const [moreOpenId, setMoreOpenId] = useState<string | null>(null);

  useEffect(() => {
    if (!moreOpenId) return;
    const onDocClick = () => setMoreOpenId(null);
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [moreOpenId]);

  const isRecommended = view === 'recommended';
  const isSpotify = view === 'spotify';

  const hero = useMemo(() => {
    if (isRecommended) {
      return {
        title: t('m02RecommendedTitle'),
        desc: t('m02RecommendedDesc'),
        cover: `${MUSIC}/music_cover_list_06.png`,
      };
    }
    return {
      title: t('m02MineTitle'),
      desc: t('m02MineDesc'),
      cover: `${MUSIC}/music_cover_list_06.png`,
    };
  }, [isRecommended, t]);

  const onSavePlaylist = () => {
    if (savedPlaylist) return;
    setSavedPlaylist(true);
  };

  const pageRootClass = classNames(
    s.pageRoot,
    isRecommended && s.pageRootRecommended,
    isSpotify && s.pageRootSpotify,
  );

  return (
    <div className={pageRootClass} data-theme="light">
      <HojoHeader
        backgroundColor="var(--background)"
        title=""
        onBack={() => history?.push('/music/music-recommend-discover')}
      />

      <div className={s.scrollContent}>
        <main className={s.pageBody}>
          <section className={s.plDetailHero} aria-labelledby="plDetailTitle">
            <div className={s.plDetailCover}>
              <img src={hero.cover} alt="" />
            </div>
            <div className={s.plDetailMeta}>
              <div className={s.plDetailTitleRow}>
                <h1 id="plDetailTitle" className={classNames(s.plDetailTitle, 'cnHeadlineMsStrong')}>
                  {hero.title}
                </h1>
                <button type="button" className={s.plDetailEdit} aria-label={t('m02EditPlaylistAria')}>
                  <span className={s.plDetailEditIcon} aria-hidden />
                </button>
              </div>
              <p className={classNames(s.plDetailDesc, 'cnBodyM')}>{hero.desc}</p>
              <div className={s.plDetailDates}>
                <p className="cnBodyS">{t('m02CreatedDate')}</p>
                <p className="cnBodyS">{t('m02UpdatedDate')}</p>
              </div>
            </div>
          </section>

          <div className={s.plDetailActionsWrap}>
            <button
              type="button"
              className={classNames(s.saveCurrentBtn, 'cnBodyM')}
              aria-label={savedPlaylist ? t('m02SavedAria') : t('m02SavePlaylistAria')}
              aria-disabled={savedPlaylist}
              disabled={savedPlaylist}
              onClick={onSavePlaylist}
            >
              <span className={s.saveCurrentBtnIcon} aria-hidden />
              <span className={s.saveCurrentBtnLabel}>
                {savedPlaylist ? t('m02SavedLabel') : t('m02SavePlaylistLabel')}
              </span>
            </button>
            <button type="button" className={classNames(s.startBtn, 'cnBodyM')} aria-label={t('m02StartPlayAria')}>
              <span className={s.startBtnGlyph} aria-hidden />
              {t('m02StartPlay')}
            </button>
          </div>

          <div className={s.plDetailSongsBlock}>
            <div className={s.plDetailListHead}>
              <span className={classNames(s.plDetailListHeadCount, 'cnBodyS')}>{t('m02SongCount')}</span>
              <button type="button" className={s.plDetailListHeadSort} aria-label={t('m02SortListAria')}>
                <img src={ICON_LIST_SORT} alt="" />
              </button>
            </div>

            <section className={s.roamList} aria-label={t('m02SongListAria')}>
              {SONG_ROWS.map((row) => (
                <div key={row.id} className={classNames(s.roamRow, row.playing && s.roamRowPlaying)}>
                  <div className={s.roamArt}>
                    <div className={s.roamDisc} aria-hidden />
                    <div className={s.roamSleeve}>
                      <img src={row.cover} alt="" />
                    </div>
                  </div>
                  <div className={s.roamMeta}>
                    <div className={classNames(s.roamTitle, 'cnHeadlineXsStrong')}>{t('m02TrackTitle')}</div>
                    {row.artistWithHeart ? (
                      <p className={classNames(s.roamArtist, s.roamArtistWithHeart, 'cnBodyS')}>
                        <span className={s.roamArtistHeart} aria-hidden />
                        <span className={s.roamArtistText}>{t('m02TrackArtistMeta')}</span>
                      </p>
                    ) : (
                      <p className={classNames(s.roamArtist, 'cnBodyS')}>{t('m02TrackArtistMeta')}</p>
                    )}
                  </div>
                  <div className={row.playing ? s.roamRowActions : s.rowMoreWrap}>
                    {row.playing ? <PlayingIndicator /> : null}
                    <HojoCardMorePopover
                      open={moreOpenId === row.id}
                      onOpenChange={(open) => setMoreOpenId(open ? row.id : null)}
                      triggerAriaLabel={t('m02MoreAria')}
                      trigger={<PaIconMore size={20} />}
                    >
                      <HojoCardMorePopoverItem
                        icon={<img src={ICON_SKIP_NEXT} alt="" width={24} height={24} />}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {t('m02PlayNext')}
                      </HojoCardMorePopoverItem>
                    </HojoCardMorePopover>
                  </div>
                </div>
              ))}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
