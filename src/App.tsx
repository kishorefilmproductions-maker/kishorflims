import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ACCENT_THEMES,
  AccentTheme,
  FIRDOUS_FEATURE,
  FILM_FRAMES,
  FilmFrame,
  MEDIA_ASSETS,
  MUSIC_TRACKS,
  MusicTrack,
  PortfolioTab,
  SpotlightCard,
} from './data/kfpData';
import { getTrackDurationSec, studioAudio } from './utils/studioAudio';
import { TRACK_START_SEC, ytPlaylistEngine } from './utils/ytPlaylistEngine';
import { NavbarDrawer } from './components/NavbarDrawer';
import { HeroSection } from './components/HeroSection';
import { MusicSection, PlaybackSource } from './components/MusicSection';
import { MusicJourneySection } from './components/MusicJourneySection';
import { FilmsStageSection } from './components/FilmsStageSection';
import { FooterSection } from './components/FooterSection';
import { FilmsProductionPage } from './pages/FilmsProductionPage';
import { AboutPage } from './pages/AboutPage';
import { AwardsGalleryPage } from './pages/AwardsGalleryPage';
import { ContactPage } from './pages/ContactPage';
import { Reveal } from './components/KfPrimitives';
import {
  DetailModal,
  DetailModalData,
  EnquiryModal,
  ToastBanner,
  VideoModal,
  VideoModalData,
} from './components/KfpModals';

const STORAGE_ACCENT = 'kfp_obsidian_accent';
const VALID_ACCENTS = new Set<AccentTheme>(ACCENT_THEMES.map((t) => t.id));

