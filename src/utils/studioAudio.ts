/**
 * Hybrid Studio Audio Engine
 * Priority 1: Real MP3 playback via HTMLAudioElement (URL from kfpData.ts or local file upload)
 *             with real currentTime / duration, seeking, volume, and mute.
 * Priority 2: Built-in Web Audio ambient studio groove synth fallback when no MP3 is provided.
 */

export type AudioMode = 'mp3' | 'synth';

export interface TrackAudioSpec {
  bpm: number;
  rootHz: number;
  chords: number[][];
  durationSec: number;
}

const TRACK_SPECS: TrackAudioSpec[] = [
  { bpm: 78, rootHz: 146.83, chords: [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]], durationSec: 228 },
  { bpm: 74, rootHz: 174.61, chords: [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]], durationSec: 242 },
  { bpm: 70, rootHz: 164.81, chords: [[0, 3, 7, 10], [5, 8, 12, 15], [3, 7, 10, 14], [7, 10, 14, 17]], durationSec: 276 },
  { bpm: 108, rootHz: 130.81, chords: [[0, 4, 7, 14], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 19]], durationSec: 204 },
  { bpm: 64, rootHz: 146.83, chords: [[0, 5, 7, 12], [0, 4, 7, 11], [5, 7, 12, 16], [0, 5, 7, 12]], durationSec: 310 },
  { bpm: 84, rootHz: 110.0, chords: [[0, 3, 7, 11], [8, 12, 15, 19], [5, 8, 12, 15], [7, 10, 14, 17]], durationSec: 215 },
  { bpm: 80, rootHz: 155.56, chords: [[0, 4, 7, 11], [7, 11, 14, 18], [9, 12, 16, 19], [5, 9, 12, 16]], durationSec: 180 },
  { bpm: 92, rootHz: 138.59, chords: [[0, 3, 7, 10], [5, 8, 12, 15], [10, 14, 17, 21], [3, 7, 10, 14]], durationSec: 188 },
  { bpm: 102, rootHz: 164.81, chords: [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]], durationSec: 196 },
  { bpm: 88, rootHz: 123.47, chords: [[0, 3, 7, 10], [8, 12, 15, 19], [5, 8, 12, 15], [7, 11, 14, 17]], durationSec: 210 },
  { bpm: 96, rootHz: 146.83, chords: [[0, 3, 7, 10], [7, 10, 14, 17], [3, 7, 10, 14], [5, 8, 12, 15]], durationSec: 200 },
  { bpm: 112, rootHz: 130.81, chords: [[0, 4, 7, 11], [5, 9, 12, 16], [9, 12, 16, 19], [7, 11, 14, 17]], durationSec: 192 },
];

export function getTrackDurationSec(trackIndex: number): number {
  return TRACK_SPECS[trackIndex % TRACK_SPECS.length].durationSec;
}

