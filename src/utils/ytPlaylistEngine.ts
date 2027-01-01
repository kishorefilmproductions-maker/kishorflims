/**
 * Continuous Auto-Advance YouTube IFrame API Playlist Engine
 * Loads https://www.youtube.com/iframe_api once, mounts a single hidden 1x1px
 * off-screen player, polls currentTime/duration every 250ms, and fires onEnded
 * so A1 -> A2 -> A3 -> A4 -> A5 -> A6 -> A7 -> A1 plays continuously non-stop.
 */

export type YtPlaybackState = 'playing' | 'paused' | 'buffering' | 'ended';

interface YtPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  loadVideoById: (
    videoOrOpts: string | { videoId: string; startSeconds?: number }
  ) => void;
  cueVideoById: (
    videoOrOpts: string | { videoId: string; startSeconds?: number }
  ) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  setVolume: (volume: number) => void;
  mute: () => void;
  unMute: () => void;
  destroy: () => void;
}

interface YtApiGlobal {
  Player: new (
    el: string | HTMLElement,
    options: {
      width?: string | number;
      height?: string | number;
      videoId?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (e: { data: number }) => void;
        onError?: (e: { data: number }) => void;
      };
    }
  ) => YtPlayerInstance;
  PlayerState: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YtApiGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const MOUNT_ID = 'kfp-yt-audio-host';
export const TRACK_START_SEC = 25;

class YtPlaylistEngine {
  private player: YtPlayerInstance | null = null;
  private apiLoading = false;
  private ready = false;
  private failed = false;
  private currentVideoId = '';
  private desiredVolume = 65; // 0..100
  private desiredMuted = false;
  private pollTimer: number | null = null;
  private hasStartedCurrent = false;

  private pendingAction: {
    type: 'play' | 'loadAndPlay' | 'cue';
    videoId: string;
  } | null = null;

  private onStateCb: ((state: YtPlaybackState) => void) | null = null;
  private onTimeCb: ((currentSec: number, durSec: number) => void) | null = null;
  private onEndedCb: (() => void) | null = null;
  private onErrorCb: ((code: number) => void) | null = null;

  public bindListeners(handlers: {
    onState?: (state: YtPlaybackState) => void;
    onTime?: (currentSec: number, durSec: number) => void;
    onEnded?: () => void;
    onError?: (code: number) => void;
  }): void {
    this.onStateCb = handlers.onState ?? null;
    this.onTimeCb = handlers.onTime ?? null;
    this.onEndedCb = handlers.onEnded ?? null;
    this.onErrorCb = handlers.onError ?? null;
  }

  public isFailed(): boolean {
    return this.failed;
  }

  public isReady(): boolean {
    return this.ready && Boolean(this.player);
  }

