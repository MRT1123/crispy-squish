'use strict';

// Q-version wax-shell toys built on the same unit-sphere wax / clay machinery
// as the original toys. The shapes and painted characters are original; the
// breakup into polygonal shell pieces and permanent dents come from the shared
// soft-body + wax-shell + clay solver.

function chibiBumpWeight(x, y, z, dx, dy, dz, width) {
  const l = Math.hypot(dx, dy, dz) || 1;
  const t = Math.max(-1, Math.min(1, (x * dx + y * dy + z * dz) / l));
  const a = Math.acos(t);
  return Math.exp(-(a / width) * (a / width));
}

function makeChibiShape(spec = {}) {
  const sx = spec.sx ?? 1, sy = spec.sy ?? 1, sz = spec.sz ?? 0.9;
  const bumps = spec.bumps || [];
  const flutes = spec.flutes || 0, fluteCount = spec.fluteCount || 14;
  return (x, y, z) => {
    let scale = 1, lift = 0;
    for (const b of bumps) {
      const w = chibiBumpWeight(x, y, z, b.dir[0], b.dir[1], b.dir[2], b.width);
      scale += (b.amp ?? 0) * w;
      lift += (b.stretch ?? 0) * w;
    }
    let px = x * scale, py = y * scale + lift, pz = z * scale;
    if (spec.taper) {
      const k = 1 - spec.taper * py;
      px *= k; pz *= k;
    }
    if (spec.pinch) {
      const w = spec.pinchWidth ?? 0.28;
      const k = 1 - spec.pinch * Math.exp(-(pz * pz) / (2 * w * w));
      px *= k; py *= k;
    }
    if (flutes) {
      const belt = Math.sqrt(Math.max(0, 1 - pz * pz));
      const k = 1 + flutes * Math.cos(fluteCount * Math.atan2(py, px)) * belt;
      px *= k; py *= k;
    }
    if (spec.bend) py += spec.bend * px * px;
    return [px * sx, py * sy, pz * sz];
  };
}

// Paint in the shell's lat/long texture space. The same helper colours 3D ear
// bumps without needing a second material.
function chibiPaintDirection(g, W, H, dir, rx, ry, color, dx = 0, dy = 0) {
  const l = Math.hypot(dir[0], dir[1], dir[2]) || 1;
  const u = 0.5 + Math.atan2(dir[0], dir[2]) / (2 * Math.PI);
  const v = 0.5 + Math.asin(Math.max(-1, Math.min(1, dir[1] / l))) / Math.PI;
  g.fillStyle = color;
  g.beginPath(); g.ellipse(u * W + dx, (1 - v) * H + dy, rx * W, ry * H, 0, 0, Math.PI * 2); g.fill();
}

function paintChibiShell(g, W, H, opts) {
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, opts.top);
  grad.addColorStop(0.52, opts.mid);
  grad.addColorStop(1, opts.bottom || opts.mid);
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  if (opts.fieldGradient) opts.fieldGradient(g, W, H);
  g.save();
  g.translate(W / 2, H * 0.605);
  g.scale(W / (2 * Math.PI), H / Math.PI);
  if (opts.front) opts.front(g);
  g.restore();
}

function chibiColorParts(color, fallback = [59, 42, 35]) {
  if (!color) return { rgb: fallback, alpha: 1 };
  const s = String(color).trim();
  if (s[0] === '#') {
    let h = s.slice(1);
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    if (h.length !== 6) return { rgb: fallback, alpha: 1 };
    return { rgb: [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)], alpha: 1 };
  }
  const m = s.match(/rgba?\(([^)]+)\)/i);
  if (m) {
    const p = m[1].split(',').map(Number);
    return { rgb: [p[0] || 0, p[1] || 0, p[2] || 0], alpha: p.length > 3 ? p[3] : 1 };
  }
  return { rgb: fallback, alpha: 1 };
}

function chibiMix(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

function chibiCss(rgb, alpha = 1) {
  return `rgba(${Math.round(rgb[0])},${Math.round(rgb[1])},${Math.round(rgb[2])},${alpha})`;
}

function chibiSoftEllipse(g, x, y, rx, ry, color, opacity = 1) {
  if (!color || rx <= 0 || ry <= 0) return;
  const parts = chibiColorParts(color);
  const grad = g.createRadialGradient(0, 0, 0.05, 0, 0, 1);
  grad.addColorStop(0, chibiCss(parts.rgb, parts.alpha * opacity));
  grad.addColorStop(0.6, chibiCss(parts.rgb, parts.alpha * opacity * 0.55));
  grad.addColorStop(1, chibiCss(parts.rgb, 0));
  g.save(); g.translate(x, y); g.scale(rx, ry);
  g.fillStyle = grad;
  g.beginPath(); g.arc(0, 0, 1, 0, Math.PI * 2); g.fill();
  g.restore();
}

function chibiBeadEye(g, x, y, rx, ry, color) {
  const parts = chibiColorParts(color || '#3b2a23');
  const light = chibiMix(parts.rgb, [255, 230, 208], 0.40);
  const mid = parts.rgb;
  const edge = chibiMix(parts.rgb, [22, 15, 12], 0.62);
  const grad = g.createRadialGradient(x - rx * 0.34, y - ry * 0.42, rx * 0.08, x, y, Math.max(rx, ry) * 1.18);
  grad.addColorStop(0, chibiCss(light, 1));
  grad.addColorStop(0.48, chibiCss(mid, 1));
  grad.addColorStop(1, chibiCss(edge, 1));
  g.fillStyle = grad;
  g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = chibiCss(edge, 0.35);
  g.lineWidth = Math.min(rx, ry) * 0.07;
  g.stroke();
  g.fillStyle = '#fff8ee';
  g.beginPath(); g.ellipse(x - rx * 0.36, y - ry * 0.40, rx * 0.30, ry * 0.27, 0, 0, Math.PI * 2); g.fill();
  g.globalAlpha = 0.58;
  g.beginPath(); g.ellipse(x + rx * 0.30, y + ry * 0.37, rx * 0.12, ry * 0.10, 0, 0, Math.PI * 2); g.fill();
  g.globalAlpha = 1;
}

function chibiHappyEye(g, x, y, rx, ry, color, down = false) {
  const parts = chibiColorParts(color || '#3b2a23');
  g.save();
  g.strokeStyle = chibiCss(parts.rgb, 0.92);
  g.lineWidth = Math.max(0.014, rx * 0.42);
  g.lineCap = 'round';
  g.beginPath();
  if (down) {
    g.moveTo(x - rx * 0.9, y - ry * 0.2);
    g.quadraticCurveTo(x, y + ry * 0.75, x + rx * 0.9, y - ry * 0.2);
  } else {
    g.moveTo(x - rx * 0.9, y + ry * 0.28);
    g.quadraticCurveTo(x, y - ry * 0.72, x + rx * 0.9, y + ry * 0.28);
  }
  g.stroke();
  g.restore();
}

function chibiFace(g, o = {}) {
  const eyeX = o.eyeX ?? 0.205, eyeY = o.eyeY ?? -0.055;
  const eyeRX = o.eyeRX ?? 0.054, eyeRY = o.eyeRY ?? 0.066;
  const eyeColor = o.eyeColor || '#3b2a23';
  if (o.muzzle) {
    chibiSoftEllipse(g, 0, o.muzzleY ?? 0.085, o.muzzleRX ?? 0.30, o.muzzleRY ?? 0.25, o.muzzle, 0.95);
  }
  if (o.patches) {
    for (const side of [-1, 1]) {
      chibiSoftEllipse(g, side * (o.patchX ?? 0.25), o.patchY ?? -0.045, o.patchRX ?? 0.17, o.patchRY ?? 0.20, o.patches, 1);
    }
  }
  for (const side of [-1, 1]) {
    if (o.blush !== false) {
      chibiSoftEllipse(g, side * (o.blushX ?? 0.34), o.blushY ?? 0.055, o.blushRX ?? 0.078, o.blushRY ?? 0.039, o.blush || 'rgba(236,143,129,.55)', 1);
    }
    let style = o.eyeStyle || 'open';
    if (style === 'wink') style = side > 0 ? 'happy' : 'open';
    if (style === 'none') continue;
    if (style === 'happy') chibiHappyEye(g, side * eyeX, eyeY, eyeRX, eyeRY, eyeColor, false);
    else if (style === 'closed') chibiHappyEye(g, side * eyeX, eyeY, eyeRX, eyeRY, eyeColor, true);
    else chibiBeadEye(g, side * eyeX, eyeY, eyeRX, eyeRY, o.eyeColor2 && o.eyeColor2[side < 0 ? 0 : 1] || eyeColor);
  }
  if (o.nose) {
    const parts = chibiColorParts(o.nose);
    g.fillStyle = chibiCss(parts.rgb, parts.alpha);
    g.beginPath(); g.ellipse(0, o.noseY ?? 0.005, o.noseRX ?? 0.032, o.noseRY ?? 0.025, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,.25)';
    g.beginPath(); g.ellipse(-(o.noseRX ?? 0.032) * 0.32, (o.noseY ?? 0.005) - (o.noseRY ?? 0.025) * 0.35, (o.noseRX ?? 0.032) * 0.28, (o.noseRY ?? 0.025) * 0.22, 0, 0, Math.PI * 2); g.fill();
  }
  const my = o.mouthY ?? 0.055;
  if (o.mouth !== 'none') {
    g.strokeStyle = o.mouthColor || '#59382f';
    g.lineWidth = o.mouthWidth ?? 0.017;
    g.lineCap = 'round';
    if (o.mouth === 'w') {
      g.beginPath();
      g.moveTo(-0.052, my); g.quadraticCurveTo(-0.026, my + 0.038, 0, my);
      g.quadraticCurveTo(0.026, my + 0.038, 0.052, my); g.stroke();
    } else if (o.mouth === 'open') {
      g.fillStyle = o.mouthFill || '#7a3a3a';
      g.beginPath(); g.ellipse(0, my + 0.018, 0.043, 0.029, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,170,170,.48)';
      g.beginPath(); g.ellipse(0, my + 0.030, 0.022, 0.014, 0, 0, Math.PI * 2); g.fill();
    } else if (o.mouth === 'straight') {
      g.beginPath(); g.moveTo(-0.034, my); g.lineTo(0.034, my); g.stroke();
    } else if (o.mouth === 'wide') {
      g.beginPath(); g.moveTo(-0.110, my); g.quadraticCurveTo(0, my + 0.070, 0.110, my); g.stroke();
    } else {
      g.beginPath(); g.moveTo(-0.050, my); g.quadraticCurveTo(0, my + 0.052, 0.050, my); g.stroke();
    }
  }
  if (o.whiskers) {
    g.strokeStyle = o.whiskers;
    g.lineWidth = 0.011;
    for (const side of [-1, 1]) {
      for (const dy of [-0.02, 0.03]) {
        g.beginPath(); g.moveTo(side * 0.27, 0.03 + dy); g.lineTo(side * 0.46, 0.01 + dy * 1.3); g.stroke();
      }
    }
  }
}

function chibiCoreFace(g, o = {}) {
  chibiFace(g, {
    eyeX: 0.166, eyeY: -0.045, eyeRX: 0.041, eyeRY: 0.052,
    eyeColor: '#4b3028', nose: '#5a3a2d', noseRX: 0.020, noseRY: 0.016,
    mouth: 'w', mouthY: 0.052, mouthColor: '#5a3a2d', mouthWidth: 0.015,
    blush: 'rgba(233,125,137,.48)', blushX: 0.262, blushY: 0.032,
    blushRX: 0.052, blushRY: 0.026, eyeStyle: 'happy', ...o
  });
}

function paintChibiCore(g, W, H, opts) {
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, opts.top);
  grad.addColorStop(0.52, opts.mid);
  grad.addColorStop(1, opts.bottom);
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  if (opts.field) opts.field(g, W, H);
  g.save();
  g.translate(W / 2, H * 0.605);
  g.scale(W / (2 * Math.PI), H / Math.PI);
  if (opts.front) opts.front(g);
  g.restore();
}