export function formatTimeSec(sec: number): string {
  const safe = Number.isFinite(sec) ? Math.max(0, Math.floor(sec)) : 0;
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function semitoneHz(baseHz: number, semis: number): number {
  return baseHz * Math.pow(2, semis / 12);
}

class StudioAudioEngine {
  // Real HTML5 Audio element for MP3s
  private audioEl: HTMLAudioElement | null = null;
  private activeMp3Url: string | null = null;
  private onTimeCb: ((currentSec: number, durSec: number) => void) | null = null;
  private onEndedCb: (() => void) | null = null;

  // Fallback Web Audio Synth
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private stepTimer: number | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private currentStep = 0;

  // Shared state
  private mode: AudioMode = 'synth';
  private trackIndex = 0;
  private volume = 0.65;
  private muted = false;
  private running = false;

  public bindListeners(
    onTime: (currentSec: number, durSec: number) => void,
    onEnded: () => void
  ): void {
    this.onTimeCb = onTime;
    this.onEndedCb = onEnded;
  }

  private ensureAudioEl(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioEl) {
      this.audioEl = new Audio();
      this.audioEl.preload = 'metadata';
      this.audioEl.addEventListener('timeupdate', () => {
        if (!this.audioEl || this.mode !== 'mp3') return;
        const dur =
          Number.isFinite(this.audioEl.duration) && this.audioEl.duration > 0
            ? this.audioEl.duration
            : getTrackDurationSec(this.trackIndex);
        this.onTimeCb?.(this.audioEl.currentTime, dur);
      });
      this.audioEl.addEventListener('loadedmetadata', () => {
        if (!this.audioEl || this.mode !== 'mp3') return;
        if (Number.isFinite(this.audioEl.duration) && this.audioEl.duration > 0) {
          this.onTimeCb?.(this.audioEl.currentTime, this.audioEl.duration);
        }
      });
      this.audioEl.addEventListener('ended', () => {
        if (this.mode === 'mp3') {
          this.running = false;
          this.onEndedCb?.();
        }
      });
    }
    this.audioEl.volume = this.muted ? 0 : this.volume;
    return this.audioEl;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 0.12);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    }
    return buffer;
  }

  private effectiveSynthGain(): number {
    return this.muted ? 0.0001 : Math.max(0.0001, this.volume * 0.36);
  }

  public start(trackIdx: number, mp3Url?: string): AudioMode {
    this.trackIndex = trackIdx;
    const cleanUrl = mp3Url?.trim() || '';

    if (cleanUrl) {
      // Switch to real MP3 HTML5 playback
      this.stopSynth();
      this.mode = 'mp3';
      const el = this.ensureAudioEl();
      if (el) {
        if (this.activeMp3Url !== cleanUrl) {
          this.activeMp3Url = cleanUrl;
          el.src = cleanUrl;
          el.currentTime = 0;
        }
        el.volume = this.muted ? 0 : this.volume;
        el.play().catch(() => {
          // If MP3 fails to load/play, gracefully stay ready without crashing
        });
      }
      this.running = true;
      return 'mp3';
    }

    // Fallback to built-in Web Audio ambient synth
    this.stopMp3();
    this.mode = 'synth';
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return 'synth';
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    this.running = true;
    this.clearStepTimer();

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    this.masterGain.gain.exponentialRampToValueAtTime(
      this.effectiveSynthGain(),
      now + 0.18
    );

    const spec = TRACK_SPECS[this.trackIndex % TRACK_SPECS.length];
    const eighthMs = (60 / spec.bpm / 2) * 1000;

    this.triggerStep();
    this.stepTimer = window.setInterval(() => {
      if (!this.running || this.mode !== 'synth') return;
      this.triggerStep();
    }, eighthMs);
    return 'synth';
  }

  public switchTrack(trackIdx: number, mp3Url?: string): void {
    this.trackIndex = trackIdx;
    this.currentStep = 0;
    const cleanUrl = mp3Url?.trim() || '';
    if (cleanUrl) {
      this.mode = 'mp3';
      if (this.audioEl && this.activeMp3Url !== cleanUrl) {
        this.activeMp3Url = cleanUrl;
        this.audioEl.src = cleanUrl;
        this.audioEl.currentTime = 0;
      }
    } else {
      this.stopMp3();
      this.mode = 'synth';
    }
    if (this.running) {
      this.start(trackIdx, cleanUrl);
    }
  }

  public seek(seconds: number): void {
    const safe = Math.max(0, seconds);
    if (this.mode === 'mp3' && this.audioEl) {
      if (Number.isFinite(this.audioEl.duration) && this.audioEl.duration > 0) {
        this.audioEl.currentTime = Math.min(this.audioEl.duration, safe);
      } else {
        this.audioEl.currentTime = safe;
      }
    }
  }

  public pause(): void {
    this.running = false;
    this.stopMp3();
    this.stopSynth();
  }

  private stopMp3(): void {
    if (this.audioEl) {
      this.audioEl.pause();
    }
  }

  private stopSynth(): void {
    this.clearStepTimer();
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(0.0001, this.masterGain.gain.value),
        now
      );
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    }
  }

  public setVolume(next: number): void {
    this.volume = Math.max(0, Math.min(1, next));
    if (this.audioEl) {
      this.audioEl.volume = this.muted ? 0 : this.volume;
    }
    if (this.ctx && this.masterGain && this.running && this.mode === 'synth') {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.effectiveSynthGain(), now, 0.05);
    }
  }

  public setMuted(next: boolean): void {
    this.muted = next;
    if (this.audioEl) {
      this.audioEl.volume = this.muted ? 0 : this.volume;
    }
    if (this.ctx && this.masterGain && this.running && this.mode === 'synth') {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.effectiveSynthGain(), now, 0.05);
    }
  }

  private clearStepTimer(): void {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
  }

  private triggerStep(): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const spec = TRACK_SPECS[this.trackIndex % TRACK_SPECS.length];
    const step = this.currentStep;
    const barStep = step % 8;
    const chordIdx = Math.floor(step / 8) % spec.chords.length;
    const chord = spec.chords[chordIdx];
    const now = ctx.currentTime;
    const beatDur = 60 / spec.bpm;

    if (barStep === 0) {
      chord.forEach((semi, voiceIdx) => {
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        const freq = semitoneHz(spec.rootHz * 2, semi);
        osc.type = 'sine';
        osc.frequency.value = freq;

        overtone.type = 'triangle';
        overtone.frequency.value = freq * 2;

        const overtoneGain = ctx.createGain();
        overtoneGain.gain.value = 0.09;

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1400, now);
        filter.frequency.exponentialRampToValueAtTime(520, now + beatDur * 3.4);

        const peak = 0.14 - voiceIdx * 0.016;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(peak, now + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + beatDur * 3.8);

        osc.connect(filter);
        overtone.connect(overtoneGain);
        overtoneGain.connect(filter);
        filter.connect(gain);
        gain.connect(master);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + beatDur * 3.9);
        overtone.stop(now + beatDur * 3.9);
      });
    }

    if (barStep === 0 || barStep === 5) {
      const bass = ctx.createOscillator();
      const bFilter = ctx.createBiquadFilter();
      const bGain = ctx.createGain();

      bass.type = 'triangle';
      bass.frequency.value = semitoneHz(spec.rootHz * 0.5, chord[0]);
      bFilter.type = 'lowpass';
      bFilter.frequency.value = 240;

      const dur = barStep === 0 ? beatDur * 1.4 : beatDur * 0.9;
      bGain.gain.setValueAtTime(0.0001, now);
      bGain.gain.linearRampToValueAtTime(0.38, now + 0.03);
      bGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      bass.connect(bFilter);
      bFilter.connect(bGain);
      bGain.connect(master);

      bass.start(now);
      bass.stop(now + dur + 0.05);
    }

    if (this.noiseBuffer && (barStep % 2 === 1 || barStep === 6)) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 5400;

      const hGain = ctx.createGain();
      const peak = barStep === 6 ? 0.055 : 0.038;
      hGain.gain.setValueAtTime(peak, now);
      hGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

      src.connect(hp);
      hp.connect(hGain);
      hGain.connect(master);

      src.start(now);
      src.stop(now + 0.08);
    }

    this.currentStep = (this.currentStep + 1) % 32;
  }
}

export const studioAudio = new StudioAudioEngine();