  public init(initialVideoId: string): void {
    if (typeof window === 'undefined' || this.player || this.apiLoading || this.failed) {
      return;
    }
    this.currentVideoId = initialVideoId;
    this.hasStartedCurrent = false;
    this.ensureMountNode();

    if (window.YT && window.YT.Player) {
      this.createPlayer(initialVideoId);
      return;
    }

    this.apiLoading = true;
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') {
        prevReady();
      }
      this.apiLoading = false;
      this.createPlayer(this.pendingAction?.videoId || this.currentVideoId);
    };

    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        this.apiLoading = false;
        this.failed = true;
        this.onErrorCb?.(-1);
      };
      document.head.appendChild(script);
    }
  }

  private ensureMountNode(): HTMLElement {
    let el = document.getElementById(MOUNT_ID);
    if (!el) {
      el = document.createElement('div');
      el.id = MOUNT_ID;
      el.setAttribute('aria-hidden', 'true');
      // 1x1px off-screen container so layout is never affected
      Object.assign(el.style, {
        position: 'fixed',
        left: '-9999px',
        bottom: '0px',
        width: '1px',
        height: '1px',
        opacity: '0',
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: '-1',
      });
      document.body.appendChild(el);
    }
    return el;
  }

  private createPlayer(videoId: string): void {
    if (!window.YT || !window.YT.Player || this.player) return;
    const host = this.ensureMountNode();
    try {
      this.player = new window.YT.Player(host, {
        width: '1',
        height: '1',
        videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          start: TRACK_START_SEC,
          enablejsapi: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: () => {
            this.ready = true;
            this.failed = false;
            this.applyAudioPrefs();
            if (this.pendingAction) {
              const action = this.pendingAction;
              this.pendingAction = null;
              if (action.type === 'loadAndPlay') {
                this.loadAndPlay(action.videoId);
              } else if (action.type === 'play') {
                this.play(action.videoId);
              } else {
                this.cue(action.videoId);
              }
            }
          },
          onStateChange: (e) => {
            const PS = window.YT?.PlayerState;
            if (!PS) return;
            if (e.data === PS.PLAYING) {
              this.startPolling();
              this.onStateCb?.('playing');
            } else if (e.data === PS.PAUSED) {
              this.stopPolling();
              this.onStateCb?.('paused');
            } else if (e.data === PS.BUFFERING) {
              this.onStateCb?.('buffering');
            } else if (e.data === PS.ENDED) {
              this.stopPolling();
              this.hasStartedCurrent = false;
              this.onStateCb?.('ended');
              this.onEndedCb?.();
            }
          },
          onError: (e) => {
            this.stopPolling();
            this.onErrorCb?.(e.data);
          },
        },
      });
    } catch {
      this.failed = true;
      this.onErrorCb?.(-2);
    }
  }

  private applyAudioPrefs(): void {
    if (!this.player || !this.ready) return;
    try {
      this.player.setVolume(this.desiredVolume);
      if (this.desiredMuted || this.desiredVolume === 0) {
        this.player.mute();
      } else {
        this.player.unMute();
      }
    } catch {
      // ignore transient YT bridge errors
    }
  }

  private startPolling(): void {
    this.stopPolling();
    this.pollTimer = window.setInterval(() => {
      if (!this.player || !this.ready) return;
      try {
        const cur = this.player.getCurrentTime();
        const dur = this.player.getDuration();
        if (Number.isFinite(cur)) {
          this.onTimeCb?.(cur, Number.isFinite(dur) ? dur : 0);
        }
      } catch {
        // ignore transient read errors
      }
    }, 250);
  }

  private stopPolling(): void {
    if (this.pollTimer !== null) {
      window.clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
  }

  public play(videoId?: string): void {
    const targetId = videoId || this.currentVideoId;
    if (!targetId) return;

    if (!this.player || !this.ready) {
      this.pendingAction = {
        type: targetId !== this.currentVideoId ? 'loadAndPlay' : 'play',
        videoId: targetId,
      };
      this.currentVideoId = targetId;
      this.init(targetId);
      return;
    }

    this.applyAudioPrefs();
    try {
      if (targetId !== this.currentVideoId) {
        this.currentVideoId = targetId;
        this.hasStartedCurrent = true;
        this.player.loadVideoById({ videoId: targetId, startSeconds: TRACK_START_SEC });
      } else {
        const cur = this.player.getCurrentTime?.() ?? 0;
        if (!this.hasStartedCurrent || cur < 2) {
          this.hasStartedCurrent = true;
          this.player.seekTo(TRACK_START_SEC, true);
        }
        this.player.playVideo();
      }
      this.startPolling();
    } catch {
      this.onErrorCb?.(-3);
    }
  }

  public loadAndPlay(videoId: string): void {
    if (!videoId) return;
    this.currentVideoId = videoId;
    this.hasStartedCurrent = true;

    if (!this.player || !this.ready) {
      this.pendingAction = { type: 'loadAndPlay', videoId };
      this.init(videoId);
      return;
    }

    this.applyAudioPrefs();
    try {
      this.player.loadVideoById({ videoId, startSeconds: TRACK_START_SEC });
      this.startPolling();
    } catch {
      this.onErrorCb?.(-3);
    }
  }

  public cue(videoId: string): void {
    if (!videoId) return;
    this.currentVideoId = videoId;
    this.hasStartedCurrent = false;

    if (!this.player || !this.ready) {
      this.pendingAction = { type: 'cue', videoId };
      this.init(videoId);
      return;
    }

    try {
      this.player.cueVideoById({ videoId, startSeconds: TRACK_START_SEC });
    } catch {
      // ignore
    }
  }

  public pause(): void {
    this.stopPolling();
    if (this.pendingAction && this.pendingAction.type !== 'cue') {
      this.pendingAction = null;
    }
    if (!this.player || !this.ready) return;
    try {
      this.player.pauseVideo();
    } catch {
      // ignore
    }
  }

  public seek(seconds: number): void {
    if (!this.player || !this.ready) return;
    try {
      this.player.seekTo(Math.max(0, seconds), true);
      this.hasStartedCurrent = true;
    } catch {
      // ignore
    }
  }

  public setVolume(vol0to1: number): void {
    const clamped = Math.max(0, Math.min(1, vol0to1));
    this.desiredVolume = Math.round(clamped * 100);
    this.applyAudioPrefs();
  }

  public setMuted(muted: boolean): void {
    this.desiredMuted = muted;
    this.applyAudioPrefs();
  }

  public destroy(): void {
    this.stopPolling();
    if (this.player) {
      try {
        this.player.destroy();
      } catch {
        // ignore
      }
      this.player = null;
    }
    this.ready = false;
  }
}

export const ytPlaylistEngine = new YtPlaylistEngine();