function chibiScatter(g, seed, n, x0, x1, y0, y1, color, rMin, rMax, aspect = 1) {
  let s = seed >>> 0;
  const next = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < n; i++) {
    const x = x0 + (x1 - x0) * next(), y = y0 + (y1 - y0) * next();
    const r = rMin + (rMax - rMin) * next();
    g.fillStyle = color;
    g.beginPath(); g.ellipse(x, y, r, r * aspect, next() * Math.PI, 0, Math.PI * 2); g.fill();
  }
}

function chibiSwirl(g, cx, cy, r0, r1, turns, color, width) {
  g.strokeStyle = color; g.lineWidth = width; g.lineCap = 'round';
  g.beginPath();
  for (let i = 0; i <= 72; i++) {
    const t = i / 72, a = t * turns * Math.PI * 2, r = r0 + (r1 - r0) * t;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.58;
    if (i) g.lineTo(x, y); else g.moveTo(x, y);
  }
  g.stroke();
}

function drawRabbitCore(g, W, H) {
  paintChibiCore(g, W, H, {
    top: '#fde7ea', mid: '#f5bcc8', bottom: '#e994aa',
    front(g) {
      g.save();
      chibiSwirl(g, 0, 0.02, 0.05, 0.42, 1.16, 'rgba(255,247,247,.42)', 0.034);
      chibiSwirl(g, 0, 0.015, 0.06, 0.31, -1.04, 'rgba(255,255,255,.30)', 0.023);
      for (const [x, y, s] of [[-0.38, 0.20, 0.060], [0.32, 0.26, 0.050], [-0.27, 0.35, 0.045], [0.42, 0.08, 0.040]]) {
        g.fillStyle = 'rgba(207,55,76,.86)';
        g.beginPath(); g.ellipse(x, y, s * 1.25, s, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = 'rgba(255,233,168,.92)';
        for (const [dx, dy] of [[-0.30, -0.20], [0.20, -0.10], [0.05, 0.26]]) {
          g.beginPath(); g.ellipse(x + dx * s, y + dy * s, s * 0.11, s * 0.06, 0, 0, Math.PI * 2); g.fill();
        }
      }
      chibiSoftEllipse(g, 0, -0.015, 0.26, 0.23, 'rgba(255,246,247,.32)');
      chibiCoreFace(g, { eyeColor: '#542c30', nose: '#b05a68', mouthColor: '#5a3035', blush: 'rgba(231,116,135,.55)' });
      g.restore();
    }
  });
}

function chibiFillingCore(o) {
  return function (g, W, H) {
    paintChibiCore(g, W, H, {
      top: o.top, mid: o.mid, bottom: o.bottom,
      front(gg) {
        if (o.swirls) for (const [cx, cy, r0, r1, turns, color, width] of o.swirls) chibiSwirl(gg, cx, cy, r0, r1, turns, color, width);
        if (o.specks) for (const sp of o.specks) chibiScatter(gg, sp[0], sp[1], sp[2], sp[3], sp[4], sp[5], sp[6], sp[7], sp[8], sp[9] ?? 1);
        if (o.after) o.after(gg);
        if (o.halo) chibiSoftEllipse(gg, 0, o.halo[0], o.halo[1], o.halo[2], o.halo[3]);
        if (o.face) chibiCoreFace(gg, o.face);
      }
    });
  };
}

function chibiDecorSeed(g, x, y, rx, ry, color) {
  g.fillStyle = color;
  g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill();
}

function chibiLeaf(g, x, y, s, color) {
  g.fillStyle = color;
  for (const a of [-0.9, 0.9]) {
    g.save(); g.translate(x, y); g.rotate(a);
    g.beginPath(); g.ellipse(0, -s * 0.6, s * 0.28, s * 0.75, 0, 0, Math.PI * 2); g.fill();
    g.restore();
  }
}

function chibiStrawberry(g, x, y, s) {
  g.fillStyle = '#e4515e';
  g.beginPath(); g.ellipse(x, y, s * 0.78, s, 0, 0, Math.PI * 2); g.fill();
  for (const [dx, dy] of [[-0.28, -0.15], [0.22, -0.24], [0.08, 0.06], [-0.14, 0.24], [0.36, 0.18]]) {
    chibiDecorSeed(g, x + dx * s, y + dy * s, s * 0.09, s * 0.13, '#ffe4ab');
  }
  chibiLeaf(g, x, y - s * 1.02, s * 0.58, '#4f9b51');
}

function chibiCherry(g, x, y, s) {
  g.save();
  g.strokeStyle = '#5f7b3f'; g.lineWidth = s * 0.14; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x, y - s * 0.72); g.quadraticCurveTo(x + s * 0.20, y - s * 1.25, x + s * 0.42, y - s * 1.05); g.stroke();
  const grad = g.createRadialGradient(x - s * 0.32, y - s * 0.36, s * 0.05, x, y, s * 1.12);
  grad.addColorStop(0, '#ef6670'); grad.addColorStop(0.55, '#c52234'); grad.addColorStop(1, '#8d1220');
  g.fillStyle = grad;
  g.beginPath(); g.ellipse(x, y, s, s * 0.92, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = 'rgba(255,255,255,.56)';
  g.beginPath(); g.ellipse(x - s * 0.35, y - s * 0.35, s * 0.19, s * 0.14, 0, 0, Math.PI * 2); g.fill();
  g.restore();
}

function chibiCaramelCap(g, y = -0.35, color = '#a45a19') {
  g.fillStyle = color;
  g.beginPath(); g.ellipse(0, y, 0.33, 0.13, 0, 0, Math.PI * 2); g.fill();
  for (const [x, len] of [[-0.31, 0.12], [0.27, 0.09], [-0.10, 0.06], [0.13, 0.16]]) {
    g.beginPath(); g.ellipse(x, y + len * 1.5, 0.038, len, 0, 0, Math.PI * 2); g.fill();
  }
  g.fillStyle = 'rgba(255,220,150,.35)';
  g.beginPath(); g.ellipse(-0.02, y - 0.035, 0.15, 0.03, 0, 0, Math.PI * 2); g.fill();
}

function chibiBeak(g, y = 0.005, w = 0.075, color = '#f0a12b') {
  g.fillStyle = color;
  g.beginPath(); g.moveTo(0, y); g.lineTo(-w, y + 0.07); g.lineTo(w, y + 0.07); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,220,140,.45)';
  g.beginPath(); g.ellipse(-w * 0.25, y + 0.032, w * 0.22, 0.010, 0, 0, Math.PI * 2); g.fill();
}

