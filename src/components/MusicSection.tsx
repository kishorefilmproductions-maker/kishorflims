import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Pause,
  Play,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  getYouTubeEmbedUrl,
  MUSIC_CRAFT_ITEMS,
  MUSIC_TRACKS,
  MusicTrack,
  SEEN_ON_PLATFORMS,
} from '../data/kfpData';
import { formatTimeSec } from '../utils/studioAudio';
import { MediaSlot, Reveal, TiltCard } from './KfPrimitives';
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
  onUploadLocalMp3: (file: File) => void;
  onClearLocalMp3: () => void;
  onOpenYouTube: (track: MusicTrack) => void;
  onBookMusicVideo: () => void;
  onToast: (msg: string) => void;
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
  playbackSource,
  localMp3Name,
  onVolumeChange,
  onToggleMute,
  onSeek,
  onUploadLocalMp3,
  onClearLocalMp3,
  onOpenYouTube,
  onBookMusicVideo,
  onToast,
}: MusicSectionProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedCraftCode, setSelectedCraftCode] = useState<string | null>(null);

  const track = MUSIC_TRACKS[activeIndex] ?? MUSIC_TRACKS[0];
  const cueTrack = hoveredIdx !== null && hoveredIdx !== activeIndex ? MUSIC_TRACKS[hoveredIdx] : null;
  const activeCraft = selectedCraftCode
    ? MUSIC_CRAFT_ITEMS.find((c) => c.code === selectedCraftCode) ?? null
    : null;

  const progressPct =
    durationSec > 0 ? Math.min(100, (elapsedSec / durationSec) * 100) : 0;

  const hasYouTube = Boolean(getYouTubeEmbedUrl(track.youtubeUrl));
  const hasYouTubeMusic = Boolean(track.youtubeMusicUrl && track.youtubeMusicUrl.trim());
  const hasSpotify = Boolean(track.spotifyUrl && track.spotifyUrl.trim());
  const hasConfiguredMp3 = Boolean(track.audioUrl && track.audioUrl.trim());

  const handleSeekClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || durationSec <= 0) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeek(ratio * durationSec);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadLocalMp3(file);
    }
    e.target.value = '';
  };

  const handlePrev = () => {
    onSelectIndex((activeIndex - 1 + MUSIC_TRACKS.length) % MUSIC_TRACKS.length, isPlaying);
  };

  const handleNext = () => {
    onSelectIndex((activeIndex + 1) % MUSIC_TRACKS.length, isPlaying);
  };

  const renderRow = (item: (typeof MUSIC_TRACKS)[number], idx: number) => {
    const active = activeIndex === idx;
    return (
      <li key={item.code} className="relative">
        <button
          type="button"
          onClick={() => onSelectIndex(idx, true)}
          onMouseEnter={() => setHoveredIdx(idx)}
          onMouseLeave={() => setHoveredIdx(null)}
          className="track-row relative w-full text-left px-3.5 py-3 flex items-center gap-3 transition-colors cursor-pointer overflow-hidden"
          style={
            {
              '--p': `${progressPct}%`,
              backgroundColor: active ? 'var(--acc)' : 'transparent',
              color: active ? 'var(--ink)' : 'var(--cream)',
              borderBottom: active ? '1px solid transparent' : '1px solid var(--line)',
            } as React.CSSProperties
          }
        >
          {/* Dark translucent left-to-right progress sweep on active row */}
          {active && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 transition-[width] duration-200 ease-linear"
              style={{
                width: 'var(--p)',
                backgroundColor: 'rgba(18, 17, 16, 0.24)',
              }}
            />
          )}

          <span
            className="relative z-10 font-mono-tab text-xs font-bold shrink-0"
            style={{ color: active ? 'var(--ink)' : 'var(--faint)' }}
          >
            {item.code}
          </span>
          <span className="track-row__name relative z-10 flex-1 min-w-0">
            <span
              className="block text-[13px] font-bold leading-snug"
              style={{ color: active ? 'var(--ink)' : 'var(--cream)' }}
            >
              {item.title}
            </span>
            <span
              className="block text-[11px] leading-snug mt-0.5 whitespace-normal"
              style={{
                color: active ? 'rgba(18, 17, 16, 0.78)' : 'var(--faint)',
              }}
            >
              {item.subtitle}
            </span>
          </span>

          {/* Right side: ▶ / ❚❚ icon replaces duration on active row */}
          <span
            className="track-row__meta relative z-10 shrink-0 font-mono-tab text-[10px] flex items-center justify-center"
            style={{ color: active ? 'var(--ink)' : 'var(--faint)' }}
          >
            {active ? (
              isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )
            ) : (
              item.duration
            )}
          </span>
        </button>
      </li>
    );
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
        {/* Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span
                className="font-mono-tab text-xs font-bold tracking-[0.2em]"
                style={{ color: 'var(--acc)' }}
              >
                01
              </span>
              <span
                className="w-8 h-px"
                style={{ backgroundColor: 'var(--acc)' }}
                aria-hidden="true"
              />
              <span className="font-mono-tab text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--faint)]">
                Official Channel · @kishorefilmproductions · Continuous Auto-Play
              </span>
            </div>
            <h2>
              <span className="block kfp-h-thin text-[clamp(2.1rem,4.4vw,3.8rem)]">
                Signature
              </span>
              <span className="block kfp-h-black text-[clamp(2.35rem,5vw,4.35rem)]">
                Sounds<span style={{ color: 'var(--acc)' }}>.</span>
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[var(--muted)] max-w-[46ch] leading-relaxed">
            Tap any of the 7 verified releases from the official Kishore Film
            Productions YouTube channel to play immediately—when one finishes,
            the next song rolls automatically.
          </p>
        </Reveal>

        {/* 2-Column Asymmetric Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: 3D Tilt Square 1:1 Sleeve + Physical Sliding Vinyl Disc */}
          <Reveal className="lg:col-span-5 flex flex-col gap-5">
            <div className="relative flex items-center justify-start pr-16 sm:pr-28 lg:pr-20 py-3">
              {/* Physical Sliding Vinyl Disc: translateX(13.5%) paused -> translateX(34.6%) playing */}
              <div
                className="absolute left-0 top-1/2 w-[78%] max-w-[350px] aspect-square pointer-events-none"
                style={{
                  transform: `translateY(-50%) translateX(${isPlaying ? '34.6%' : '13.5%'})`,
                  transition: 'transform 0.7s cubic-bezier(0.6, 0, 0.2, 1)',
                }}
              >
                <VinylDisc
                  isPlaying={isPlaying}
                  fastSpin
                  sideLabel={`SIDE ${track.side}`}
                  labelTitle={track.title}
                  labelSub={track.code}
                />
              </div>

              {/* 3D Tilt Square 1:1 Artwork Sleeve */}
              <TiltCard
                maxTilt={7}
                className="relative z-10 w-[80%] max-w-[380px] aspect-square rounded-2xl overflow-hidden shadow-[0_28px_68px_rgba(0,0,0,0.68)]"
              >
                <div
                  className="w-full h-full"
                  style={{ boxShadow: 'inset 0 0 0 1px var(--line-2)' }}
                >
                  <MediaSlot
                    src={track.image}
                    alt={track.title}
                    slotCode={track.slotCode}
                    filter={track.filter}
                    className="w-full h-full"
                    fallbackTitle={track.title}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0e0d0c]/92 via-[#0e0d0c]/20 to-transparent"
                  />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[#f5edd8]">
                    <span
                      className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase px-2.5 py-1 rounded-full"
                      style={{
                        backgroundColor: 'rgba(14,13,12,0.72)',
                        border: '1px solid var(--line-2)',
                      }}
                    >
                      {track.code} · Side {track.side}
                    </span>
                    <span className="font-mono-tab text-[10px] font-semibold tracking-[0.12em] uppercase text-[#cfc7b4]">
                      {track.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 text-[#f5edd8]">
                    <div className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
                      {track.title}
                    </div>
                    <div className="text-xs text-[#cfc7b4] mt-1">
                      {track.subtitle}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>

            {/* Active Caption Well */}
            <div className="kfp-card-well rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span
                  className="font-mono-tab text-[10px] font-bold tracking-[0.16em] uppercase"
                  style={{ color: 'var(--acc)' }}
                >
                  {playbackSource === 'youtube'
                    ? `YouTube Playlist · ${isPlaying ? 'Playing' : 'Ready'}`
                    : playbackSource === 'mp3' && (localMp3Name || hasConfiguredMp3)
                      ? `MP3 Audio · ${isPlaying ? 'Playing' : 'Ready'}`
                      : `Preview Synth · ${isPlaying ? 'Active' : 'Standby'}`}
                </span>
                <span className="font-mono-tab text-xs text-[var(--faint)]">
                  {formatTimeSec(elapsedSec)} / {formatTimeSec(durationSec)}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--muted)] mb-3.5">
                {track.note}
              </p>

              {/* Action Pills: Watch Video ↗ | YouTube Music ↗ | Spotify | Local MP3 */}
              <div className="flex flex-wrap items-center gap-2">
                {hasYouTube && (
                  <button
                    type="button"
                    onClick={() => onOpenYouTube(track)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono-tab text-[10px] font-bold tracking-[0.14em] uppercase transition-colors hover:opacity-90 cursor-pointer"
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
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono-tab text-[10px] font-bold tracking-[0.14em] uppercase transition-colors hover:bg-[var(--surface-2)] text-[var(--cream)]"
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
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono-tab text-[10px] font-bold tracking-[0.14em] uppercase transition-colors hover:bg-[var(--surface-2)] text-[var(--cream)]"
                    style={{
                      backgroundColor: 'var(--surface)',
                      border: '1px solid var(--line-2)',
                    }}
                  >
                    Spotify
                    <ExternalLink className="w-3 h-3 text-[var(--acc)]" />
                  </a>
                )}
                {localMp3Name && (
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-tab text-[10px] font-semibold max-w-full text-[var(--cream)]"
                    style={{
                      backgroundColor: 'var(--acc-soft)',
                      border: '1px solid var(--acc-ring)',
                    }}
                  >
                    <span className="truncate max-w-[180px]">
                      Local: {localMp3Name}
                    </span>
                    <button
                      type="button"
                      onClick={onClearLocalMp3}
                      aria-label="Remove local MP3"
                      className="hover:text-[var(--acc)] cursor-pointer shrink-0"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            </div>
          </Reveal>

          {/* RIGHT: Transport Bar + Volume/Mute + Ghost Code + 12-Row List */}
          <Reveal delay={90} className="lg:col-span-7 relative">
            <div className="kfp-card relative rounded-2xl p-6 sm:p-8 overflow-hidden">
              {/* Outlined Ghost Code */}
              <div
                aria-hidden="true"
                className="kfp-ghost absolute -top-3 right-5 text-[clamp(5.5rem,11vw,9.5rem)]"
              >
                {cueTrack ? cueTrack.code : track.code}
              </div>

              {/* Transport Bar */}
              <div
                className="transport relative z-10 flex flex-col gap-4 pb-6"
                style={{ borderBottom: '1px solid var(--line)' }}
              >
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous track"
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-[var(--surface-2)] cursor-pointer"
                      style={{
                        border: '1px solid var(--line-2)',
                        color: 'var(--cream)',
                      }}
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onTogglePlay}
                      aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
                      className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--acc)',
                        color: 'var(--ink)',
                      }}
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
                      aria-label="Next track"
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-[var(--surface-2)] cursor-pointer"
                      style={{
                        border: '1px solid var(--line-2)',
                        color: 'var(--cream)',
                      }}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Live Deck Status / Hover CUE Preview */}
                  <div className="transport__info flex-1 min-w-[200px]">
                    <div className="flex items-center gap-2.5 mb-1">
                      <div className="flex items-end gap-[3px] h-4 shrink-0" aria-hidden="true">
                        {[0, 140, 290, 90, 220].map((d, i) => (
                          <span
                            key={i}
                            className={`w-[3px] rounded-full kfp-eq-bar ${
                              !isPlaying ? 'kfp-eq-paused' : ''
                            }`}
                            style={{
                              height: i % 2 === 0 ? '100%' : '68%',
                              backgroundColor: cueTrack ? 'var(--cream)' : 'var(--acc)',
                              animationDelay: `${d}ms`,
                            }}
                          />
                        ))}
                      </div>
                      <span
                        className="transport__title font-mono-tab text-[11px] font-bold tracking-[0.14em] uppercase"
                        style={{ color: cueTrack ? 'var(--acc)' : 'var(--cream)' }}
                      >
                        {cueTrack
                          ? `CUE · ${cueTrack.code} · ${cueTrack.title}`
                          : `${isPlaying ? 'NOW PLAYING' : 'PAUSED'} · ${track.code} · ${track.title}`}
                      </span>
                    </div>
                    <div className="font-mono-tab text-[10px] tracking-[0.1em] uppercase text-[var(--faint)]">
                      {cueTrack
                        ? `Click to play ${cueTrack.code} · ${cueTrack.artist}`
                        : playbackSource === 'youtube'
                          ? `${formatTimeSec(elapsedSec)} / ${formatTimeSec(durationSec)} · ${track.meta} · Auto-Next On`
                          : playbackSource === 'mp3' && (localMp3Name || hasConfiguredMp3)
                            ? `${formatTimeSec(elapsedSec)} / ${formatTimeSec(durationSec)} · ${localMp3Name ? 'Local MP3 Loaded' : 'Streaming MP3'}`
                            : 'Preview Synth Fallback · YouTube unavailable'}
                    </div>
                  </div>

                  {/* Mute & Volume Control */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={onToggleMute}
                      aria-label={muted ? 'Unmute studio audio' : 'Mute studio audio'}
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
                      className="w-20 h-1 rounded-full cursor-pointer accent-[var(--acc)]"
                    />
                  </div>
                </div>

                {/* Clickable Seek Bar + Test Local MP3 Pill */}
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2.5 flex-1 min-w-[200px]">
                    <span className="font-mono-tab text-[10px] text-[var(--faint)] w-9 shrink-0">
                      {formatTimeSec(elapsedSec)}
                    </span>
                    <div
                      role="slider"
                      tabIndex={0}
                      aria-label="Seek track position"
                      aria-valuemin={0}
                      aria-valuemax={Math.round(durationSec)}
                      aria-valuenow={Math.round(elapsedSec)}
                      onClick={handleSeekClick}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') onSeek(Math.min(durationSec, elapsedSec + 5));
                        if (e.key === 'ArrowLeft') onSeek(Math.max(0, elapsedSec - 5));
                      }}
                      className="group relative flex-1 h-4 flex items-center cursor-pointer"
                    >
                      <div
                        className="w-full h-1.5 rounded-full overflow-hidden"
                        style={{ backgroundColor: 'rgba(245, 237, 216, 0.14)' }}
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
                    <span className="font-mono-tab text-[10px] text-[var(--faint)] w-9 text-right shrink-0">
                      {formatTimeSec(durationSec)}
                    </span>
                  </div>

                  <label
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono-tab text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--cream)] hover:bg-[var(--surface-2)] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                    style={{
                      backgroundColor: 'var(--well)',
                      border: '1px solid var(--line-2)',
                    }}
                  >
                    <Upload className="w-3 h-3 text-[var(--acc)]" />
                    + Test Local MP3
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              {/* 2-Column Side A (A1–A7 Real YouTube Songs) / Side B (B1–B5 Music Craft) */}
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                <div>
                  <h3
                    className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--faint)] pb-2.5"
                    style={{ borderBottom: '1px solid var(--line)' }}
                  >
                    Side A · Top Songs (A1–A7)
                  </h3>
                  <ul className="flex flex-col">
                    {MUSIC_TRACKS.map((item, idx) => renderRow(item, idx))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between gap-5">
                  <div>
                    <h3
                      className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--faint)] pb-2.5"
                      style={{ borderBottom: '1px solid var(--line)' }}
                    >
                      Side B · Music Craft (B1–B5)
                    </h3>
                    <ul className="flex flex-col">
                      {MUSIC_CRAFT_ITEMS.map((item) => {
                        const selected = selectedCraftCode === item.code;
                        return (
                          <li key={item.code}>
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedCraftCode((prev) =>
                                  prev === item.code ? null : item.code
                                )
                              }
                              className="track-row w-full text-left px-3.5 py-3 flex items-center gap-3 transition-colors cursor-pointer hover:bg-[var(--surface-2)]/60"
                              style={{
                                backgroundColor: selected
                                  ? 'var(--acc-soft)'
                                  : 'transparent',
                                color: 'var(--cream)',
                                borderBottom: '1px solid var(--line)',
                              }}
                            >
                              <span
                                className="font-mono-tab text-xs font-bold shrink-0"
                                style={{
                                  color: selected ? 'var(--acc)' : 'var(--faint)',
                                }}
                              >
                                {item.code}
                              </span>
                              <span className="track-row__name flex-1 min-w-0">
                                <span className="block text-[13px] font-bold leading-snug text-[var(--cream)]">
                                  {item.title}
                                </span>
                                <span className="block text-[11px] leading-snug mt-0.5 text-[var(--faint)] whitespace-normal">
                                  {item.subtitle}
                                </span>
                              </span>
                              <span className="track-row__meta shrink-0 font-mono-tab text-[10px] text-[var(--faint)]">
                                {selected ? '−' : '+'}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Subtle Side B Capability Detail Note */}
                  <div
                    className="rounded-xl p-4"
                    style={{
                      backgroundColor: 'var(--well)',
                      boxShadow: 'inset 0 0 0 1px var(--line)',
                    }}
                  >
                    <div
                      className="font-mono-tab text-[9px] font-bold tracking-[0.18em] uppercase mb-1.5"
                      style={{ color: 'var(--acc)' }}
                    >
                      {activeCraft
                        ? `${activeCraft.code} · ${activeCraft.title}`
                        : 'Music Production Scope'}
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--muted)]">
                      {activeCraft
                        ? activeCraft.note
                        : 'Tap any B1–B5 capability above to preview what our Mumbai music unit handles—without interrupting your playing track.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Streaming Tags + Book a Music Video CTA */}
        <Reveal
          className="mt-10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          delay={120}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-tab text-[10px] font-bold tracking-[0.18em] uppercase text-[var(--faint)] mr-1">
              Release Ecosystem:
            </span>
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
