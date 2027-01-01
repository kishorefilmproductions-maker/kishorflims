import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  ExternalLink,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  getYouTubeEmbedUrl,
  MUSIC_TRACKS,
  MusicTrack,
  SEEN_ON_PLATFORMS,
} from '../data/kfpData';
import { formatTimeSec } from '../utils/studioAudio';
import { Reveal } from './KfPrimitives';
import { VinylDisc } from './VinylDisc';

export type PlaybackSource = 'youtube' | 'mp3' | 'synth';

interface MusicSectionProps {
  activeIndex: number;
  onSelectIndex: (idx: number, autoPlay?: boolean) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  elapsedSec: number;
  durationSec: number;
  volume: number;
  muted: boolean;
  playbackSource: PlaybackSource;
  localMp3Name?: string;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
  onSeek: (sec: number) => void;
  onUploadLocalMp3?: (file: File) => void;
  onClearLocalMp3?: () => void;
  onOpenYouTube: (track: MusicTrack) => void;
  onBookMusicVideo: () => void;
  onToast: (msg: string) => void;
}

/**
 * Crisp HD Poster Fallback Chain:
 * 1. User-uploaded live preview (via subtle hover camera icon)
 * 2. track.customPoster (MEDIA_ASSETS.songPosters inside kfpData.ts)
 * 3. YouTube maxresdefault.jpg (1280x720 HD)
 * 4. Automatic fallback if YouTube returns HTTP 200 with a 120x90 grey placeholder
 *    -> sddefault.jpg -> hqdefault.jpg -> matte dark obsidian gradient
 */
function SongPosterLayer({
  track,
  uploadedUrl,
  isActive,
}: {
  track: MusicTrack;
  uploadedUrl?: string;
  isActive: boolean;
}) {
  const candidates = [
    uploadedUrl?.trim(),
    track.customPoster?.trim(),
    track.youtubeId
      ? `https://i.ytimg.com/vi/${track.youtubeId}/maxresdefault.jpg`
      : '',
    track.youtubeId
      ? `https://i.ytimg.com/vi/${track.youtubeId}/sddefault.jpg`
      : '',
    track.youtubeId
      ? `https://i.ytimg.com/vi/${track.youtubeId}/hqdefault.jpg`
      : '',
  ].filter(Boolean) as string[];

  const [step, setStep] = useState(0);
  const candidateKey = candidates.join('|');

  useEffect(() => {
    setStep(0);
  }, [candidateKey]);

  const currentSrc = candidates[step];

  const advanceFallback = () => {
    setStep((prev) => (prev + 1 < candidates.length ? prev + 1 : candidates.length));
  };

  return (
    <div
      aria-hidden={!isActive}
      className="absolute inset-0 transition-opacity duration-500 ease-out"
      style={{ opacity: isActive ? 1 : 0, pointerEvents: 'none' }}
    >
      {currentSrc ? (
        <img
          src={currentSrc}
          alt={track.title}
          referrerPolicy="no-referrer"
          loading={isActive ? 'eager' : 'lazy'}
          onError={advanceFallback}
          onLoad={(e) => {
            // YouTube serves a 120x90 grey placeholder when maxresdefault is missing
            if (
              currentSrc.includes('i.ytimg.com') &&
              e.currentTarget.naturalWidth <= 120
            ) {
              advanceFallback();
            }
          }}
          className="w-full h-full object-cover object-center"
          style={track.filter ? { filter: track.filter } : undefined}
        />
      ) : (
        <div
          aria-hidden="true"
          className="w-full h-full"
          style={{
            background: 'linear-gradient(155deg, #1d1a17 0%, #0e0d0c 100%)',
          }}
        />
      )}
    </div>
  );
}