const chibiCores = {
  rabbit: drawRabbitCore,
  capybara: chibiFillingCore({
    top: '#fff5dd', mid: '#f8e3b6', bottom: '#eecb90',
    swirls: [[0, 0.02, 0.05, 0.42, 1.15, 'rgba(255,253,243,.38)', 0.032]],
    specks: [[17, 20, -0.5, 0.5, -0.28, 0.38, 'rgba(166,112,58,.25)', 0.010, 0.020, 1.2]],
    halo: [-0.015, 0.26, 0.22, 'rgba(255,252,243,.28)'],
    face: { eyeStyle: 'open', eyeColor: '#4a2b20', nose: '#6a3f29', mouthColor: '#5a3527', blush: 'rgba(236,138,112,.50)' }
  }),
  shiba: chibiFillingCore({
    top: '#bd7568', mid: '#944a43', bottom: '#6e2f2f',
    swirls: [[0, 0.03, 0.05, 0.40, 1.0, 'rgba(255,190,168,.18)', 0.030]],
    specks: [[13, 18, -0.5, 0.5, -0.28, 0.38, 'rgba(69,27,25,.45)', 0.018, 0.032, 1.25]],
    face: { eyeStyle: 'open', eyeColor: '#fff0dc', nose: '#ffe2c2', mouthColor: '#ffe2c2', blush: 'rgba(255,167,152,.36)' }
  }),
  panda: chibiFillingCore({
    top: '#5b5046', mid: '#352d27', bottom: '#1d1916',
    swirls: [[0, 0.02, 0.05, 0.40, 1.1, 'rgba(196,176,154,.16)', 0.030]],
    specks: [[23, 24, -0.5, 0.5, -0.28, 0.38, 'rgba(255,246,225,.52)', 0.009, 0.018]],
    face: { eyeStyle: 'open', eyeColor: '#fff4df', nose: '#ffe9cf', mouthColor: '#ffe9cf', blush: 'rgba(255,176,160,.34)' }
  }),
  daifuku: chibiFillingCore({
    top: '#fff1f3', mid: '#f8cdd6', bottom: '#eba2b2',
    swirls: [[0, 0.02, 0.05, 0.42, 1.15, 'rgba(255,251,249,.40)', 0.030]],
    specks: [[31, 15, -0.5, 0.5, -0.25, 0.38, 'rgba(209,59,82,.75)', 0.035, 0.055, 1.2],
      [37, 40, -0.5, 0.5, -0.30, 0.40, 'rgba(255,233,170,.80)', 0.007, 0.012]],
    halo: [-0.015, 0.26, 0.22, 'rgba(255,251,252,.32)'],
    face: { eyeStyle: 'happy', eyeColor: '#4a242c', nose: '#b05a68', mouthColor: '#542a31', blush: 'rgba(232,120,140,.55)' }
  }),
  penguin: chibiFillingCore({
    top: '#fff9ea', mid: '#f9e8c3', bottom: '#efd49a',
    swirls: [[0, 0.02, 0.05, 0.40, 1.2, 'rgba(255,252,240,.40)', 0.030]],
    specks: [[11, 30, -0.5, 0.5, -0.28, 0.38, 'rgba(70,45,33,.30)', 0.008, 0.016]],
    halo: [-0.015, 0.26, 0.22, 'rgba(255,251,240,.30)'],
    face: { eyeStyle: 'happy', eyeColor: '#3b2720', nose: '#4a3025', mouthColor: '#4a3025', blush: 'rgba(236,136,128,.45)' }
  }),
  peach: chibiFillingCore({
    top: '#ffeada', mid: '#ffbea8', bottom: '#ee8e7a',
    swirls: [[0, 0.02, 0.05, 0.42, 1.1, 'rgba(255,247,243,.33)', 0.030]],
    specks: [[3, 15, -0.5, 0.5, -0.28, 0.38, 'rgba(255,227,200,.55)', 0.025, 0.045, 1.2],
      [7, 30, -0.5, 0.5, -0.30, 0.40, 'rgba(255,250,240,.55)', 0.006, 0.011]],
    halo: [-0.015, 0.26, 0.22, 'rgba(255,244,241,.28)'],
    face: { eyeStyle: 'open', eyeColor: '#5a2b29', nose: '#8a4a3e', mouthColor: '#6a352f', blush: 'rgba(238,120,105,.50)' }
  }),
  catPudding: chibiFillingCore({
    top: '#fff6ce', mid: '#f9d86c', bottom: '#e6ab3c',
    swirls: [[0, 0.02, 0.05, 0.42, 1.2, 'rgba(173,98,33,.22)', 0.032]],
    specks: [[5, 18, -0.5, 0.5, -0.25, 0.36, 'rgba(160,88,30,.22)', 0.012, 0.022]],
    halo: [-0.015, 0.26, 0.22, 'rgba(255,252,231,.28)'],
    face: { eyeStyle: 'happy', eyeColor: '#4b2c1c', nose: '#683e23', mouthColor: '#5a341e', blush: 'rgba(238,132,86,.45)' }
  }),
  mango: chibiFillingCore({
    top: '#fffef4', mid: '#fbf1d7', bottom: '#f2e3bb',
    swirls: [[0, 0.02, 0.05, 0.42, 1.15, 'rgba(255,255,250,.45)', 0.030]],
    specks: [[9, 36, -0.5, 0.5, -0.30, 0.40, 'rgba(226,206,163,.35)', 0.010, 0.020, 1.8],
      [19, 10, -0.5, 0.5, -0.22, 0.36, 'rgba(255,190,66,.74)', 0.035, 0.060, 1.15]],
    halo: [-0.015, 0.26, 0.22, 'rgba(255,255,255,.30)'],
    face: { eyeStyle: 'open', eyeColor: '#4b3521', nose: '#7a5329', mouthColor: '#5c3f23', blush: 'rgba(241,142,80,.45)' }
  }),
  hamster: chibiFillingCore({
    top: '#ffefa9', mid: '#f9cc66', bottom: '#e7a93a',
    swirls: [[0, 0.02, 0.05, 0.42, 1.2, 'rgba(255,251,228,.35)', 0.030]],
    specks: [[11, 10, -0.5, 0.5, -0.25, 0.35, 'rgba(196,134,35,.30)', 0.035, 0.065, 0.9]],
    halo: [-0.015, 0.26, 0.22, 'rgba(255,252,233,.30)'],
    face: { eyeStyle: 'happy', eyeColor: '#4d301d', nose: '#b06a47', mouthColor: '#5c3a20', blush: 'rgba(239,134,84,.45)' }
  }),
  avocado: chibiFillingCore({
    top: '#f1f8c7', mid: '#cbe28d', bottom: '#a1bf64',
    swirls: [[0, 0.02, 0.05, 0.42, 1.1, 'rgba(255,255,238,.28)', 0.030]],
    specks: [[5, 24, -0.5, 0.5, -0.28, 0.38, 'rgba(255,250,205,.35)', 0.008, 0.016],
      [17, 10, -0.5, 0.5, -0.20, 0.32, 'rgba(111,135,62,.24)', 0.012, 0.020]],
    halo: [-0.015, 0.26, 0.22, 'rgba(255,255,238,.24)'],
    face: { eyeStyle: 'open', eyeColor: '#3c3c22', nose: '#556036', mouthColor: '#46512d', blush: 'rgba(221,144,104,.40)' }
  }),
  duck: chibiFillingCore({
    top: '#fff0b5', mid: '#f7c050', bottom: '#e09025',
    swirls: [[0, 0.02, 0.05, 0.42, 1.1, 'rgba(255,250,224,.32)', 0.030]],
    specks: [[21, 24, -0.5, 0.5, -0.28, 0.38, 'rgba(255,244,200,.38)', 0.010, 0.020, 1.4]],
    halo: [-0.015, 0.26, 0.22, 'rgba(255,248,223,.28)'],
    face: { eyeStyle: 'happy', eyeColor: '#57331d', nose: '#7a4724', mouthColor: '#63391f', blush: 'rgba(236,137,82,.45)' }
  }),
  caramelPudding: chibiFillingCore({
    top: '#fff5ca', mid: '#f6d166', bottom: '#de9b32',
    swirls: [[0, 0.02, 0.05, 0.42, 1.25, 'rgba(147,82,27,.26)', 0.032]],
    specks: [[3, 18, -0.5, 0.5, -0.25, 0.36, 'rgba(147,81,28,.20)', 0.010, 0.020]],
    halo: [-0.015, 0.26, 0.22, 'rgba(255,250,227,.26)'],
    face: { eyeStyle: 'happy', eyeColor: '#4b2c1d', nose: '#633b20', mouthColor: '#56311b', blush: 'rgba(236,132,82,.45)' }
  }),
  fox: chibiFillingCore({
    top: '#fff5e4', mid: '#f7d7a5', bottom: '#eab475',
    swirls: [[0, 0.02, 0.05, 0.42, 1.1, 'rgba(255,252,243,.33)', 0.030],
      [0, 0.02, 0.06, 0.32, -0.9, 'rgba(169,95,39,.22)', 0.022]],
    specks: [[15, 20, -0.5, 0.5, -0.28, 0.38, 'rgba(140,85,39,.22)', 0.010, 0.019, 1.2]],
    halo: [-0.015, 0.26, 0.22, 'rgba(255,252,245,.30)'],
    face: { eyeStyle: 'open', eyeColor: '#472a1d', nose: '#6a3f25', mouthColor: '#58331d', blush: 'rgba(233,130,86,.45)' }
  }),
  macaron: chibiFillingCore({
    top: '#fff3f6', mid: '#f9d0dc', bottom: '#eba8bb',
    swirls: [[0, 0.02, 0.05, 0.42, 1.1, 'rgba(255,252,251,.42)', 0.030]],
    specks: [[21, 26, -0.5, 0.5, -0.28, 0.38, 'rgba(255,255,255,.62)', 0.009, 0.017, 1.2],
      [7, 10, -0.5, 0.5, -0.20, 0.32, 'rgba(233,136,160,.35)', 0.013, 0.024]],
    halo: [-0.015, 0.26, 0.22, 'rgba(255,252,253,.34)'],
    face: { eyeStyle: 'happy', eyeColor: '#4b2830', nose: '#a85b6d', mouthColor: '#5a2e36', blush: 'rgba(234,117,142,.55)' }
  }),
  frog: chibiFillingCore({
    top: '#eaf5d2', mid: '#c2dc8f', bottom: '#92ba5e',
    swirls: [[0, 0.02, 0.05, 0.42, 1.1, 'rgba(255,254,238,.34)', 0.030]],
    specks: [[13, 20, -0.5, 0.5, -0.28, 0.38, 'rgba(122,154,71,.28)', 0.010, 0.018, 1.2]],
    halo: [-0.015, 0.26, 0.22, 'rgba(255,255,239,.30)'],
    face: { eyeStyle: 'open', eyeColor: '#28351d', nose: '#405026', mouthColor: '#34421d', blush: 'rgba(226,142,103,.40)' }
  }),
  croissant: chibiFillingCore({
    top: '#fff8e9', mid: '#f9dfb1', bottom: '#eab970',
    swirls: [[0, 0.02, 0.05, 0.42, 1.15, 'rgba(255,252,243,.35)', 0.030]],
    specks: [[19, 22, -0.5, 0.5, -0.28, 0.38, 'rgba(164,103,45,.22)', 0.010, 0.020, 1.2]],
    halo: [-0.015, 0.26, 0.22, 'rgba(255,253,246,.30)'],
    face: { eyeStyle: 'happy', eyeColor: '#4b2f1d', nose: '#6a4222', mouthColor: '#59371d', blush: 'rgba(235,132,84,.45)' }
  }),
  whale: chibiFillingCore({
    top: '#ebf4ff', mid: '#aecdf5', bottom: '#6f9ada',
    swirls: [[0, 0.02, 0.05, 0.42, 1.1, 'rgba(255,255,255,.34)', 0.030]],
    specks: [[17, 20, -0.5, 0.5, -0.28, 0.38, 'rgba(49,79,147,.24)', 0.012, 0.025],
      [23, 30, -0.5, 0.5, -0.30, 0.40, 'rgba(255,255,255,.62)', 0.006, 0.012]],
    halo: [-0.015, 0.26, 0.22, 'rgba(255,255,255,.26)'],
    face: { eyeStyle: 'open', eyeColor: '#fff2df', nose: '#ffe8ce', mouthColor: '#ffe8ce', blush: 'rgba(255,180,170,.32)' }
  })
};

