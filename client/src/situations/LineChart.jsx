// Petit graphique en courbes, en SVG, sans dépendance.
// series : [{ label, tone, points: [[x, y], …] }] ; hlines : [{ y, label, tone }] ; marker : x de la ligne verticale.
const W = 640;
const H = 220;
const PAD = { left: 40, right: 12, top: 12, bottom: 28 };

export default function LineChart({ xMin, xMax, yMax, series, hlines = [], marker, xTicks = [], yTicks = [], label }) {
  const sx = (x) => PAD.left + ((x - xMin) / (xMax - xMin || 1)) * (W - PAD.left - PAD.right);
  const sy = (y) => H - PAD.bottom - (y / (yMax || 1)) * (H - PAD.top - PAD.bottom);
  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
        {yTicks.map((y) => (
          <g key={`y${y}`} className="chart-grid">
            <line x1={PAD.left} x2={W - PAD.right} y1={sy(y)} y2={sy(y)} />
            <text x={PAD.left - 6} y={sy(y) + 4} textAnchor="end">
              {y}
            </text>
          </g>
        ))}
        {xTicks.map((t) => (
          <text key={`x${t.x}`} className="chart-xtick" x={sx(t.x)} y={H - 8} textAnchor="middle">
            {t.label}
          </text>
        ))}
        {hlines.map((h) => (
          <g key={h.label} className={`chart-hline tone-${h.tone}`}>
            <line x1={PAD.left} x2={W - PAD.right} y1={sy(h.y)} y2={sy(h.y)} />
            <text x={W - PAD.right - 4} y={sy(h.y) - 5} textAnchor="end">
              {h.label}
            </text>
          </g>
        ))}
        {series.map((s) =>
          s.points.length ? (
            <polyline
              key={s.label}
              className={`chart-line tone-${s.tone}`}
              points={s.points.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(' ')}
            />
          ) : null
        )}
        {marker != null && <line className="chart-marker" x1={sx(marker)} x2={sx(marker)} y1={PAD.top} y2={H - PAD.bottom} />}
      </svg>
      <figcaption className="chart-legend">
        {series.map((s) => (
          <span key={s.label} className={`legend tone-${s.tone}`}>
            {s.label}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
