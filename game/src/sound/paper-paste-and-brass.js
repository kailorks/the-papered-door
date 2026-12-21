// All the sound in the game, made from noise and a few sine waves. Nothing is recorded.
let ctx = null, out = null, hiss = null, quiet = false, drone = null;

export function wakeTheSound() {
  if (ctx) return void ctx.resume();
  ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = quiet ? 0 : 0.8; out.connect(ctx.destination);
  hiss = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  hum();
}
export function toggleSound() { quiet = !quiet; if (out) out.gain.setTargetAtTime(quiet ? 0 : 0.8, ctx.currentTime, 0.03); return quiet; }

function noise({ from = 0, long = 0.2, low = 800, high = low, loud = 0.3, sharp = 1, kind = 'bandpass', rise = 0.005 }) {
  if (!ctx) return;
  const t = ctx.currentTime + from, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = hiss; s.loop = true; f.type = kind; f.Q.value = sharp; f.frequency.setValueAtTime(low, t); f.frequency.exponentialRampToValueAtTime(high, t + long);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(loud, t + rise); g.gain.exponentialRampToValueAtTime(0.0001, t + long);
  s.connect(f).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + long + 0.05);
}
function tone({ from = 0, long = 0.3, pitch = 440, to = pitch, loud = 0.2, shape = 'sine' }) {
  if (!ctx) return;
  const t = ctx.currentTime + from, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = shape; o.frequency.setValueAtTime(pitch, t); o.frequency.exponentialRampToValueAtTime(to, t + long);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(loud, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + long);
  o.connect(g).connect(out); o.start(t); o.stop(t + long + 0.05);
}
function hum() {
  drone = ctx.createGain(); drone.gain.value = 0.035; drone.connect(out);
  for (const [p, l] of [[55, 1], [82.6, 0.5], [110.4, 0.35]]) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = p; g.gain.value = l; o.connect(g).connect(drone); o.start(); }
}
/** The room hums louder as you go into the pattern. */
export const humAt = (pattern) => drone?.gain.setTargetAtTime(0.03 + pattern * 0.09, ctx.currentTime, 0.5);

export const SOUNDS = {
  tear() { noise({ long: 0.62, low: 1500, high: 5200, loud: 0.34, sharp: 0.7, rise: 0.03 }); for (let i = 0; i < 16; i++) noise({ from: 0.02 + i * 0.036 + Math.random() * 0.02, long: 0.03, low: 2600 + Math.random() * 3000, loud: 0.3 * Math.random(), sharp: 3 }); noise({ from: 0.56, long: 0.22, low: 300, high: 160, loud: 0.35, sharp: 0.6 }); },
  paste() { for (let i = 0; i < 3; i++) noise({ from: i * 0.19, long: 0.2, low: 500 + i * 90, high: 900, loud: 0.24, sharp: 0.8, rise: 0.07 }); tone({ from: 0.55, long: 0.12, pitch: 130, to: 80, loud: 0.22 }); },
  take() { noise({ long: 0.07, low: 3000, loud: 0.2, sharp: 2 }); tone({ long: 0.16, pitch: 520, to: 780, loud: 0.13, shape: 'triangle' }); tone({ from: 0.07, long: 0.22, pitch: 780, loud: 0.1, shape: 'triangle' }); },
  leave() { tone({ long: 0.18, pitch: 210, to: 120, loud: 0.26 }); noise({ long: 0.12, low: 700, loud: 0.18 }); tone({ from: 0.2, long: 0.9, pitch: 311, to: 208, loud: 0.07, shape: 'triangle' }); },
  tick() { noise({ long: 0.022, low: 4200, loud: 0.34, sharp: 5 }); tone({ long: 0.03, pitch: 1500, to: 900, loud: 0.07, shape: 'square' }); },
  drop() { tone({ long: 0.13, pitch: 170, to: 90, loud: 0.42 }); noise({ long: 0.06, low: 1800, loud: 0.3, sharp: 2 }); },
  unlock() { SOUNDS.tick(); tone({ from: 0.1, long: 0.2, pitch: 150, to: 70, loud: 0.5 }); noise({ from: 0.1, long: 0.12, low: 1200, loud: 0.4, sharp: 1.4 }); noise({ from: 0.32, long: 0.5, low: 320, high: 720, loud: 0.16, sharp: 5, rise: 0.12 }); },
  wrong() { tone({ long: 0.22, pitch: 110, to: 92, loud: 0.4, shape: 'square' }); noise({ from: 0.05, long: 0.3, low: 240, loud: 0.3 }); },
  read() { for (const [i, p] of [392, 466, 587].entries()) tone({ from: i * 0.13, long: 0.7, pitch: p, loud: 0.1, shape: 'triangle' }); },
  gas() { noise({ long: 0.7, low: 900, high: 2400, loud: 0.14, sharp: 0.6, rise: 0.2 }); tone({ from: 0.2, long: 0.25, pitch: 90, to: 60, loud: 0.3 }); },
  out() { for (const [i, p] of [196, 247, 294, 392, 494].entries()) tone({ from: 0.2 + i * 0.16, long: 1.8, pitch: p, loud: 0.12, shape: 'triangle' }); SOUNDS.unlock(); },
  hung() { for (const [i, p] of [220, 208, 196, 185].entries()) tone({ from: i * 0.35, long: 1.6, pitch: p, to: p * 0.97, loud: 0.13, shape: 'triangle' }); },
  look() { noise({ long: 0.05, low: 1400, loud: 0.09, sharp: 1.5 }); },
};
export const play = (name) => ctx && SOUNDS[name]?.();