function chibiDuckBill(g, x = 0, y = 0.025, w = 0.11, h = 0.041, color = '#e78227') {
  g.save();
  g.fillStyle = color;
  g.beginPath(); g.ellipse(x, y, w, h, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(112,60,18,.42)'; g.lineWidth = 0.012; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x - w * 0.58, y + h * 0.12); g.quadraticCurveTo(x, y + h * 0.58, x + w * 0.58, y + h * 0.12); g.stroke();
  g.fillStyle = 'rgba(255,207,125,.48)';
  g.beginPath(); g.ellipse(x - w * 0.24, y - h * 0.26, w * 0.27, h * 0.20, 0, 0, Math.PI * 2); g.fill();
  g.restore();
}

function chibiBuildToy(o) {
  const shell = {
    thickness: 0.029, rough: 0.38, coat: 0.45, coatRough: 0.25, sheen: 0.1,
    edge: [0.98, 0.94, 0.90], edgeAmt: 0.5, speck: 0.04, grain: 0.3,
    ...(o.shell || {})
  };
  return {
    name: o.name, label: o.label, background: o.background, resetLabel: o.resetLabel || '换一颗',
    category: o.category, tags: o.tags,
    help: o.help,
    bag: o.bag ?? !!o.twistWrap, twistWrap: o.twistWrap,
    labelAtBottom: o.labelAtBottom ?? (!!o.bag || !!o.twistWrap),
    drawCore: o.drawCore || (o.coreStyle ? chibiCores[o.coreStyle] : undefined),
    shape: o.shape,
    draw(g, W, H) {
      paintChibiShell(g, W, H, {
        top: o.top, mid: o.mid, bottom: o.bottom || o.mid,
        fieldGradient: o.fieldGradient, front: o.front
      });
    },
    displayScale: o.displayScale ?? 0.8,
    camTilt: o.camTilt ?? (o.twistWrap ? 21 : undefined),
    shell,
    core: o.core, coreSheen: o.coreSheen || '#fff8ee', coreSpeck: o.coreSpeck ?? 0.04,
    chip: o.chip, crumb: o.crumb
  };
}

function createChibiCatalog() {
  const rabbit = chibiBuildToy({
    name: '垂耳兔麻薯', label: '垂耳兔草莓麻薯', background: '#F5E4E5',
    help: '一只垂耳兔草莓麻薯。按住会留下永久凹痕，蜡壳会裂成多边形小块，松手不会弹回来。',
    bag: true, twistWrap: true, camTilt: 21,
    shape: makeChibiShape({
      sx: 1.02, sy: 0.98, sz: 0.82,
      bumps: [
        { dir: [-0.80, 0.18, 0.18], width: 0.28, amp: 0.32, stretch: -0.32 },
        { dir: [0.80, 0.18, 0.18], width: 0.28, amp: 0.32, stretch: -0.32 },
        { dir: [0, 0.98, 0.10], width: 0.20, amp: -0.10, stretch: -0.10 }
      ]
    }),
    top: '#fff6f6', mid: '#f7dfe0', bottom: '#e9c7c9',
    fieldGradient(g, W, H) {
      chibiPaintDirection(g, W, H, [-0.78, 0.16, 0.30], 0.050, 0.100, 'rgba(242,160,170,.78)');
      chibiPaintDirection(g, W, H, [0.78, 0.16, 0.30], 0.050, 0.100, 'rgba(242,160,170,.78)');
    },
    front(g) {
      chibiStrawberry(g, 0, -0.34, 0.13);
      chibiFace(g, { nose: '#d98b91', noseRX: 0.020, noseRY: 0.016, mouth: 'w', mouthY: 0.060,
        blush: 'rgba(233,125,137,.55)' });
    },
    displayScale: 0.88,
    shell: { rough: 0.38, coat: 0.6, coatRough: 0.22, sheen: 0.12,
      edge: [0.98, 0.92, 0.92], edgeAmt: 0.5, speck: 0.035, grain: 0.2 },
    core: '#f2b8c4', coreSheen: '#fff4f6', coreSpeck: 0.035,
    coreStyle: 'rabbit',
    chip: ['#f2e2e2', '#ffffff'], crumb: ['#f2e2e2', '#ffffff']
  });

  const panda = chibiBuildToy({
    name: '熊猫芝麻团', label: '熊猫黑芝麻团', background: '#E8E4DD',
    help: '熊猫黑芝麻团：蜡壳碎裂、黑芝麻软芯留下永久凹痕，不是弹力球。',
    coreStyle: 'panda',
    bag: true, twistWrap: true,
    shape: makeChibiShape({
      sx: 1.0, sy: 0.98, sz: 0.86,
      bumps: [
        { dir: [-0.40, 0.83, 0.05], width: 0.27, amp: 0.28, stretch: 0.14 },
        { dir: [0.40, 0.83, 0.05], width: 0.27, amp: 0.28, stretch: 0.14 },
        { dir: [0, 0.94, 0.10], width: 0.22, amp: -0.10, stretch: -0.16 }
      ]
    }),
    top: '#fffdf8', mid: '#f2eee6', bottom: '#ddd6c7',
    fieldGradient(g, W, H) {
      chibiPaintDirection(g, W, H, [-0.40, 0.83, 0.05], 0.075, 0.085, '#221f1d');
      chibiPaintDirection(g, W, H, [0.40, 0.83, 0.05], 0.075, 0.085, '#221f1d');
    },
    front(g) {
      g.fillStyle = '#262321';
      for (const side of [-1, 1]) {
        g.save(); g.translate(side * 0.238, -0.050); g.rotate(side * 0.16);
        g.beginPath(); g.ellipse(0, 0, 0.142, 0.170, 0, 0, Math.PI * 2); g.fill();
        g.restore();
      }
      for (const side of [-1, 1]) {
        g.save(); g.translate(side * 0.57, 0.31); g.rotate(side * 0.42);
        g.beginPath(); g.ellipse(0, 0, 0.105, 0.195, 0, 0, Math.PI * 2); g.fill();
        g.restore();
      }
      chibiFace(g, { eyeStyle: 'none', nose: '#2d2824', noseRX: 0.030, noseRY: 0.024,
        mouth: 'w', mouthY: 0.065, blush: 'rgba(233,154,154,.38)',
        blushX: 0.325, blushY: 0.170, blushRX: 0.068, blushRY: 0.032 });
      for (const side of [-1, 1]) {
        g.fillStyle = '#f8f0e2';
        g.beginPath(); g.ellipse(side * 0.238, -0.045, 0.034, 0.043, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#1f1b19';
        g.beginPath(); g.ellipse(side * 0.238, -0.050, 0.021, 0.028, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#fff8ee';
        g.beginPath(); g.ellipse(side * 0.238 - 0.007, -0.060, 0.008, 0.009, 0, 0, Math.PI * 2); g.fill();
      }
    },
    displayScale: 0.86,
    shell: { rough: 0.4, coat: 0.5, coatRough: 0.25, sheen: 0.1,
      edge: [0.9, 0.9, 0.86], edgeAmt: 0.55, speck: 0.045, grain: 0.3 },
    core: '#2b2724', coreSheen: '#77706a', coreSpeck: 0.02,
    chip: ['#2d2925', '#3a3531'], crumb: ['#2d2925', '#4a423c']
  });

  const shiba = chibiBuildToy({
    name: '柴犬铜锣烧', label: '柴犬铜锣烧', background: '#F2E4C9',
    help: '柴犬铜锣烧：压下去会留在扁扁的凹痕里，蜡壳裂开露出红豆软芯。',
    coreStyle: 'shiba',
    bag: true, twistWrap: true,
    shape: makeChibiShape({
      sx: 1.06, sy: 1.0, sz: 0.65,
      bumps: [
        { dir: [-0.38, 0.84, 0.10], width: 0.18, amp: 0.18, stretch: 0.20 },
        { dir: [0.38, 0.84, 0.10], width: 0.18, amp: 0.18, stretch: 0.20 },
        { dir: [0, 0.96, 0.10], width: 0.20, amp: -0.08, stretch: -0.10 }
      ]
    }),
    top: '#e8ba77', mid: '#dca25a', bottom: '#ca8f48',
    front(g) {
      for (const side of [-1, 1]) {
        chibiSoftEllipse(g, side * 0.155, -0.170, 0.044, 0.027, 'rgba(255,247,224,.70)');
      }
      chibiFace(g, { muzzle: 'rgba(255,246,221,.68)', muzzleY: 0.080, muzzleRX: 0.22, muzzleRY: 0.17,
        nose: '#3b2a23', noseRX: 0.028, noseRY: 0.023, mouth: 'w', mouthY: 0.065,
        blush: 'rgba(228,123,109,.45)', whiskers: 'rgba(80,55,38,.32)' });
    },
    displayScale: 0.88,
    shell: { rough: 0.46, coat: 0.2, coatRough: 0.4, sheen: 0.08,
      edge: [0.96, 0.84, 0.62], edgeAmt: 0.4, speck: 0.035, grain: 0.65 },
    core: '#884b4a', coreSheen: '#d7a09d', coreSpeck: 0.02,
    chip: ['#b27b3f', '#e3b774'], crumb: ['#b27b3f', '#e3b774']
  });

  const capybara = chibiBuildToy({
    name: '水豚曲奇', label: '水豚黄油曲奇', background: '#F1E4D1',
    help: '水豚黄油曲奇：按住会留下永久凹痕，脆蜡壳碎成小块，不会弹回来。',
    coreStyle: 'capybara',
    bag: true, labelAtBottom: true,
    shape: makeChibiShape({
      sx: 1.02, sy: 0.98, sz: 0.76,
      bumps: [
        { dir: [-0.42, 0.82, 0.12], width: 0.25, amp: 0.16, stretch: 0.06 },
        { dir: [0.42, 0.82, 0.12], width: 0.25, amp: 0.16, stretch: 0.06 },
        { dir: [0, 0.94, 0.15], width: 0.22, amp: -0.06, stretch: -0.06 }
      ]
    }),
    top: '#f5d59c', mid: '#dcab68', bottom: '#be8344',
    fieldGradient(g, W, H) {
      chibiPaintDirection(g, W, H, [-0.41, 0.80, 0.25], 0.040, 0.050, 'rgba(255,232,193,.55)');
      chibiPaintDirection(g, W, H, [0.41, 0.80, 0.25], 0.040, 0.050, 'rgba(255,232,193,.55)');
    },
    front(g) {
      // A tiny yuzu on the capybara's head.
      g.fillStyle = '#f1a02c';
      g.beginPath(); g.ellipse(0, -0.38, 0.115, 0.120, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,220,130,.55)';
      g.beginPath(); g.ellipse(-0.035, -0.410, 0.040, 0.028, 0, 0, Math.PI * 2); g.fill();
      for (const [x, y] of [[-0.06, -0.34], [0.045, -0.34], [0.02, -0.40], [-0.02, -0.31]]) {
        chibiDecorSeed(g, x, y, 0.010, 0.008, 'rgba(210,125,30,.55)');
      }
      chibiLeaf(g, 0, -0.495, 0.10, '#6ba34f');
      chibiFace(g, { muzzle: 'rgba(255,241,214,.55)', muzzleY: 0.070, muzzleRX: 0.24, muzzleRY: 0.18,
        nose: '#6a4a33', noseRX: 0.028, noseRY: 0.023, mouth: 'w', mouthY: 0.060,
        eyeStyle: 'happy', blush: 'rgba(220,130,95,.40)', eyeRX: 0.052, eyeRY: 0.062 });
      g.fillStyle = '#fffdf5';
      g.fillRect(-0.019, 0.094, 0.016, 0.036);
      g.fillRect(0.003, 0.094, 0.016, 0.036);
    },
    displayScale: 0.95,
    shell: { rough: 0.48, coat: 0.18, coatRough: 0.42, sheen: 0.06,
      edge: [0.97, 0.86, 0.68], edgeAmt: 0.45, speck: 0.055, grain: 0.6 },
    core: '#fff1d4', coreSheen: '#fffaf0', coreSpeck: 0.04,
    chip: ['#dcab68', '#f5d59c'], crumb: ['#dcab68', '#fff1d4']
  });

  const daifuku = chibiBuildToy({
    name: '草莓大福', label: '草莓大福', background: '#F4E2E4',
    help: '草莓大福：糯米蜡壳裂开会露出草莓软芯，压扁后不会弹回来。',
    coreStyle: 'daifuku',
    bag: true, twistWrap: true,
    shape: makeChibiShape({
      sx: 1.0, sy: 0.98, sz: 0.84,
      bumps: [{ dir: [0, 0.72, 0.68], width: 0.26, amp: 0.06, stretch: 0.02 }]
    }),
    top: '#fff8f8', mid: '#f7e8e8', bottom: '#e6d0d1',
    front(g) {
      chibiStrawberry(g, 0, -0.34, 0.14);
      chibiFace(g, { nose: '#d98b91', noseRX: 0.020, noseRY: 0.016, mouth: 'w', mouthY: 0.060,
        blush: 'rgba(233,125,137,.55)' });
    },
    displayScale: 0.88,
    shell: { rough: 0.36, coat: 0.55, coatRough: 0.25, sheen: 0.12,
      edge: [0.97, 0.92, 0.93], edgeAmt: 0.5, speck: 0.03, grain: 0.15 },
    core: '#f5c5d0', coreSheen: '#fff4f6', coreSpeck: 0.04,
    chip: ['#f7e8e8', '#ffffff'], crumb: ['#f7e8e8', '#f4c2cc']
  });

  const peach = chibiBuildToy({
    name: '蜜桃果冻', label: '蜜桃果冻', background: '#FBE2D8',
    help: '蜜桃果冻：桃子蜡壳会碎成片，软芯留下永久凹痕，不是弹力球。',
    coreStyle: 'peach',
    bag: true, twistWrap: true,
    shape: makeChibiShape({
      sx: 1.0, sy: 0.97, sz: 0.84,
      bumps: [
        { dir: [0, 0.96, 0.10], width: 0.20, amp: -0.09, stretch: -0.10 },
        { dir: [-0.26, 0.88, 0.14], width: 0.23, amp: 0.07, stretch: 0.04 },
        { dir: [0.26, 0.88, 0.14], width: 0.23, amp: 0.07, stretch: 0.04 }
      ]
    }),
    top: '#ffe5d6', mid: '#ffb79e', bottom: '#ef8970',
    front(g) {
      chibiLeaf(g, 0, -0.38, 0.10, '#67a34e');
      g.strokeStyle = 'rgba(190,90,70,.25)';
      g.lineWidth = 0.018;
      g.beginPath(); g.moveTo(0, -0.52); g.quadraticCurveTo(0.03, -0.36, 0, -0.24); g.stroke();
      chibiFace(g, { mouth: 'smile', blush: 'rgba(240,130,110,.38)' });
    },
    displayScale: 0.82,
    shell: { rough: 0.28, coat: 0.7, coatRough: 0.16, sheen: 0.16,
      edge: [1.0, 0.9, 0.84], edgeAmt: 0.4, speck: 0.025, grain: 0.15 },
    core: '#ffe5d2', coreSheen: '#fff7ef', coreSpeck: 0.04,
    chip: ['#ffb79e', '#ffe5d6'], crumb: ['#ffb79e', '#ffe5d2']
  });

  const mango = chibiBuildToy({
    name: '芒果糯米饭', label: '芒果糯米饭团', background: '#F7E6C1',
    help: '芒果糯米饭团：蜡壳压裂后，软芯会被按出永久凹痕，不会回弹。',
    coreStyle: 'mango',
    bag: true, twistWrap: true,
    shape: makeChibiShape({ sx: 0.94, sy: 1.05, sz: 0.86, taper: 0.08 }),
    top: '#ffe68f', mid: '#f7b93e', bottom: '#dc901f',
    front(g) {
      chibiLeaf(g, 0, -0.37, 0.13, '#4f9446');
      g.strokeStyle = 'rgba(120,85,40,.55)'; g.lineWidth = 0.018; g.lineCap = 'round';
      g.beginPath(); g.moveTo(0, -0.46); g.lineTo(0, -0.33); g.stroke();
      chibiFace(g, { nose: '#7a5329', noseRX: 0.026, noseRY: 0.021, mouth: 'smile',
        blush: 'rgba(230,140,80,.42)' });
    },
    displayScale: 0.86,
    shell: { rough: 0.33, coat: 0.5, coatRough: 0.25, sheen: 0.12,
      edge: [1.0, 0.92, 0.7], edgeAmt: 0.45, speck: 0.035, grain: 0.2 },
    core: '#fffbf0', coreSheen: '#fffef8', coreSpeck: 0.04,
    chip: ['#f7b93e', '#fff3c9'], crumb: ['#f7b93e', '#fffbf0']
  });

  const avocado = chibiBuildToy({
    name: '牛油果', label: '牛油果', background: '#DCE8D2',
    help: '牛油果：外层绿蜡壳裂开，果肉软芯被按出永久凹痕，不会弹回来。',
    coreStyle: 'avocado',
    bag: true, twistWrap: true,
    shape: makeChibiShape({ sx: 0.94, sy: 1.06, sz: 0.84, taper: 0.20 }),
    top: '#9fce6f', mid: '#6f9f45', bottom: '#446d2c',
    front(g) {
      g.fillStyle = '#d7efb0';
      g.beginPath(); g.ellipse(0, 0.10, 0.46, 0.46, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#8a5627';
      g.beginPath(); g.ellipse(0, 0.24, 0.17, 0.18, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,225,160,.35)';
      g.beginPath(); g.ellipse(-0.04, 0.19, 0.06, 0.03, 0, 0, Math.PI * 2); g.fill();
      chibiLeaf(g, 0, -0.38, 0.10, '#629b4a');
      chibiFace(g, { eyeY: -0.12, mouthY: -0.02, mouth: 'smile', blush: 'rgba(230,140,110,.3)' });
    },
    displayScale: 0.8,
    shell: { rough: 0.36, coat: 0.4, coatRough: 0.3, sheen: 0.1,
      edge: [0.9, 0.96, 0.76], edgeAmt: 0.45, speck: 0.035, grain: 0.3 },
    core: '#fff5c8', coreSheen: '#fffbe8', coreSpeck: 0.04,
    chip: ['#6f9f45', '#d7efb0'], crumb: ['#6f9f45', '#d7efb0']
  });

  const pudding = chibiBuildToy({
    name: '焦糖布丁', label: '焦糖布丁', background: '#F3E5D1',
    help: '焦糖布丁：焦糖蜡壳会碎裂，布丁软芯会记住每个凹痕，不弹回。',
    coreStyle: 'caramelPudding',
    bag: true, twistWrap: true,
    shape: makeChibiShape({ sx: 0.98, sy: 0.96, sz: 0.80 }),
    top: '#ffe89a', mid: '#f0b54b', bottom: '#d0912c',
    front(g) {
      chibiCaramelCap(g);
      chibiCherry(g, 0, -0.525, 0.072);
      chibiFace(g, { nose: '#6a4429', noseRX: 0.025, noseRY: 0.020, mouth: 'smile',
        blush: 'rgba(226,130,70,.42)' });
    },
    displayScale: 0.86,
    shell: { rough: 0.33, coat: 0.5, coatRough: 0.25, sheen: 0.14,
      edge: [1.0, 0.9, 0.7], edgeAmt: 0.45, speck: 0.03, grain: 0.2 },
    core: '#fff6e2', coreSheen: '#fffdf5', coreSpeck: 0.04,
    chip: ['#f0b54b', '#ffe89a'], crumb: ['#f0b54b', '#fff6e2']
  });

  const macaron = chibiBuildToy({
    name: '马卡龙', label: '马卡龙', background: '#EEE2F0',
    help: '马卡龙：杏仁蜡壳裂成小片，软心按出永久凹痕，不是弹力球。',
    coreStyle: 'macaron',
    bag: true, twistWrap: true,
    shape: makeChibiShape({ sx: 1.04, sy: 1.02, sz: 0.80, flutes: 0.024, fluteCount: 16, pinch: 0.16, pinchWidth: 0.22 }),
    top: '#ffd2e0', mid: '#f29ab8', bottom: '#cf6a8a',
    fieldGradient(g, W, H) {
      const center = H * (0.605 + 0.19 / Math.PI), half = H * 0.10 / Math.PI;
      g.fillStyle = '#fff3de'; g.fillRect(0, center - half, W, half * 2);
      g.fillStyle = 'rgba(186,86,114,.24)';
      g.fillRect(0, center - half - H * 0.006, W, H * 0.006);
      g.fillRect(0, center + half, W, H * 0.006);
    },
    front(g) {
      chibiFace(g, { mouth: 'smile', blush: 'rgba(232,130,150,.4)' });
    },
    displayScale: 0.84,
    shell: { rough: 0.42, coat: 0.35, coatRough: 0.3, sheen: 0.12,
      edge: [1.0, 0.9, 0.94], edgeAmt: 0.5, speck: 0.02, grain: 0.15 },
    core: '#fff3de', coreSheen: '#fffdf7', coreSpeck: 0.04,
    chip: ['#f29ab8', '#ffd2e0'], crumb: ['#f29ab8', '#fff3de']
  });

  const croissant = chibiBuildToy({
    name: '可颂', label: '可颂', background: '#F2E5CE',
    help: '可颂：千层酥蜡壳会碎裂、掉渣，软芯会留下永久凹痕。',
    coreStyle: 'croissant',
    bag: true,
    shape: makeChibiShape({ sx: 1.12, sy: 0.75, sz: 0.70, bend: 0.34, flutes: 0.014, fluteCount: 11 }),
    top: '#f8d08a', mid: '#e0a24c', bottom: '#b9762a',
    front(g) {
      g.strokeStyle = 'rgba(120,70,22,.28)';
      g.lineWidth = 0.014;
      for (const [y, a] of [[-0.36, 0.14], [0.20, -0.12]]) {
        g.beginPath(); g.moveTo(-0.85, y + a); g.quadraticCurveTo(-0.40, y - 0.12, 0, y - 0.12);
        g.quadraticCurveTo(0.40, y - 0.12, 0.85, y + a); g.stroke();
      }
      chibiFace(g, { mouth: 'smile', blush: 'rgba(220,130,80,.35)' });
    },
    displayScale: 0.95,
    shell: { rough: 0.5, coat: 0.15, coatRough: 0.45, sheen: 0.06,
      edge: [0.98, 0.86, 0.64], edgeAmt: 0.45, speck: 0.045, grain: 0.55 },
    core: '#fff5dd', coreSheen: '#fffdf4', coreSpeck: 0.04,
    chip: ['#e0a24c', '#f8d08a'], crumb: ['#e0a24c', '#fff5dd']
  });

  const penguin = chibiBuildToy({
    name: '企鹅巧克力', label: '企鹅巧克力', background: '#E3E1EA',
    help: '企鹅巧克力：深色蜡壳裂开后是香草软芯，按下去会留下永久凹痕。',
    coreStyle: 'penguin',
    bag: true, twistWrap: true,
    shape: makeChibiShape({
      sx: 0.96, sy: 1.01, sz: 0.86, taper: 0.05,
      bumps: [
        { dir: [-0.92, -0.18, 0.18], width: 0.24, amp: 0.12 },
        { dir: [0.92, -0.18, 0.18], width: 0.24, amp: 0.12 }
      ]
    }),
    top: '#5d4a46', mid: '#3f3232', bottom: '#251d1d',
    front(g) {
      chibiSoftEllipse(g, 0, 0.12, 0.35, 0.39, 'rgba(255,243,224,.96)');
      chibiFace(g, { eyeX: 0.155, eyeY: -0.070, eyeRX: 0.048, eyeRY: 0.056,
        mouth: 'none', nose: null, blush: 'rgba(240,150,140,.42)' });
      chibiBeak(g, 0.005, 0.060, '#e88538');
      for (const side of [-1, 1]) {
        g.fillStyle = '#e88538';
        g.beginPath(); g.ellipse(side * 0.17, 0.39, 0.080, 0.040, side * -0.12, 0, Math.PI * 2); g.fill();
        g.fillStyle = 'rgba(255,206,120,.45)';
        g.beginPath(); g.ellipse(side * 0.17 - 0.015, 0.382, 0.025, 0.012, 0, 0, Math.PI * 2); g.fill();
      }
    },
    displayScale: 0.86,
    shell: { rough: 0.4, coat: 0.3, coatRough: 0.35, sheen: 0.12,
      edge: [0.95, 0.86, 0.76], edgeAmt: 0.5, speck: 0.02, grain: 0.3 },
    core: '#f7e2b8', coreSheen: '#fff7e6', coreSpeck: 0.04,
    chip: ['#4a3c3a', '#f0d7a7'], crumb: ['#4a3c3a', '#f7e2b8']
  });

  const catPudding = chibiBuildToy({
    name: '小猫布丁', label: '小猫焦糖布丁', background: '#F3E6D3',
    help: '小猫焦糖布丁：蜡壳碎裂、布丁软芯永久留痕；捏扁了不会弹回来。',
    coreStyle: 'catPudding',
    bag: true, twistWrap: true,
    shape: makeChibiShape({
      sx: 0.98, sy: 0.96, sz: 0.80,
      bumps: [
        { dir: [-0.36, 0.84, 0.08], width: 0.19, amp: 0.18, stretch: 0.12 },
        { dir: [0.36, 0.84, 0.08], width: 0.19, amp: 0.18, stretch: 0.12 },
        { dir: [0, 0.96, 0.10], width: 0.21, amp: -0.07, stretch: -0.10 }
      ]
    }),
    top: '#ffe89a', mid: '#efb44b', bottom: '#cf8e2b',
    fieldGradient(g, W, H) {
      chibiPaintDirection(g, W, H, [-0.34, 0.81, 0.22], 0.040, 0.050, 'rgba(245,175,170,.65)');
      chibiPaintDirection(g, W, H, [0.34, 0.81, 0.22], 0.040, 0.050, 'rgba(245,175,170,.65)');
    },
    front(g) {
      chibiCaramelCap(g);
      chibiCherry(g, 0, -0.525, 0.070);
      chibiFace(g, { muzzle: 'rgba(255,246,225,.62)', muzzleY: 0.075, muzzleRX: 0.21, muzzleRY: 0.16,
        nose: '#4a3328', noseRX: 0.026, noseRY: 0.021, mouth: 'w', mouthY: 0.06,
        whiskers: 'rgba(90,60,40,.42)', blush: 'rgba(230,140,90,.42)' });
    },
    displayScale: 0.86,
    shell: { rough: 0.33, coat: 0.5, coatRough: 0.25, sheen: 0.12,
      edge: [1.0, 0.9, 0.7], edgeAmt: 0.45, speck: 0.03, grain: 0.2 },
    core: '#fff6e2', coreSheen: '#fffdf5', coreSpeck: 0.04,
    chip: ['#efb44b', '#ffe89a'], crumb: ['#efb44b', '#fff6e2']
  });

  const hamster = chibiBuildToy({
    name: '仓鼠奶酪球', label: '仓鼠奶酪球', background: '#F6E7C5',
    help: '仓鼠奶酪球：奶酪蜡壳裂开，软芯按出永久凹痕，不像球一样弹。',
    coreStyle: 'hamster',
    bag: true, twistWrap: true,
    shape: makeChibiShape({
      sx: 1.0, sy: 0.96, sz: 0.82,
      bumps: [
        { dir: [-0.42, 0.83, 0.06], width: 0.18, amp: 0.16, stretch: 0.07 },
        { dir: [0.42, 0.83, 0.06], width: 0.18, amp: 0.16, stretch: 0.07 },
        { dir: [-0.80, -0.22, 0.30], width: 0.30, amp: 0.10 },
        { dir: [0.80, -0.22, 0.30], width: 0.30, amp: 0.10 }
      ]
    }),
    top: '#ffe39a', mid: '#f2b95f', bottom: '#cc8635',
    fieldGradient(g, W, H) {
      chibiPaintDirection(g, W, H, [-0.42, 0.83, 0.06], 0.036, 0.048, 'rgba(246,174,164,.62)');
      chibiPaintDirection(g, W, H, [0.42, 0.83, 0.06], 0.036, 0.048, 'rgba(246,174,164,.62)');
    },
    front(g) {
      chibiFace(g, { muzzle: 'rgba(255,244,217,.62)', muzzleY: 0.075, muzzleRX: 0.22, muzzleRY: 0.17,
        nose: '#d7908f', noseRX: 0.026, noseRY: 0.021, mouth: 'w', mouthY: 0.06,
        whiskers: 'rgba(90,60,40,.34)', blush: 'rgba(230,140,90,.45)' });
      g.fillStyle = '#fffdf4';
      g.strokeStyle = 'rgba(120,80,50,.25)'; g.lineWidth = 0.008;
      g.fillRect(-0.022, 0.095, 0.018, 0.042);
      g.fillRect(0.004, 0.095, 0.018, 0.042);
      g.strokeRect(-0.022, 0.095, 0.018, 0.042);
      g.strokeRect(0.004, 0.095, 0.018, 0.042);
      g.fillStyle = 'rgba(198,128,48,.35)';
      for (const [x, y, r] of [[-0.55, 0.15, 0.06], [0.55, -0.18, 0.045], [0.48, 0.24, 0.035]]) {
        g.beginPath(); g.ellipse(x, y, r, r * 0.9, 0, 0, Math.PI * 2); g.fill();
      }
    },
    displayScale: 0.88,
    shell: { rough: 0.44, coat: 0.25, coatRough: 0.35, sheen: 0.08,
      edge: [1.0, 0.9, 0.68], edgeAmt: 0.45, speck: 0.045, grain: 0.4 },
    core: '#fff2cf', coreSheen: '#fffdf4', coreSpeck: 0.04,
    chip: ['#f2b95f', '#ffe39a'], crumb: ['#f2b95f', '#fff2cf']
  });

  const duck = chibiBuildToy({
    name: '小鸭蛋黄酥', label: '小鸭蛋黄酥', background: '#F4E6CA',
    help: '小鸭蛋黄酥：千层酥蜡壳碎裂掉渣，软芯会留下来永久凹痕。',
    coreStyle: 'duck',
    bag: true, twistWrap: true,
    shape: makeChibiShape({
      sx: 0.98, sy: 0.95, sz: 0.80,
      bumps: [
        { dir: [-0.92, -0.20, 0.15], width: 0.28, amp: 0.12 },
        { dir: [0.92, -0.20, 0.15], width: 0.28, amp: 0.12 }
      ]
    }),
    top: '#ffdd8a', mid: '#efb24f', bottom: '#c8842f',
    front(g) {
      chibiFace(g, { eyeX: 0.18, eyeY: -0.06, eyeRX: 0.049, eyeRY: 0.057,
        mouth: 'none', nose: null, blush: 'rgba(230,140,80,.42)' });
      chibiDuckBill(g, 0, 0.030, 0.115, 0.041);
      for (const side of [-1, 1]) {
        g.fillStyle = '#e78227';
        g.beginPath(); g.ellipse(side * 0.17, 0.385, 0.085, 0.042, side * -0.12, 0, Math.PI * 2); g.fill();
        g.fillStyle = 'rgba(255,206,120,.45)';
        g.beginPath(); g.ellipse(side * 0.17 - 0.015, 0.377, 0.026, 0.012, 0, 0, Math.PI * 2); g.fill();
      }
      g.strokeStyle = 'rgba(255,242,196,.75)';
      g.lineWidth = 0.020; g.lineCap = 'round';
      g.beginPath(); g.moveTo(-0.045, -0.43); g.quadraticCurveTo(-0.015, -0.52, 0.015, -0.43); g.stroke();
      g.beginPath(); g.moveTo(0.010, -0.43); g.quadraticCurveTo(0.040, -0.51, 0.060, -0.42); g.stroke();
    },
    displayScale: 0.90,
    shell: { rough: 0.5, coat: 0.15, coatRough: 0.45, sheen: 0.06,
      edge: [0.98, 0.86, 0.64], edgeAmt: 0.45, speck: 0.04, grain: 0.55 },
    core: '#ffd27a', coreSheen: '#fff0c8', coreSpeck: 0.04,
    chip: ['#efb24f', '#ffdd8a'], crumb: ['#efb24f', '#ffd27a']
  });

  const fox = chibiBuildToy({
    name: '小狐狸曲奇', label: '小狐狸焦糖曲奇', background: '#FAE2D0',
    help: '小狐狸焦糖曲奇：焦糖蜡壳裂成小块，曲奇软芯永久留痕，不弹回。',
    coreStyle: 'fox',
    bag: true, twistWrap: true,
    shape: makeChibiShape({
      sx: 1.03, sy: 0.95, sz: 0.72,
      bumps: [
        { dir: [-0.36, 0.87, 0.08], width: 0.18, amp: 0.22, stretch: 0.20 },
        { dir: [0.36, 0.87, 0.08], width: 0.18, amp: 0.22, stretch: 0.20 },
        { dir: [0, 0.96, 0.10], width: 0.21, amp: -0.08, stretch: -0.10 }
      ]
    }),
    top: '#ffbd76', mid: '#eb8a40', bottom: '#c15a25',
    fieldGradient(g, W, H) {
      chibiPaintDirection(g, W, H, [-0.34, 0.84, 0.22], 0.045, 0.060, 'rgba(255,236,197,.75)');
      chibiPaintDirection(g, W, H, [0.34, 0.84, 0.22], 0.045, 0.060, 'rgba(255,236,197,.75)');
    },
    front(g) {
      chibiSoftEllipse(g, -0.34, 0.08, 0.13, 0.09, 'rgba(255,247,232,.65)');
      chibiSoftEllipse(g, 0.34, 0.08, 0.13, 0.09, 'rgba(255,247,232,.65)');
      chibiFace(g, { muzzle: 'rgba(255,247,232,.78)', muzzleY: 0.085, muzzleRX: 0.23, muzzleRY: 0.17,
        nose: '#3b2a23', noseRX: 0.027, noseRY: 0.022, mouth: 'w', mouthY: 0.065,
        blush: 'rgba(220,120,80,.40)', whiskers: 'rgba(90,55,35,.32)' });
    },
    displayScale: 0.88,
    shell: { rough: 0.48, coat: 0.18, coatRough: 0.42, sheen: 0.06,
      edge: [1.0, 0.86, 0.66], edgeAmt: 0.45, speck: 0.045, grain: 0.55 },
    core: '#fff7e8', coreSheen: '#fffdf7', coreSpeck: 0.04,
    chip: ['#eb8a40', '#ffbd76'], crumb: ['#eb8a40', '#fff7e8']
  });

  const frog = chibiBuildToy({
    name: '小青蛙麻薯', label: '小青蛙抹茶麻薯', background: '#E4EED8',
    help: '小青蛙抹茶麻薯：抹茶蜡壳碎裂，软芯按出永久凹痕，不是弹力球。',
    coreStyle: 'frog',
    bag: true, twistWrap: true,
    shape: makeChibiShape({
      sx: 0.95, sy: 0.93, sz: 0.84,
      bumps: [
        { dir: [-0.34, 0.76, 0.55], width: 0.22, amp: 0.29, stretch: 0.10 },
        { dir: [0.34, 0.76, 0.55], width: 0.22, amp: 0.29, stretch: 0.10 }
      ]
    }),
    top: '#c5e69a', mid: '#93c267', bottom: '#63913f',
    fieldGradient(g, W, H) {
      for (const side of [-1, 1]) {
        const dir = [side * 0.34, 0.76, 0.55];
        chibiPaintDirection(g, W, H, dir, 0.040, 0.052, '#fff8e8');
        chibiPaintDirection(g, W, H, dir, 0.020, 0.027, '#24331d');
        chibiPaintDirection(g, W, H, dir, 0.005, 0.007, '#fffdf4', -0.005 * W, -0.006 * H);
      }
    },
    front(g) {
      chibiFace(g, { eyeStyle: 'none', nose: null, mouth: 'wide', mouthY: 0.085,
        mouthWidth: 0.019, blush: 'rgba(220,140,100,.40)' });
      for (const side of [-1, 1]) {
        chibiDecorSeed(g, side * 0.040, 0.018, 0.012, 0.010, 'rgba(60,90,40,.55)');
      }
    },
    displayScale: 0.86,
    shell: { rough: 0.34, coat: 0.4, coatRough: 0.3, sheen: 0.1,
      edge: [0.9, 0.97, 0.78], edgeAmt: 0.45, speck: 0.035, grain: 0.25 },
    core: '#fffbe9', coreSheen: '#fffdf5', coreSpeck: 0.04,
    chip: ['#93c267', '#c5e69a'], crumb: ['#93c267', '#fffbe9']
  });

  const whale = chibiBuildToy({
    name: '小鲸鱼果冻', label: '小鲸鱼蓝莓果冻', background: '#E2ECF7',
    help: '小鲸鱼蓝莓果冻：蓝莓蜡壳碎裂后，软芯会记住每个凹痕，不会弹回来。',
    coreStyle: 'whale',
    bag: true, twistWrap: true,
    shape: makeChibiShape({
      sx: 1.1, sy: 0.84, sz: 0.82,
      bumps: [
        { dir: [-0.95, -0.05, 0.10], width: 0.3, amp: 0.20 },
        { dir: [0.95, -0.05, 0.10], width: 0.3, amp: 0.20 },
        { dir: [-0.55, -0.55, -0.35], width: 0.22, amp: 0.22 }
      ]
    }),
    top: '#c0e0f8', mid: '#7fb6e6', bottom: '#447dbd',
    front(g) {
      chibiSoftEllipse(g, 0, 0.16, 0.36, 0.24, 'rgba(255,244,230,.94)');
      chibiFace(g, { eyeX: 0.18, eyeY: -0.05, eyeRX: 0.050, eyeRY: 0.060,
        mouth: 'smile', mouthY: 0.035, blush: 'rgba(230,140,150,.42)' });
      g.lineCap = 'round';
      for (const [width, color] of [[0.060, 'rgba(41,87,159,.85)'], [0.034, 'rgba(245,253,255,.99)']]) {
        g.strokeStyle = color; g.lineWidth = width;
        for (const [x, y] of [[-0.075, -0.44], [0, -0.53], [0.075, -0.44]]) {
          g.beginPath(); g.moveTo(0, -0.38); g.quadraticCurveTo(x * 0.5, y + 0.05, x, y); g.stroke();
        }
        for (const [x, y, r] of [[-0.18, -0.30, 0.026], [0.20, -0.34, 0.020]]) {
          chibiDecorSeed(g, x, y, r * 1.4, r * 1.6, color);
        }
      }
    },
    displayScale: 0.86,
    shell: { rough: 0.25, coat: 0.7, coatRough: 0.15, sheen: 0.16,
      edge: [0.92, 0.97, 1.0], edgeAmt: 0.5, speck: 0.02, grain: 0.15 },
    core: '#e8f2ff', coreSheen: '#ffffff', coreSpeck: 0.04,
    chip: ['#7fb6e6', '#c0e0f8'], crumb: ['#7fb6e6', '#e8f2ff']
  });

  return {
    'capybara-cookie': capybara,
    'rabbit-mochi': rabbit,
    'shiba-dorayaki': shiba,
    'panda-sesame': panda,
    'strawberry-daifuku': daifuku,
    'penguin-choco': penguin,
    'peach-jelly': peach,
    'cat-pudding': catPudding,
    'mango-sticky': mango,
    'hamster-cheese': hamster,
    'avocado': avocado,
    'duck-yolk-pastry': duck,
    'caramel-pudding': pudding,
    'fox-cookie': fox,
    'macaron': macaron,
    'frog-mochi': frog,
    'croissant': croissant,
    'whale-jelly': whale
  };
}

const chibiCatalog = createChibiCatalog();
