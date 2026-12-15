export class NavalAudio {
  enabled = true;

  unlock() {
    if (!this.enabled) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      if (!this.context) this.context = new Audio();
      if (this.context.state === 'suspended') this.context.resume().catch(() => {});
    } catch { /* Audio can be blocked by browser policy. */ }
  }

  play(type) {
    const ctx = this.context;
    if (!this.enabled || ctx?.state !== 'running') return;
    const settings = {
      cannon: [.34, .28, 730, 116, 36],
      torpedo: [.77, .1, 660, 144, 62],
      hit: [.66, .36, 460, 94, 32],
      sunk: [.97, .4, 420, 108, 20],
      miss: [.51, .2, 2100, 280, 96],
      select: [.075, .04, 850, 590, 430],
    };
    const [duration, volume, cutoff, frequency, endFrequency] = settings[type];
    const start = ctx.currentTime;
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(cutoff, start);
    lowpass.frequency.exponentialRampToValueAtTime(Math.max(100, cutoff / 3), start + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(.001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + .018);
    gain.gain.exponentialRampToValueAtTime(.001, start + duration);
    source.connect(lowpass).connect(gain).connect(ctx.destination);
    const bass = ctx.createOscillator();
    bass.type = type === 'select' ? 'sine' : 'triangle';
    bass.frequency.setValueAtTime(frequency, start);
    bass.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
    const bassGain = ctx.createGain();
    bassGain.gain.value = .34;
    bass.connect(bassGain).connect(gain);
    source.start(start);
    bass.start(start);
    bass.stop(start + duration);
  }
}
