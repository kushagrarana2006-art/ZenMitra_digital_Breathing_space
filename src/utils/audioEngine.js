// Web Audio API procedural sound engine for ZenMitra Sound Therapy & Meditation

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.activeNodes = [];
    this.isPlaying = false;
    this.currentTrackId = null;
    this.mixerNodes = {};
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMasterVolume(val) {
    if (this.masterGain && this.ctx) {
      const clamped = Math.max(0, Math.min(1, val));
      this.masterGain.gain.linearRampToValueAtTime(clamped, this.ctx.currentTime + 0.1);
    }
  }

  stopAll() {
    this.activeNodes.forEach(node => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch (e) {
        // ignore
      }
    });
    this.activeNodes = [];
    this.isPlaying = false;
  }

  // Generate pink/brown noise for rain or ocean
  createNoiseBuffer(type = 'pink') {
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    let lastOut = 0.0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (type === 'pink') {
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      } else {
        // Brown noise
        output[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5;
      }
    }
    return buffer;
  }

  // Play a procedural soundscape
  playTrack(trackId) {
    this.init();
    this.stopAll();
    this.currentTrackId = trackId;
    this.isPlaying = true;

    const now = this.ctx.currentTime;

    switch (trackId) {
      case 'evening-calm':
      case 'raga-yaman':
        this.playRagaYaman();
        break;
      case 'morning-focus':
      case 'raga-bhairav':
        this.playRagaBhairav();
        break;
      case 'deep-sleep':
      case 'delta-waves':
        this.playDeltaWaves();
        break;
      case 'monsoon-rain':
      case 'gentle-rain':
        this.playGentleRain();
        break;
      case 'tibetan-singing-bowl':
        this.playTibetanSingingBowl();
        break;
      case 'ocean-waves':
        this.playOceanWaves();
        break;
      case 'forest-whispers':
        this.playForestAmbience();
        break;
      default:
        this.playRagaYaman();
    }
  }

  // 1. Raga Yaman Calm Drone (Indian Classical Therapy: Sa, Pa, Ga, Ni harmonious frequencies)
  playRagaYaman() {
    // Fundamental C3 ~ 130.81Hz, G3 ~ 196Hz, E3 ~ 164.81Hz, B3 ~ 246.94Hz, F#3 ~ 185Hz (Teevrah Madhyam)
    const freqs = [130.81, 196.00, 164.81, 185.00, 261.63];
    
    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      // Subtle LFO for gentle breathing vibrato/shimmer
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(0.15 + idx * 0.05, this.ctx.currentTime);
      lfoGain.gain.setValueAtTime(1.5, this.ctx.currentTime);
      lfo.connect(osc.frequency);
      lfo.start();
      this.activeNodes.push(lfo, lfoGain);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12 / freqs.length, this.ctx.currentTime + 3);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      this.activeNodes.push(osc, gain, filter);
    });

    // Occasional gentle bell chime
    this.startBellInterval(8000, [523.25, 659.25, 783.99, 987.77]);
  }

  // 2. Raga Bhairav (Morning Focus)
  playRagaBhairav() {
    const freqs = [130.81, 138.59, 164.81, 196.00, 207.65]; // Komal Re, Komal Dha
    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.09 / freqs.length, this.ctx.currentTime + 2.5);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      this.activeNodes.push(osc, gain);
    });
    this.startBellInterval(10000, [659.25, 783.99]);
  }

  // 3. Delta Waves & Binaural Beats (Deep Sleep: 432Hz base with 4Hz binaural difference)
  playDeltaWaves() {
    // Left ear: 216Hz, Right ear: 220Hz -> 4Hz Delta beat
    const merger = this.ctx.createChannelMerger(2);

    const oscLeft = this.ctx.createOscillator();
    const gainLeft = this.ctx.createGain();
    oscLeft.type = 'sine';
    oscLeft.frequency.setValueAtTime(216, this.ctx.currentTime);
    gainLeft.gain.setValueAtTime(0.12, this.ctx.currentTime);
    oscLeft.connect(gainLeft);
    gainLeft.connect(merger, 0, 0);

    const oscRight = this.ctx.createOscillator();
    const gainRight = this.ctx.createGain();
    oscRight.type = 'sine';
    oscRight.frequency.setValueAtTime(220, this.ctx.currentTime);
    gainRight.gain.setValueAtTime(0.12, this.ctx.currentTime);
    oscRight.connect(gainRight);
    gainRight.connect(merger, 0, 1);

    // Warm sub drone (108Hz)
    const subOsc = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(108, this.ctx.currentTime);
    subGain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    subOsc.connect(subGain);
    subGain.connect(merger, 0, 0);
    subGain.connect(merger, 0, 1);

    merger.connect(this.masterGain);

    oscLeft.start();
    oscRight.start();
    subOsc.start();

    this.activeNodes.push(oscLeft, oscRight, subOsc, gainLeft, gainRight, subGain, merger);
  }

  // 4. Gentle Rain Soundscape
  playGentleRain() {
    const buffer = this.createNoiseBuffer('pink');
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, this.ctx.currentTime + 2);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start();
    this.activeNodes.push(noise, filter, gain);
  }

  // 5. Tibetan Singing Bowl
  playTibetanSingingBowl() {
    const bowlFreqs = [216, 432, 648, 864, 1080];
    bowlFreqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq + (Math.random() * 2 - 1), this.ctx.currentTime);

      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(0.2 + idx * 0.1, this.ctx.currentTime);
      lfoGain.gain.setValueAtTime(0.8, this.ctx.currentTime);
      lfo.connect(osc.frequency);
      lfo.start();
      this.activeNodes.push(lfo, lfoGain);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.15 / (idx + 1), this.ctx.currentTime + 3);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      this.activeNodes.push(osc, gain);
    });
  }

  // 6. Ocean Waves with cyclical ebb & flow
  playOceanWaves() {
    const buffer = this.createNoiseBuffer('brown');
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(350, this.ctx.currentTime);
    filter.Q.setValueAtTime(1.5, this.ctx.currentTime);

    // Ebb and flow LFO
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.setValueAtTime(0.08, this.ctx.currentTime); // ~12 sec wave cycle
    lfoGain.gain.setValueAtTime(250, this.ctx.currentTime);
    lfo.connect(filter.frequency);
    lfo.start();

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start();
    this.activeNodes.push(noise, filter, gain, lfo, lfoGain);
  }

  // 7. Forest Whispers & Wind
  playForestAmbience() {
    const buffer = this.createNoiseBuffer('pink');
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start();
    this.activeNodes.push(noise, filter, gain);

    // Gentle bird chirp synthesis intervals
    this.startChirpInterval();
  }

  startBellInterval(intervalMs, notes) {
    const timer = setInterval(() => {
      if (!this.isPlaying || !this.ctx) {
        clearInterval(timer);
        return;
      }
      const note = notes[Math.floor(Math.random() * notes.length)];
      this.strikeBell(note);
    }, intervalMs);
  }

  strikeBell(freq) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.07, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 4.5);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    osc.stop(this.ctx.currentTime + 5);
  }

  startChirpInterval() {
    const timer = setInterval(() => {
      if (!this.isPlaying || !this.ctx) {
        clearInterval(timer);
        return;
      }
      this.playBirdChirp();
    }, 6000 + Math.random() * 5000);
  }

  playBirdChirp() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const startFreq = 2000 + Math.random() * 800;
    osc.frequency.setValueAtTime(startFreq, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(startFreq + 1200, this.ctx.currentTime + 0.1);
    osc.frequency.exponentialRampToValueAtTime(startFreq - 300, this.ctx.currentTime + 0.25);

    gain.gain.setValueAtTime(0.03, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.35);
  }

  // Individual Mixer stem control (for sound mixer cards)
  setStemVolume(stemName, volume) {
    this.init();
    if (volume <= 0) {
      if (this.mixerNodes[stemName]) {
        try {
          this.mixerNodes[stemName].gain.gain.setValueAtTime(0, this.ctx.currentTime);
        } catch (e) {}
      }
      return;
    }

    if (!this.mixerNodes[stemName]) {
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(volume * 0.15, this.ctx.currentTime);
      gain.connect(this.masterGain);

      let source;
      if (stemName === 'rain') {
        const buf = this.createNoiseBuffer('pink');
        source = this.ctx.createBufferSource();
        source.buffer = buf;
        source.loop = true;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, this.ctx.currentTime);
        source.connect(filter);
        filter.connect(gain);
        source.start();
      } else if (stemName === 'waves') {
        const buf = this.createNoiseBuffer('brown');
        source = this.ctx.createBufferSource();
        source.buffer = buf;
        source.loop = true;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(300, this.ctx.currentTime);
        source.connect(filter);
        filter.connect(gain);
        source.start();
      } else if (stemName === 'drone') {
        source = this.ctx.createOscillator();
        source.type = 'triangle';
        source.frequency.setValueAtTime(130.81, this.ctx.currentTime);
        source.connect(gain);
        source.start();
      } else if (stemName === 'binaural') {
        source = this.ctx.createOscillator();
        source.type = 'sine';
        source.frequency.setValueAtTime(216, this.ctx.currentTime);
        source.connect(gain);
        source.start();
      }
      this.mixerNodes[stemName] = { source, gain };
    } else {
      this.mixerNodes[stemName].gain.gain.linearRampToValueAtTime(volume * 0.15, this.ctx.currentTime + 0.1);
    }
  }
}

export const soundEngine = new SoundEngine();
