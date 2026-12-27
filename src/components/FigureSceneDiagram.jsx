// src/components/FigureSceneDiagram.jsx
// A hub-and-spokes diagram — one shared point O with segments or rays
// radiating from it, plus separate scattered points in the corner.
// Places the world icon cleanly in a corner badge so it never overlaps point O.

export default function FigureSceneDiagram({
  spokeCount = 4,
  spokeType = 'segment', // 'segment' | 'ray'
  extraPoints = 1,
  hubLabel = 'O',
  icon = '⭐',
}) {
  const cx = 148;
  const cy = 112;
  const r = 74;
  const angles = Array.from({ length: spokeCount }, (_, i) => (360 / spokeCount) * i - 90);

  return (
    <svg
      viewBox="0 0 280 215"
      className="figure-scene-diagram"
      role="img"
      aria-label={`A hub figure with ${spokeCount} ${spokeType === 'ray' ? 'rays' : 'line segments'} and ${extraPoints} extra point${extraPoints === 1 ? '' : 's'}`}
    >
      <defs>
        <marker id="scene-arrow" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#38bdf8" />
        </marker>
      </defs>

      {/* Theme badge in top-right corner */}
      <g>
        <rect x="234" y="8" width="36" height="30" rx="10" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
        <text x="252" y="29" textAnchor="middle" style={{ fontSize: '1.05rem' }}>{icon}</text>
      </g>

      {angles.map((a, i) => {
        const rad = (a * Math.PI) / 180;
        const ex = cx + (spokeType === 'ray' ? r + 16 : r) * Math.cos(rad);
        const ey = cy + (spokeType === 'ray' ? r + 16 : r) * Math.sin(rad);
        return (
          <g key={i}>
            <line
              x1={cx}
              y1={cy}
              x2={ex}
              y2={ey}
              stroke="#38bdf8"
              strokeWidth="3.5"
              strokeLinecap="round"
              markerEnd={spokeType === 'ray' ? 'url(#scene-arrow)' : undefined}
            />
            {spokeType === 'segment' && (
              <circle cx={ex} cy={ey} r="4" fill="#93c5fd" stroke="#1e40af" strokeWidth="1.5" />
            )}
          </g>
        );
      })}

      {/* Center hub point O */}
      <circle cx={cx} cy={cy} r="7" fill="#facc15" stroke="#f59e0b" strokeWidth="2.5" />
      <text x={cx + 15} y={cy + 18} textAnchor="middle" className="diagram-label">{hubLabel}</text>

      {/* Separate scattered points in top-left corner */}
      {Array.from({ length: extraPoints }, (_, i) => {
        const ex = 24 + i * 26;
        const ey = 22;
        return (
          <circle key={`extra-${i}`} cx={ex} cy={ey} r="5" fill="#c084fc" stroke="#7e22ce" strokeWidth="2" />
        );
      })}
    </svg>
  );
}
