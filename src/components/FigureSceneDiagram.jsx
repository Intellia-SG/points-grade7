// src/components/FigureSceneDiagram.jsx
// A small "hub and spokes" scene — one shared point with several segments
// or rays radiating from it, plus a few free-standing points — used for
// "how many ___ are in this figure?" counting questions. The theming
// (spoke count, spoke type, icon) is supplied by the question generator
// so each world's scene matches its own real-world object (kite frame,
// Ferris wheel, star burst, and so on).

export default function FigureSceneDiagram({
  spokeCount = 4,
  spokeType = 'segment', // 'segment' | 'ray'
  extraPoints = 1,
  hubLabel = 'O',
  icon = '⭐',
}) {
  const cx = 140, cy = 110, r = 78;
  const angles = Array.from({ length: spokeCount }, (_, i) => (360 / spokeCount) * i - 90);

  return (
    <svg viewBox="0 0 280 220" className="figure-scene-diagram" role="img"
      aria-label={`A hub figure with ${spokeCount} ${spokeType === 'ray' ? 'rays' : 'line segments'} and ${extraPoints} extra point${extraPoints === 1 ? '' : 's'}`}>
      <defs>
        <marker id="scene-arrow" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#4A90D9" />
        </marker>
      </defs>

      {angles.map((a, i) => {
        const rad = (a * Math.PI) / 180;
        const ex = cx + (spokeType === 'ray' ? r + 16 : r) * Math.cos(rad);
        const ey = cy + (spokeType === 'ray' ? r + 16 : r) * Math.sin(rad);
        return (
          <line key={i} x1={cx} y1={cy} x2={ex} y2={ey} stroke="#4A90D9" strokeWidth="3.5"
            markerEnd={spokeType === 'ray' ? 'url(#scene-arrow)' : undefined} />
        );
      })}

      <circle cx={cx} cy={cy} r="7" fill="#FFD54F" stroke="#FF8F00" strokeWidth="2.5" />
      <text x={cx} y={cy + 24} textAnchor="middle" className="diagram-label">{hubLabel}</text>
      <text x={cx} y={cy + 5} textAnchor="middle" style={{ fontSize: '1.1rem' }}>{icon}</text>

      {Array.from({ length: extraPoints }, (_, i) => {
        const ex = 30 + i * 34;
        const ey = 20;
        return (
          <g key={`extra-${i}`}>
            <circle cx={ex} cy={ey} r="5" fill="#9C7FD8" stroke="#6A4C93" strokeWidth="2" />
          </g>
        );
      })}
    </svg>
  );
}
