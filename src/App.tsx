import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ACCENT_THEMES,
  AccentTheme,
  FILM_FRAMES,
  FilmFrame,
  MEDIA_ASSETS,
  MUSIC_TRACKS,
  MusicTrack,
  PortfolioTab,
  SpotlightCard,
} from './data/kfpData';
import { getTrackDurationSec, studioAudio } from './utils/studioAudio';
import { ytPlaylistEngine } from './utils/ytPlaylistEngine';
import { NavbarDrawer } from './components/NavbarDrawer';
import { HeroSection } from './components/HeroSection';
import { MusicSection, PlaybackSource } from './components/MusicSection';
import { MusicJourneySection } from './components/MusicJourneySection';
import { FilmsStageSection } from './components/FilmsStageSection';
import { WhoWeAreSection } from './components/WhoWeAreSection';
import { PortfolioDeckSection } from './components/PortfolioDeckSection';
import { SpotlightAwardsSection } from './components/SpotlightAwardsSection';
import { FooterSection } from './components/FooterSection';
import { FilmsProductionPage } from './pages/FilmsProductionPage';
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

  const [route, setRoute] = useState<'home' | 'films-production'>(() =>
    typeof window !== 'undefined' &&
    window.location.hash.startsWith('#/films-production')
      ? 'films-production'
      : 'home'
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Sync hash changes (#/ <-> #/films-production)
  useEffect(() => {
    const syncHash = () => {
      setRoute(
        window.location.hash.startsWith('#/films-production')
          ? 'films-production'
          : 'home'
      );
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const navigateRoute = useCallback((next: 'home' | 'films-production') => {
    const targetHash = next === 'films-production' ? '#/films-production' : '#/';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);
  const [trackIdx, setTrackIdx] = useState(0);
  // Start paused so browser AudioContext resumes cleanly on user gesture
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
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
        setElapsedSec(0);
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
      setElapsedSec(0);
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
    const showreel = FILM_FRAMES[1];
    setVideoData({
      kicker: `Showreel · ${showreel.timecode}`,
      title: 'Kishore Film Productions — Official Showreel',
      subtitle: showreel.subtitle,
      synopsis: showreel.synopsis,
      credits: showreel.credits,
      image: showreel.image,
      youtubeUrl: showreel.youtubeUrl,
      slotCode: showreel.slotCode,
    });
  }, [pauseAudio]);

  const openFirdous = useCallback(() => {
    pauseAudio();
    const firdous = FILM_FRAMES[0];
    setVideoData({
      kicker: 'Priority Feature · Kashmir',
      title: firdous.title,
      subtitle: firdous.subtitle,
      synopsis: firdous.synopsis,
      credits: firdous.credits,
      image: firdous.image,
      youtubeUrl: firdous.youtubeUrl,
      slotCode: firdous.slotCode,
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
        credits:
          'Kishore Film Productions · Mumbai, India · Paste YouTube URL in kfpData.ts',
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
        'Organisation: Kishore Film Productions',
        'Established: December 2017 · Mumbai, India',
        'Official archival citations available on request',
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
          onWatchFirdous={openFirdous}
          onEnquire={openEnquiry}
          onSelectSpotlight={handleSelectSpotlight}
          onDownloadProfile={() =>
            showToast(
              'PDF Company Profile deck pending upload — request via Enquiry form.'
            )
          }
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

            <WhoWeAreSection onOpenProfile={handleOpenCompanyProfile} />

            <PortfolioDeckSection
              onWatchTab={handleWatchTab}
              onEnquireTab={(subj) => openEnquiry(subj)}
            />

            <SpotlightAwardsSection
              onSelectCard={handleSelectSpotlight}
              onDownloadProfile={() =>
                showToast(
                  'PDF Company Profile deck pending upload — request via Enquiry form.'
                )
              }
              onStartEnquiry={() => openEnquiry('Company Profile & Collaboration')}
            />
          </main>

          <FooterSection onOpenEnquiry={openEnquiry} onToast={showToast} />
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