export default function App() {
  const [accent, setAccent] = useState<AccentTheme>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ACCENT) as AccentTheme | null;
      if (saved && VALID_ACCENTS.has(saved)) {
        return saved;
      }
    } catch {
      // ignore storage issues
    }
    return 'terracotta';
  });

  type AppRoute = 'home' | 'films-production' | 'about' | 'awards-gallery' | 'contact';

  const resolveHashRoute = (): AppRoute => {
    if (typeof window === 'undefined') return 'home';
    const hash = window.location.hash;
    if (hash.startsWith('#/films-production')) return 'films-production';
    if (hash.startsWith('#/about')) return 'about';
    if (hash.startsWith('#/awards-gallery')) return 'awards-gallery';
    if (hash.startsWith('#/contact')) return 'contact';
    return 'home';
  };

  const [route, setRoute] = useState<AppRoute>(resolveHashRoute);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Sync hash changes (#/ <-> #/films-production <-> #/about <-> #/awards-gallery <-> #/contact)
  useEffect(() => {
    const syncHash = () => {
      setRoute(resolveHashRoute());
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const navigateRoute = useCallback((next: AppRoute) => {
    const targetHash =
      next === 'films-production'
        ? '#/films-production'
        : next === 'about'
          ? '#/about'
          : next === 'awards-gallery'
            ? '#/awards-gallery'
            : next === 'contact'
              ? '#/contact'
              : '#/';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);
  const [trackIdx, setTrackIdx] = useState(0);
  // Start paused so browser AudioContext resumes cleanly on user gesture
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(TRACK_START_SEC);
  const [volume, setVolume] = useState(0.65);
  const [muted, setMuted] = useState(false);
  const [playbackSource, setPlaybackSource] = useState<PlaybackSource>('youtube');
  const [liveDurationSec, setLiveDurationSec] = useState<number | null>(null);
  const [ytFailed, setYtFailed] = useState(false);
  const [localMp3Map, setLocalMp3Map] = useState<
    Record<number, { url: string; name: string }>
  >({});
  const localMp3Ref = useRef<Record<number, { url: string; name: string }>>({});
  const trackIdxRef = useRef(0);
  const ytFailedRef = useRef(false);

  const [videoData, setVideoData] = useState<VideoModalData | null>(null);
  const [detailData, setDetailData] = useState<DetailModalData | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySubject, setEnquirySubject] = useState('');

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    trackIdxRef.current = trackIdx;
  }, [trackIdx]);

  useEffect(() => {
    ytFailedRef.current = ytFailed;
  }, [ytFailed]);

  const activeLocalMp3 = localMp3Map[trackIdx];
  const activeTrackSpec = MUSIC_TRACKS[trackIdx] ?? MUSIC_TRACKS[0];
  const durationSec =
    liveDurationSec && liveDurationSec > 0
      ? liveDurationSec
      : activeTrackSpec.durationSec || getTrackDurationSec(trackIdx);

  const getMp3UrlForIndex = useCallback((idx: number) => {
    const localUrl = localMp3Ref.current[idx]?.url;
    if (localUrl) return localUrl;
    const configured = MUSIC_TRACKS[idx]?.audioUrl?.trim();
    return configured || '';
  }, []);

  // Sync accent attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
    try {
      localStorage.setItem(STORAGE_ACCENT, accent);
    } catch {
      // ignore
    }
  }, [accent]);

  // Toggle global `is-playing` class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('is-playing', isPlaying);
  }, [isPlaying]);

  // Bind HTML5 MP3 + YouTube IFrame API listeners & bootstrap hidden player once
  useEffect(() => {
    studioAudio.bindListeners(
      (currentSec, durSec) => {
        setElapsedSec(currentSec);
        if (Number.isFinite(durSec) && durSec > 0) {
          setLiveDurationSec(durSec);
        }
      },
      () => {
        // Advance cleanly to next song in sequence A1..A7..A1
        const nextIdx = (trackIdxRef.current + 1) % MUSIC_TRACKS.length;
        setTrackIdx(nextIdx);
        setElapsedSec(0);
        setLiveDurationSec(null);
        const nextMp3 = getMp3UrlForIndex(nextIdx);
        if (nextMp3) {
          studioAudio.start(nextIdx, nextMp3);
          setPlaybackSource('mp3');
          setIsPlaying(true);
        } else if (MUSIC_TRACKS[nextIdx]?.youtubeId && !ytFailedRef.current) {
          ytPlaylistEngine.loadAndPlay(MUSIC_TRACKS[nextIdx].youtubeId!);
          setPlaybackSource('youtube');
          setIsPlaying(true);
        } else {
          setIsPlaying(false);
        }
      }
    );

    ytPlaylistEngine.bindListeners({
      onState: (state) => {
        if (state === 'playing') {
          setIsPlaying(true);
          setPlaybackSource('youtube');
        } else if (state === 'paused') {
          setIsPlaying(false);
        }
      },
      onTime: (currentSec, durSec) => {
        setElapsedSec(currentSec);
        if (Number.isFinite(durSec) && durSec > 0) {
          setLiveDurationSec(durSec);
        }
      },
      onEnded: () => {
        // Continuous non-stop auto-advance: A1 -> A2 -> ... -> A7 -> A1
        const nextIdx = (trackIdxRef.current + 1) % MUSIC_TRACKS.length;
        const nextTrack = MUSIC_TRACKS[nextIdx];
        setTrackIdx(nextIdx);
        setElapsedSec(TRACK_START_SEC);
        setLiveDurationSec(null);
        const nextMp3 = getMp3UrlForIndex(nextIdx);
        if (nextMp3) {
          ytPlaylistEngine.pause();
          studioAudio.start(nextIdx, nextMp3);
          setPlaybackSource('mp3');
          setIsPlaying(true);
        } else if (nextTrack?.youtubeId) {
          studioAudio.pause();
          ytPlaylistEngine.loadAndPlay(nextTrack.youtubeId);
          setPlaybackSource('youtube');
          setIsPlaying(true);
        } else {
          studioAudio.start(nextIdx);
          setPlaybackSource('synth');
          setIsPlaying(true);
        }
      },
      onError: () => {
        // Graceful fallback to built-in Web Audio synth if embed fails or offline
        setYtFailed(true);
        setPlaybackSource('synth');
        setLiveDurationSec(null);
        studioAudio.start(trackIdxRef.current);
        setIsPlaying(true);
      },
    });

    if (MUSIC_TRACKS[0]?.youtubeId) {
      ytPlaylistEngine.init(MUSIC_TRACKS[0].youtubeId);
    }

    return () => {
      ytPlaylistEngine.destroy();
      studioAudio.pause();
      Object.values(localMp3Ref.current).forEach((entry) => {
        URL.revokeObjectURL(entry.url);
      });
    };
  }, [getMp3UrlForIndex]);

  // Tick elapsed time while playing in synth fallback mode
  useEffect(() => {
    if (!isPlaying || playbackSource !== 'synth') return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= durationSec) {
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isPlaying, playbackSource, durationSec]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  const pauseAudio = useCallback(() => {
    ytPlaylistEngine.pause();
    studioAudio.pause();
    setIsPlaying(false);
  }, []);

  const openTrackYouTube = useCallback(
    (track: MusicTrack) => {
      pauseAudio();
      setVideoData({
        kicker: `${track.code} · Official Music Video · ${track.badge}`,
        title: track.title,
        subtitle: track.subtitle,
        synopsis: track.note,
        credits: `Kishore Film Productions · ${track.artist}`,
        image: track.image,
        youtubeUrl: track.youtubeUrl,
        slotCode: track.slotCode,
      });
    },
    [pauseAudio]
  );

  // 3-Tier Continuous Playback: MP3 (local or configured) -> Hidden YouTube IFrame API -> Synth Fallback
  const playTrackByIndex = useCallback(
    (idx: number, forceLoad = false) => {
      const track = MUSIC_TRACKS[idx] ?? MUSIC_TRACKS[0];
      const mp3Url = getMp3UrlForIndex(idx);
      if (mp3Url) {
        ytPlaylistEngine.pause();
        const mode = studioAudio.start(idx, mp3Url);
        setPlaybackSource(mode);
        setIsPlaying(true);
        return;
      }
      if (track.youtubeId && !ytFailedRef.current) {
        studioAudio.pause();
        setPlaybackSource('youtube');
        if (forceLoad) {
          ytPlaylistEngine.loadAndPlay(track.youtubeId);
        } else {
          ytPlaylistEngine.play(track.youtubeId);
        }
        setIsPlaying(true);
        return;
      }
      ytPlaylistEngine.pause();
      setLiveDurationSec(null);
      studioAudio.start(idx);
      setPlaybackSource('synth');
      setIsPlaying(true);
    },
    [getMp3UrlForIndex]
  );

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pauseAudio();
    } else {
      playTrackByIndex(trackIdx, false);
    }
  }, [isPlaying, pauseAudio, playTrackByIndex, trackIdx]);

  const handleSelectTrack = useCallback(
    (idx: number, autoPlay = true) => {
      if (idx === trackIdx && autoPlay) {
        togglePlay();
        return;
      }
      setTrackIdx(idx);
      setElapsedSec(TRACK_START_SEC);
      setLiveDurationSec(null);
      if (autoPlay) {
        playTrackByIndex(idx, true);
      } else {
        const mp3Url = getMp3UrlForIndex(idx);
        const nextTrack = MUSIC_TRACKS[idx];
        if (mp3Url) {
          setPlaybackSource('mp3');
          ytPlaylistEngine.pause();
          studioAudio.switchTrack(idx, mp3Url);
        } else if (nextTrack?.youtubeId && !ytFailedRef.current) {
          setPlaybackSource('youtube');
          studioAudio.pause();
          ytPlaylistEngine.cue(nextTrack.youtubeId);
        } else {
          setPlaybackSource('synth');
          studioAudio.switchTrack(idx);
        }
      }
    },
    [trackIdx, togglePlay, playTrackByIndex, getMp3UrlForIndex]
  );

  const handleSeek = useCallback(
    (sec: number) => {
      const clamped = Math.max(0, Math.min(durationSec, sec));
      setElapsedSec(clamped);
      if (playbackSource === 'youtube') {
        ytPlaylistEngine.seek(clamped);
      } else if (playbackSource === 'mp3') {
        studioAudio.seek(clamped);
      }
    },
    [playbackSource, durationSec]
  );

  const handleUploadLocalMp3 = useCallback(
    (file: File) => {
      const url = URL.createObjectURL(file);
      const prev = localMp3Ref.current[trackIdx];
      if (prev) {
        URL.revokeObjectURL(prev.url);
      }
      const nextMap = {
        ...localMp3Ref.current,
        [trackIdx]: { url, name: file.name },
      };
      localMp3Ref.current = nextMap;
      setLocalMp3Map(nextMap);
      setElapsedSec(0);
      setLiveDurationSec(null);
      ytPlaylistEngine.pause();
      studioAudio.start(trackIdx, url);
      setPlaybackSource('mp3');
      setIsPlaying(true);
      showToast(`Loaded local audio "${file.name}" for ${MUSIC_TRACKS[trackIdx].code}.`);
    },
    [trackIdx, showToast]
  );

  const handleClearLocalMp3 = useCallback(() => {
    const prev = localMp3Ref.current[trackIdx];
    if (!prev) return;
    URL.revokeObjectURL(prev.url);
    const nextMap = { ...localMp3Ref.current };
    delete nextMap[trackIdx];
    localMp3Ref.current = nextMap;
    setLocalMp3Map(nextMap);
    pauseAudio();
    setElapsedSec(0);
    setLiveDurationSec(null);
    const configuredUrl = MUSIC_TRACKS[trackIdx]?.audioUrl?.trim() || '';
    if (configuredUrl) {
      setPlaybackSource('mp3');
      studioAudio.switchTrack(trackIdx, configuredUrl);
    } else if (MUSIC_TRACKS[trackIdx]?.youtubeId && !ytFailedRef.current) {
      setPlaybackSource('youtube');
      ytPlaylistEngine.cue(MUSIC_TRACKS[trackIdx].youtubeId!);
    } else {
      setPlaybackSource('synth');
      studioAudio.switchTrack(trackIdx);
    }
    showToast(`Cleared local MP3 from ${MUSIC_TRACKS[trackIdx].code}.`);
  }, [trackIdx, pauseAudio, showToast]);

  const handleVolumeChange = useCallback((next: number) => {
    setVolume(next);
    setMuted(next === 0);
    ytPlaylistEngine.setVolume(next);
    ytPlaylistEngine.setMuted(next === 0);
    studioAudio.setVolume(next);
    studioAudio.setMuted(next === 0);
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      ytPlaylistEngine.setMuted(next);
      studioAudio.setMuted(next);
      return next;
    });
  }, []);

  const openEnquiry = useCallback((subject = 'General Enquiry') => {
    setEnquirySubject(subject);
    setEnquiryOpen(true);
  }, []);

  const openShowreel = useCallback(() => {
    pauseAudio();
    const leadClip = FILM_FRAMES[0];
    setVideoData({
      kicker: `Music Teaser · ${leadClip.timecode}`,
      title: leadClip.title,
      subtitle: leadClip.subtitle,
      synopsis: leadClip.synopsis,
      credits: leadClip.credits,
      image: leadClip.image,
      youtubeUrl: leadClip.youtubeUrl,
      slotCode: leadClip.slotCode,
    });
  }, [pauseAudio]);

  const openFirdous = useCallback(() => {
    pauseAudio();
    setVideoData({
      kicker: 'Priority Feature · Kashmir',
      title: FIRDOUS_FEATURE.title,
      subtitle: FIRDOUS_FEATURE.subtitle,
      synopsis: FIRDOUS_FEATURE.synopsis,
      credits: FIRDOUS_FEATURE.credits,
      image: FIRDOUS_FEATURE.image,
      youtubeUrl: FIRDOUS_FEATURE.youtubeUrl,
      slotCode: FIRDOUS_FEATURE.slotCode,
    });
  }, [pauseAudio]);

  const handleWatchFrame = useCallback(
    (frame: FilmFrame) => {
      pauseAudio();
      setVideoData({
        kicker: `Reel ${frame.code} · ${frame.type}`,
        title: frame.title,
        subtitle: frame.subtitle,
        synopsis: frame.synopsis,
        credits: frame.credits,
        image: frame.image,
        youtubeUrl: frame.youtubeUrl,
        slotCode: frame.slotCode,
      });
    },
    [pauseAudio]
  );

  const handleShareFrame = useCallback(
    (frame: FilmFrame) => {
      const note = `${frame.title} — Kishore Film Productions (${frame.credits})`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(note)
          .then(() => showToast(`Copied frame details for "${frame.title}".`))
          .catch(() => showToast(`Ready to share: ${frame.title}`));
      } else {
        showToast(`Ready to share: ${frame.title}`);
      }
    },
    [showToast]
  );

  const handleWatchTab = useCallback(
    (tab: PortfolioTab) => {
      pauseAudio();
      setVideoData({
        kicker: `${tab.code} · ${tab.kicker}`,
        title: tab.title,
        subtitle: tab.meta,
        synopsis: tab.description,
        credits: 'Kishore Film Productions · Mumbai, India',
        image: tab.image,
        youtubeUrl: tab.youtubeUrl,
        slotCode: tab.slotCode,
      });
    },
    [pauseAudio]
  );

  const handleSelectSpotlight = useCallback((card: SpotlightCard) => {
    setDetailData({
      kicker: `${card.num} · ${card.badge}`,
      title: card.title,
      body: card.fullDetail,
      image: card.image,
      meta: [
        'Kishore Film Productions',
        'Established December 2017 · Mumbai, India',
      ],
    });
  }, []);

  const handleOpenCompanyProfile = useCallback(() => {
    setDetailData({
      kicker: 'Company Profile · Est. December 2017',
      title: 'Kishore Film Productions',
      body: 'An independent Mumbai-based entertainment and production house founded by Karishma Kishore (Founder & Producer, MBA Amity University) and Akshat Joshi (Co-Founder & Co-Producer). Born as a tribute to Karishma’s father, the studio spans music videos, commercials, television, OTT, and feature cinema.',
      image: MEDIA_ASSETS.founderPortrait,
      meta: [
        '55+ Music Videos (including Tere Mere Darmiyaan, Zee Music)',
        '200+ Commercial & Brand Shoots',
        'Priority Feature: FIRDOUS — The Whispers of Valley',
        'Honours: Dadasaheb Phalke Awards (2022 & 2023), LOT 2025, Indian Excellence (2023), Mid-Day',
      ],
    });
  }, []);

  const activeTrack = MUSIC_TRACKS[trackIdx] ?? MUSIC_TRACKS[0];

  return (
    <div
      className={`min-h-screen w-full ${isPlaying ? 'is-playing' : ''}`}
      style={{
        backgroundColor: 'var(--bg)',
        color: 'var(--cream)',
      }}
    >
      <NavbarDrawer
        isOpen={drawerOpen}
        onToggle={() => setDrawerOpen((v) => !v)}
        onClose={() => setDrawerOpen(false)}
        accent={accent}
        onAccentChange={setAccent}
        isPlaying={isPlaying}
        onTogglePlay={togglePlay}
        activeTrack={activeTrack}
        onOpenShowreel={openShowreel}
        onOpenEnquiry={openEnquiry}
        onToast={showToast}
        route={route}
        onNavigateRoute={navigateRoute}
      />

      {route === 'films-production' ? (
        <FilmsProductionPage
          onBackToMusic={() => navigateRoute('home')}
          onNavigateRoute={navigateRoute}
          onWatchTab={handleWatchTab}
          onOpenProfile={handleOpenCompanyProfile}
          onEnquire={openEnquiry}
          onSelectSpotlight={handleSelectSpotlight}
          onDownloadProfile={() =>
            showToast('Company Profile deck available via Enquiry.')
          }
          onToast={showToast}
        />
      ) : route === 'about' ? (
        <AboutPage
          onNavigateRoute={navigateRoute}
          onOpenEnquiry={openEnquiry}
          onOpenProfile={handleOpenCompanyProfile}
          onToast={showToast}
        />
      ) : route === 'awards-gallery' ? (
        <AwardsGalleryPage
          onNavigateRoute={navigateRoute}
          onOpenEnquiry={openEnquiry}
          onToast={showToast}
        />
      ) : route === 'contact' ? (
        <ContactPage
          onNavigateRoute={navigateRoute}
          onOpenEnquiry={openEnquiry}
          onToast={showToast}
        />
      ) : (
        <>
          <main>
            <HeroSection
              isPlaying={isPlaying}
              onTogglePlay={togglePlay}
              activeTrack={activeTrack}
              onOpenShowreel={openShowreel}
              onOpenFirdous={openFirdous}
              onToast={showToast}
            />

            <MusicSection
              activeIndex={trackIdx}
              onSelectIndex={handleSelectTrack}
              isPlaying={isPlaying}
              onTogglePlay={togglePlay}
              elapsedSec={elapsedSec}
              durationSec={durationSec}
              volume={volume}
              muted={muted}
              playbackSource={playbackSource}
              localMp3Name={activeLocalMp3?.name}
              onVolumeChange={handleVolumeChange}
              onToggleMute={handleToggleMute}
              onSeek={handleSeek}
              onUploadLocalMp3={handleUploadLocalMp3}
              onClearLocalMp3={handleClearLocalMp3}
              onOpenYouTube={openTrackYouTube}
              onBookMusicVideo={() => openEnquiry('Music Video Production')}
              onToast={showToast}
            />

            <MusicJourneySection onEnquireMusic={(subj) => openEnquiry(subj)} />

            <FilmsStageSection
              onWatchFrame={handleWatchFrame}
              onShareFrame={handleShareFrame}
            />

            {/* Section 04 · LABELS & BRIDGE (Strictly Music Stats + CTA to Films & Production) */}
            <section
              id="music-bridge"
              className="relative py-16 sm:py-24 overflow-x-clip"
              style={{
                backgroundColor: 'var(--well)',
                borderBottom: '1px solid var(--line)',
              }}
            >
              <div className="kfp-edge">
                <Reveal>
                  <div
                    className="rounded-[18px] p-7 sm:p-11 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
                    style={{
                      backgroundColor: '#1b1a18',
                      border: '1px solid rgba(245, 237, 216, 0.14)',
                      boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
                    }}
                  >
                    <div className="lg:col-span-7">
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className="font-mono-tab text-xs font-bold tracking-[0.2em]"
                          style={{ color: 'var(--acc)' }}
                        >
                          04
                        </span>
                        <span
                          className="w-8 h-px"
                          style={{ backgroundColor: 'var(--acc)' }}
                          aria-hidden="true"
                        />
                        <span className="font-mono-tab text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--faint)]">
                          Labels &amp; Stats
                        </span>
                      </div>

                      <h2 className="kfp-h-stack mb-6">
                        <span className="block kfp-h-thin">
                          Labels &amp;
                        </span>
                        <span className="block kfp-h-black">
                          Bridge.
                        </span>
                      </h2>

                      <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-xl">
                        <div
                          className="rounded-xl p-4"
                          style={{
                            backgroundColor: '#121110',
                            border: '1px solid rgba(245, 237, 216, 0.12)',
                          }}
                        >
                          <div className="text-xl sm:text-2xl font-black text-[var(--cream)]">
                            55+
                          </div>
                          <div className="font-mono-tab text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[var(--faint)] mt-1">
                            Music Videos
                          </div>
                        </div>
                        <div
                          className="rounded-xl p-4"
                          style={{
                            backgroundColor: '#121110',
                            border: '1px solid rgba(245, 237, 216, 0.12)',
                          }}
                        >
                          <div className="text-xl sm:text-2xl font-black text-[var(--cream)]">
                            13K
                          </div>
                          <div className="font-mono-tab text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[var(--faint)] mt-1">
                            YT Subscribers
                          </div>
                        </div>
                        <div
                          className="rounded-xl p-4"
                          style={{
                            backgroundColor: '#121110',
                            border: '1px solid rgba(245, 237, 216, 0.12)',
                          }}
                        >
                          <div
                            className="text-sm sm:text-lg font-black leading-tight"
                            style={{ color: 'var(--acc)' }}
                          >
                            Zee Music
                          </div>
                          <div className="font-mono-tab text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[var(--faint)] mt-1">
                            Label Collab
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <button
                        type="button"
                        onClick={() => navigateRoute('films-production')}
                        className="group w-full text-left rounded-[16px] p-6 sm:p-8 flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
                        style={{
                          backgroundColor: '#121110',
                          border: '1px solid color-mix(in srgb, var(--acc) 50%, rgba(245,237,216,0.16))',
                        }}
                      >
                        <div>
                          <div
                            className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase mb-2"
                            style={{ color: 'var(--acc)' }}
                          >
                            Dedicated Cinema Studio
                          </div>
                          <div className="text-xl sm:text-2xl font-black text-[var(--cream)] tracking-tight leading-snug mb-2">
                            Explore Films &amp; Production
                          </div>
                          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                            Interactive clapperboard, FIRDOUS, OTT originals,
                            commercials &amp; 17 production services.
                          </p>
                        </div>

                        <span
                          className="inline-flex items-center gap-2 font-mono-tab text-xs font-bold tracking-[0.16em] uppercase"
                          style={{ color: 'var(--acc)' }}
                        >
                          Open Films &amp; Production
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </button>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>
          </main>

          <FooterSection
            mode="music"
            onOpenEnquiry={openEnquiry}
            onSwitchRoute={navigateRoute}
            onToast={showToast}
          />
        </>
      )}

      <VideoModal
        data={videoData}
        onClose={() => setVideoData(null)}
        onEnquire={(subj) => openEnquiry(subj)}
      />

      <EnquiryModal
        isOpen={enquiryOpen}
        defaultSubject={enquirySubject}
        onClose={() => setEnquiryOpen(false)}
        onToast={showToast}
      />

      <DetailModal
        data={detailData}
        onClose={() => setDetailData(null)}
        onEnquire={(subj) => openEnquiry(subj)}
      />

      <ToastBanner message={toastMessage} />
    </div>
  );
}
