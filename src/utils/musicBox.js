// Gentle Web Audio API music-box lullaby rendition of "Happy Birthday" in F major.
// Plays with zero external files and stops cleanly on pause.

const NOTE_FREQ = {
  C3: 130.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
  Bb5: 932.33,
  C6: 1046.5,
};

// [beatStart, durationBeats, melodyNote, optionalHarmonyNotes[]]
const MELODY = [
  // Phrase 1: Happy birthday to you
  [0.0, 0.72, 'C5'],
  [0.75, 0.25, 'C5'],
  [1.0, 1.0, 'D5', ['F3', 'C4']],
  [2.0, 1.0, 'C5', ['A4']],
  [3.0, 1.0, 'F5', ['F3', 'C4']],
  [4.0, 2.0, 'E5', ['C3', 'G3', 'Bb3']],

  // Phrase 2: Happy birthday to you
  [6.0, 0.72, 'C5'],
  [6.75, 0.25, 'C5'],
  [7.0, 1.0, 'D5', ['C3', 'G3']],
  [8.0, 1.0, 'C5', ['E4']],
  [9.0, 1.0, 'G5', ['C3', 'G3']],
  [10.0, 2.0, 'F5', ['F3', 'C4', 'A4']],

  // Phrase 3: Happy birthday dear Nilanka
  [12.0, 0.72, 'C5'],
  [12.75, 0.25, 'C5'],
  [13.0, 1.0, 'C6', ['F3', 'C4']],
  [14.0, 1.0, 'A5', ['F4']],
  [15.0, 1.0, 'F5', ['A3', 'C4']],
  [16.0, 1.0, 'E5', ['Bb3', 'F4']],
  [17.0, 2.0, 'D5', ['Bb3', 'F4', 'D4']],

  // Phrase 4: Happy birthday to you
  [19.0, 0.72, 'Bb5'],
  [19.75, 0.25, 'Bb5'],
  [20.0, 1.0, 'A5', ['C3', 'F4']],
  [21.0, 1.0, 'F5', ['A4']],
  [22.0, 1.0, 'G5', ['C3', 'G3', 'E4']],
  [23.0, 2.6, 'F5', ['F3', 'C4', 'A4']],
];

const BPM = 86;
const BEAT_SEC = 60 / BPM;
const LOOP_BEATS = 27.5;

export function createMusicBoxPlayer() {
  let ctx = null;
  let master = null;
  let loopTimer = null;
  let active = false;

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = 0.0001;

    // Warm low-pass so tones feel soft like a wooden celesta / music box
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2400;
    filter.Q.value = 0.7;

    // Delicate echo for dreamy lullaby space
    const delay = ctx.createDelay(0.6);
    delay.delayTime.value = 0.34;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.26;
    const wet = ctx.createGain();
    wet.gain.value = 0.28;

    master.connect(filter);
    filter.connect(ctx.destination);
    filter.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(ctx.destination);

    return ctx;
  }

  function playPluck(freq, startTime, duration, peakGain, isHarmony = false) {
    if (!ctx || !master) return;

    const osc1 = ctx.createOscillator();
    osc1.type = isHarmony ? 'sine' : 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    const gain1 = ctx.createGain();
    const gain2 = ctx.createGain();

    const release = Math.max(duration * 1.4, isHarmony ? 2.1 : 1.5);
    const overtonePeak = peakGain * (isHarmony ? 0.12 : 0.22);

    gain1.gain.setValueAtTime(0.0001, startTime);
    gain1.gain.linearRampToValueAtTime(peakGain, startTime + 0.018);
    gain1.gain.exponentialRampToValueAtTime(0.0001, startTime + release);

    gain2.gain.setValueAtTime(0.0001, startTime);
    gain2.gain.linearRampToValueAtTime(overtonePeak, startTime + 0.012);
    gain2.gain.exponentialRampToValueAtTime(0.0001, startTime + release * 0.55);

    osc1.connect(gain1);
    osc2.connect(gain2);
    gain1.connect(master);
    gain2.connect(master);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + release + 0.08);
    osc2.stop(startTime + release + 0.08);
  }

  function scheduleLoop() {
    if (!active || !ctx) return;
    const base = ctx.currentTime + 0.08;

    for (const [beat, dur, note, harmony] of MELODY) {
      const freq = NOTE_FREQ[note];
      const t = base + beat * BEAT_SEC;
      if (freq) {
        playPluck(freq, t, dur * BEAT_SEC, 0.26, false);
      }
      if (harmony) {
        harmony.forEach((hNote, idx) => {
          const hFreq = NOTE_FREQ[hNote];
          if (hFreq) {
            playPluck(hFreq, t + idx * 0.045, 1.8 * BEAT_SEC, 0.095, true);
          }
        });
      }
    }

    loopTimer = window.setTimeout(scheduleLoop, LOOP_BEATS * BEAT_SEC * 1000);
  }

  return {
    async start() {
      const audioCtx = ensureContext();
      if (!audioCtx) return false;
      if (audioCtx.state === 'suspended') {
        try {
          await Promise.race([
            audioCtx.resume(),
            new Promise((resolve) => window.setTimeout(resolve, 180)),
          ]);
        } catch {
          return false;
        }
      }
      if (audioCtx.state !== 'running') {
        return false;
      }
      if (active) return true;
      active = true;
      const now = audioCtx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
      master.gain.exponentialRampToValueAtTime(0.55, now + 0.28);
      scheduleLoop();
      return true;
    },

    stop() {
      active = false;
      if (loopTimer) {
        window.clearTimeout(loopTimer);
        loopTimer = null;
      }
      if (ctx && master) {
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
        master.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      }
    },

    destroy() {
      active = false;
      if (loopTimer) {
        window.clearTimeout(loopTimer);
        loopTimer = null;
      }
      if (ctx) {
        ctx.close().catch(() => {});
        ctx = null;
        master = null;
      }
    },
  };
}
