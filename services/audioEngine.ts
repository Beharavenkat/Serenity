import { FrequencyType } from '../types';

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private analyser: AnalyserNode | null = null;
  
  constructor() {
    // Initial setup handled in init to respect browser autoplay policies
  }

  private init() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.connect(this.ctx.destination);
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 2048;
      this.masterGain.connect(this.analyser);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public stop() {
    this.oscillators.forEach(osc => {
      try {
        osc.stop();
        osc.disconnect();
      } catch (e) {
        // ignore if already stopped
      }
    });
    this.oscillators = [];
  }

  public setVolume(value: number) {
    if (this.masterGain) {
      // Exponential ramp for smoother volume transitions
      this.masterGain.gain.setTargetAtTime(value, this.ctx?.currentTime || 0, 0.1);
    }
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public play(type: FrequencyType, baseFreq: number, beatFreq: number = 0) {
    this.init();
    this.stop(); // Stop any currently playing sounds

    if (!this.ctx || !this.masterGain) return;

    const fadeTime = 2; // Fade in seconds
    const now = this.ctx.currentTime;
    
    // Reset gain for fade in
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(0, now);
    this.masterGain.gain.linearRampToValueAtTime(0.5, now + fadeTime);

    if (type === FrequencyType.PURE_TONE) {
      // Simple Sine Wave
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.connect(this.masterGain);
      osc.start();
      this.oscillators.push(osc);

    } else if (type === FrequencyType.BINAURAL_BEAT) {
      // Stereo separation is required for Binaural Beats
      // Left Ear: Base Frequency
      // Right Ear: Base Frequency + Beat Frequency
      
      const merger = this.ctx.createChannelMerger(2);
      merger.connect(this.masterGain);

      // Left Channel
      const leftOsc = this.ctx.createOscillator();
      leftOsc.type = 'sine';
      leftOsc.frequency.setValueAtTime(baseFreq, now);
      
      const leftPanner = this.ctx.createStereoPanner();
      leftPanner.pan.setValueAtTime(-1, now); // Pan hard left
      
      leftOsc.connect(leftPanner);
      leftPanner.connect(merger);
      
      // Right Channel
      const rightOsc = this.ctx.createOscillator();
      rightOsc.type = 'sine';
      rightOsc.frequency.setValueAtTime(baseFreq + beatFreq, now);

      const rightPanner = this.ctx.createStereoPanner();
      rightPanner.pan.setValueAtTime(1, now); // Pan hard right

      rightOsc.connect(rightPanner);
      rightPanner.connect(merger);

      leftOsc.start();
      rightOsc.start();
      
      this.oscillators.push(leftOsc, rightOsc);
    }
  }
}

export const audioEngine = new AudioEngine();