export function MusicSection({
  activeIndex,
  onSelectIndex,
  isPlaying,
  onTogglePlay,
  elapsedSec,
  durationSec,
  volume,
  muted,
  onVolumeChange,
  onToggleMute,
  onSeek,
  onOpenYouTube,
  onBookMusicVideo,
  onToast,
}: MusicSectionProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [customPosters, setCustomPosters] = useState<Record<string, string>>({});
  const customPostersRef = useRef<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    customPostersRef.current = customPosters;
  }, [customPosters]);

  useEffect(() => {
    return () => {
      Object.values(customPostersRef.current).forEach((url) => {
        URL.revokeObjectURL(url);
      });
    };
  }, []);

  const track = MUSIC_TRACKS[activeIndex] ?? MUSIC_TRACKS[0];
  const cueTrack =
    hoveredIdx !== null && hoveredIdx !== activeIndex
      ? MUSIC_TRACKS[hoveredIdx]
      : null;
  const displayTrack = cueTrack ?? track;

  const progressPct =
    durationSec > 0 ? Math.min(100, (elapsedSec / durationSec) * 100) : 0;

  const hasYouTube = Boolean(getYouTubeEmbedUrl(track.youtubeUrl));
  const hasYouTubeMusic = Boolean(
    track.youtubeMusicUrl && track.youtubeMusicUrl.trim()
  );
  const hasSpotify = Boolean(track.spotifyUrl && track.spotifyUrl.trim());

  const handleSeekClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || durationSec <= 0) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeek(ratio * durationSec);
  };

  const handlePosterPicked = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const code = track.code;
    setCustomPosters((prev) => {
      if (prev[code]) {
        URL.revokeObjectURL(prev[code]);
      }
      return { ...prev, [code]: objectUrl };
    });
    onToast(`Updated poster for ${track.title}.`);
    e.target.value = '';
  };

  const handlePrev = () => {
    onSelectIndex(
      (activeIndex - 1 + MUSIC_TRACKS.length) % MUSIC_TRACKS.length,
      true
    );
  };

  const handleNext = () => {
    onSelectIndex((activeIndex + 1) % MUSIC_TRACKS.length, true);
  };

  return (
    <section
      id="music"
      className="relative py-20 sm:py-28 overflow-x-clip"
      style={{
        backgroundColor: 'var(--bg)',
        borderBottom: '1px solid var(--line)',
      }}
    >
      <div className="kfp-edge">
        {/* Section Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="kfp-section-eyebrow">
              01 · @kishorefilmproductions
            </div>
            <h2 className="kfp-h-stack">
              <span className="block kfp-h-thin">Signature</span>
              <span className="block kfp-h-black">Sounds.</span>
            </h2>
          </div>

          <div className="kfp-section-meta md:text-right">
            7 Verified YouTube Releases
          </div>
        </Reveal>

        {/* Main 2-Part Exact Studio Layout */}
        <div className="music-layout">
          {/* LEFT: 700x560 Stage — Square Cover (80%) + Peeking Spinning Vinyl (74.3%) */}
          <Reveal className="music-art-col flex flex-col gap-6">
            <div className="music-art">
              {/* Peeking Glossy 12-Inch LP */}
              <div
                className={`music-art__disc ${isPlaying ? 'is-playing' : ''}`}
              >
                <VinylDisc
                  isPlaying={isPlaying}
                  fastSpin
                  sideLabel="KFP LP"
                  labelTitle={track.title}
                  labelSub={track.code}
                />
              </div>

              {/* Square 1:1 Crossfading Cover Poster */}
              <div className="music-art__cover">
                {MUSIC_TRACKS.map((item, idx) => (
                  <SongPosterLayer
                    key={item.code}
                    track={item}
                    uploadedUrl={customPosters[item.code]}
                    isActive={idx === activeIndex}
                  />
                ))}

                {/* Subtle bottom contrast vignette */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0e0d0c]/88 via-[#0e0d0c]/12 to-transparent pointer-events-none z-[3]"
                />

                {/* Minimal top-left track code */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-[4]">
                  <span
                    className="font-mono-tab text-[10px] font-bold tracking-[0.22em] uppercase px-2.5 py-1 rounded-full text-[var(--cream)]"
                    style={{
                      backgroundColor: 'rgba(14, 13, 12, 0.72)',
                      border: '1px solid var(--line-2)',
                    }}
                  >
                    {track.code}
                  </span>
                  <span className="font-mono-tab text-[10px] font-semibold tracking-[0.16em] uppercase text-[#e6dec8]">
                    {track.views}
                  </span>
                </div>

                {/* Minimal cover caption */}
                <div className="absolute bottom-5 left-5 right-14 text-[#f5edd8] pointer-events-none z-[4]">
                  <div className="text-lg sm:text-2xl font-black tracking-tight leading-tight">
                    {track.title}
                  </div>
                  <div className="text-xs text-[#cfc7b4] mt-1 line-clamp-1">
                    {track.artist}
                  </div>
                </div>

                {/* Subtle Hover-Only Image Swap Button */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label={`Swap poster image for ${track.title}`}
                  title="Swap poster image"
                  className="music-art__swap"
                >
                  <Camera className="w-4 h-4" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePosterPicked}
                  className="sr-only"
                />
              </div>
            </div>

            {/* Minimal Action Row Below Cover */}
            <div className="flex flex-wrap items-center gap-2.5 max-w-[560px]">
              {hasYouTube && (
                <button
                  type="button"
                  onClick={() => onOpenYouTube(track)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono-tab text-[10px] font-bold tracking-[0.16em] uppercase transition-opacity hover:opacity-90 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--acc)',
                    color: 'var(--ink)',
                  }}
                >
                  Watch Video ↗
                </button>
              )}
              {hasYouTubeMusic && (
                <a
                  href={track.youtubeMusicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono-tab text-[10px] font-bold tracking-[0.16em] uppercase transition-colors hover:bg-[var(--surface-2)] text-[var(--cream)]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--line-2)',
                  }}
                >
                  YouTube Music ↗
                </a>
              )}
              {hasSpotify && (
                <a
                  href={track.spotifyUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono-tab text-[10px] font-bold tracking-[0.16em] uppercase transition-colors hover:bg-[var(--surface-2)] text-[var(--cream)]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--line-2)',
                  }}
                >
                  Spotify
                  <ExternalLink className="w-3 h-3 text-[var(--acc)]" />
                </a>
              )}
            </div>
          </Reveal>

          {/* RIGHT: Exact Deck Controls + Large Now Playing + Single 7-Song Lineup */}
          <Reveal delay={90} className="music-deck-col">
            {/* Transport + Status Display */}
            <div className="mb-9">
              <div className="flex flex-wrap items-center justify-between gap-5 mb-6">
                <div className="music-controls">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous song"
                    className="music-btn"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={onTogglePlay}
                    aria-label={isPlaying ? 'Pause song' : 'Play song'}
                    className="music-btn--play"
                  >
                    {isPlaying ? (
                      <Pause className="w-5 h-5 fill-current" />
                    ) : (
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next song"
                    className="music-btn"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Mute & Volume */}
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={onToggleMute}
                    aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-[var(--surface-2)] cursor-pointer"
                    style={{
                      border: '1px solid var(--line-2)',
                      color: muted ? 'var(--faint)' : 'var(--cream)',
                    }}
                  >
                    {muted || volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={muted ? 0 : volume}
                    onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                    aria-label="Audio volume"
                    className="w-24 h-1 rounded-full cursor-pointer accent-[var(--acc)]"
                  />
                </div>
              </div>

              {/* Status Eyebrow */}
              <div className="music-status">
                {cueTrack
                  ? `CUE · ${cueTrack.code}`
                  : `${isPlaying ? 'NOW PLAYING' : 'PAUSED'} · ${track.code}`}
              </div>

              {/* Large Now Playing Title */}
              <div className="music-now-title">{displayTrack.title}</div>

              {/* Artist Subtitle */}
              <div className="text-sm text-[var(--muted)] mt-1.5">
                {displayTrack.artist}
              </div>

              {/* Large Thin Elapsed Timer + Total Length Suffix */}
              <div className="flex items-baseline gap-2 mt-5 mb-3">
                <span className="music-timer">
                  {formatTimeSec(cueTrack ? 25 : elapsedSec)}
                </span>
                <span className="music-timer__total">
                  / {cueTrack ? cueTrack.duration : formatTimeSec(durationSec)}
                </span>
              </div>

              {/* Clickable Seek Bar */}
              <div
                role="slider"
                tabIndex={0}
                aria-label="Seek track position"
                aria-valuemin={0}
                aria-valuemax={Math.round(durationSec)}
                aria-valuenow={Math.round(elapsedSec)}
                onClick={handleSeekClick}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') {
                    onSeek(Math.min(durationSec, elapsedSec + 5));
                  }
                  if (e.key === 'ArrowLeft') {
                    onSeek(Math.max(0, elapsedSec - 5));
                  }
                }}
                className="group relative w-full h-4 flex items-center cursor-pointer"
              >
                <div
                  className="w-full h-[2px] rounded-full overflow-hidden"
                  style={{ backgroundColor: 'rgba(245, 237, 216, 0.16)' }}
                >
                  <div
                    className="h-full rounded-full transition-[width] duration-150 ease-linear"
                    style={{
                      width: `${progressPct}%`,
                      backgroundColor: 'var(--acc)',
                    }}
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute w-3 h-3 rounded-full -translate-x-1/2 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity shadow"
                  style={{
                    left: `${progressPct}%`,
                    backgroundColor: '#f5edd8',
                    border: '2px solid var(--acc)',
                  }}
                />
              </div>
            </div>

            {/* Single Clean Ordered 7-Song Lineup (TOP SONGS) */}
            <div>
              <h3 className="music-list__head">TOP SONGS</h3>
              <ol className="flex flex-col">
                {MUSIC_TRACKS.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <li key={item.code}>
                      <button
                        type="button"
                        onClick={() => onSelectIndex(idx, true)}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onMouseLeave={() => setHoveredIdx(null)}
                        className={`music-row ${active ? 'is-active' : ''}`}
                      >
                        {active && (
                          <span
                            aria-hidden="true"
                            className="music-row__fill"
                            style={{ width: `${progressPct}%` }}
                          />
                        )}
                        <span className="music-row__num">{item.code}</span>
                        <span className="music-row__title">{item.title}</span>
                        <span className="music-row__meta">
                          {active && isPlaying ? (
                            <Play className="w-3.5 h-3.5 fill-current" />
                          ) : (
                            `${item.views} · ${item.duration}`
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Reveal>
        </div>

        {/* Bottom Streaming Tags + Book a Music Video CTA */}
        <Reveal
          className="mt-12 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          delay={120}
        >
          <div className="flex flex-wrap items-center gap-2">
            {SEEN_ON_PLATFORMS.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => onToast(`${p.name}: ${p.note}`)}
                className="px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-colors hover:bg-[var(--surface-2)] cursor-pointer text-[var(--muted)]"
                style={{
                  backgroundColor: 'var(--surface)',
                  boxShadow: 'inset 0 0 0 1px var(--line)',
                }}
              >
                {p.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onBookMusicVideo}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-bold tracking-[0.14em] uppercase transition-transform hover:-translate-y-0.5 cursor-pointer shrink-0 whitespace-nowrap"
            style={{
              backgroundColor: 'var(--acc)',
              color: 'var(--ink)',
            }}
          >
            Book a Music Video
            <ArrowRight className="w-4 h-4" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
