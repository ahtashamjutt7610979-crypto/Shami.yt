// Gentle Web Audio API music-box synthesizer for Happy Birthday

const NOTES: Array<{ freq: number; beats: number }> = [
  { freq: 392.0, beats: 0.75 }, // G4
  { freq: 392.0, beats: 0.25 }, // G4
  { freq: 440.0, beats: 1.0 },  // A4
  { freq: 392.0, beats: 1.0 },  // G4
  { freq: 523.25, beats: 1.0 }, // C5
  { freq: 493.88, beats: 2.0 }, // B4

  { freq: 392.0, beats: 0.75 }, // G4
  { freq: 392.0, beats: 0.25 }, // G4
  { freq: 440.0, beats: 1.0 },  // A4
  { freq: 392.0, beats: 1.0 },  // G4
  { freq: 587.33, beats: 1.0 }, // D5
  { freq: 523.25, beats: 2.0 }, // C5

  { freq: 392.0, beats: 0.75 }, // G4
  { freq: 392.0, beats: 0.25 }, // G4
  { freq: 783.99, beats: 1.0 }, // G5
  { freq: 659.25, beats: 1.0 }, // E5
  { freq: 523.25, beats: 1.0 }, // C5
  { freq: 493.88, beats: 1.0 }, // B4
  { freq: 440.0, beats: 2.0 },  // A4

  { freq: 698.46, beats: 0.75 }, // F5
  { freq: 698.46, beats: 0.25 }, // F5
  { freq: 659.25, beats: 1.0 },  // E5
  { freq: 523.25, beats: 1.0 },  // C5
  { freq: 587.33, beats: 1.0 },  // D5
  { freq: 523.25, beats: 2.2 },  // C5
];

class MusicBoxPlayer {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private noteIndex = 0;
  private onStateChange?: (playing: boolean) => void;

  public setListener(cb: (playing: boolean) => void) {
    this.onStateChange = cb;
  }

  public start() {
    if (this.isPlaying) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.isPlaying = true;
    this.noteIndex = 0;
    this.onStateChange?.(true);
    this.scheduleNext();
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.onStateChange?.(false);
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  private playBell(freq: number, durationSec: number) {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.45, durationSec * 1.15));

    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.018, now + 0.015);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + Math.max(0.5, durationSec * 1.2));
    overtone.stop(now + 0.32);
  }

  private scheduleNext() {
    if (!this.isPlaying) return;
    if (this.noteIndex >= NOTES.length) {
      this.timerId = window.setTimeout(() => {
        if (this.isPlaying) {
          this.noteIndex = 0;
          this.scheduleNext();
        }
      }, 1200);
      return;
    }

    const note = NOTES[this.noteIndex];
    const beatMs = 460;
    const durationMs = note.beats * beatMs;

    this.playBell(note.freq, durationMs / 1000);
    this.noteIndex += 1;

    this.timerId = window.setTimeout(() => {
      this.scheduleNext();
    }, durationMs);
  }
}

export const musicBox = new MusicBoxPlayer();
