// China in Figures — small canvas chart helpers (line, columns, donut).
// Drawn at device pixel ratio so lines stay crisp in screenshots.

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

const INK = '#1d2733';
const FAINT = '#7a8794';
const GRID = '#e3e8ee';
const ACCENT = '#b3392e';
const ACCENT2 = '#1f6f8b';
const ACCENT3 = '#c98a1b';

function drawAxes(ctx, w, h, pad, ymin, ymax, yfmt) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = FAINT;
  ctx.font = '11px system-ui, sans-serif';
  ctx.lineWidth = 1;
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const v = ymin + ((ymax - ymin) * i) / steps;
    const y = pad.t + (h - pad.t - pad.b) * (1 - i / steps);
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillText(yfmt(v), 4, y + 3);
  }
}

// points: [[x, y], ...]; draws a smooth-ish polyline with end labels.
function lineChart(canvas, points, opts = {}) {
  const { ctx, w, h } = setupCanvas(canvas);
  const pad = { l: 52, r: 14, t: 12, b: 24 };
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const xmin = Math.min(...xs);
  const xmax = Math.max(...xs);
  let ymin = Math.min(...ys);
  let ymax = Math.max(...ys);
  if (opts.ymin !== undefined) ymin = opts.ymin;
  const span = ymax - ymin || 1;
  ymax += span * 0.08;
  ymin -= span * 0.04;
  drawAxes(ctx, w, h, pad, ymin, ymax, opts.yfmt || ((v) => v.toFixed(0)));
  const X = (x) => pad.l + ((x - xmin) / (xmax - xmin)) * (w - pad.l - pad.r);
  const Y = (y) => pad.t + (1 - (y - ymin) / (ymax - ymin)) * (h - pad.t - pad.b);
  ctx.fillStyle = FAINT;
  ctx.font = '11px system-ui, sans-serif';
  for (const x of [xmin, Math.round((xmin + xmax) / 2), xmax]) {
    ctx.fillText(String(x), X(x) - 12, h - 6);
  }
  ctx.strokeStyle = opts.color || ACCENT;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(X(p[0]), Y(p[1])) : ctx.lineTo(X(p[0]), Y(p[1]))));
  ctx.stroke();
  // Fill under the line.
  ctx.lineTo(X(xmax), Y(ymin));
  ctx.lineTo(X(xmin), Y(ymin));
  ctx.closePath();
  ctx.fillStyle = (opts.color || ACCENT) + '22';
  ctx.fill();
  const last = points[points.length - 1];
  ctx.fillStyle = opts.color || ACCENT;
  ctx.beginPath();
  ctx.arc(X(last[0]), Y(last[1]), 3.5, 0, Math.PI * 2);
  ctx.fill();
  return { X, Y };
}

// rows: [[label, value], ...] horizontal bars.
function barChart(canvas, rows, opts = {}) {
  const { ctx, w, h } = setupCanvas(canvas);
  const labelW = opts.labelW || 92;
  const vmax = Math.max(...rows.map((r) => r[1])) * 1.12;
  const rowH = h / rows.length;
  const barH = Math.min(20, rowH * 0.58);
  ctx.font = '12px system-ui, sans-serif';
  rows.forEach((r, i) => {
    const y = i * rowH + (rowH - barH) / 2;
    ctx.fillStyle = INK;
    ctx.fillText(r[0], 2, y + barH / 2 + 4);
    const bw = ((w - labelW - 56) * r[1]) / vmax;
    ctx.fillStyle = opts.color || ACCENT2;
    ctx.fillRect(labelW, y, bw, barH);
    ctx.fillStyle = FAINT;
    ctx.fillText((opts.fmt || ((v) => v.toFixed(2)))(r[1]), labelW + bw + 6, y + barH / 2 + 4);
  });
}

// parts: [[label, value, color], ...] donut with a legend at the right.
function donut(canvas, parts) {
  const { ctx, w, h } = setupCanvas(canvas);
  const total = parts.reduce((s, p) => s + p[1], 0);
  const cx = h / 2 + 6;
  const cy = h / 2;
  const r = Math.min(h / 2 - 10, 110);
  let a = -Math.PI / 2;
  for (const p of parts) {
    const sweep = (p[1] / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a, a + sweep);
    ctx.closePath();
    ctx.fillStyle = p[2];
    ctx.fill();
    a += sweep;
  }
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = '600 13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GDP 2024', cx, cy + 4);
  ctx.textAlign = 'left';
  let ly = cy - (parts.length - 1) * 13;
  ctx.font = '12px system-ui, sans-serif';
  for (const p of parts) {
    ctx.fillStyle = p[2];
    ctx.fillRect(cx + r + 18, ly - 9, 10, 10);
    ctx.fillStyle = INK;
    ctx.fillText(`${p[0]} — ${p[1].toFixed(1)}%`, cx + r + 34, ly);
    ly += 26;
  }
}
