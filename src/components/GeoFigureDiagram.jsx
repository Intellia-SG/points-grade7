// src/components/GeoFigureDiagram.jsx
// Renders one of the four basic geometry figures — POINT, LINE, RAY, or
// LINE SEGMENT — as a labelled SVG. Uses orient="auto-start-reverse" on
// the arrow marker so lines cleanly extend in both directions without
// duplicate or stray rotated lines.

const STROKE = '#38bdf8';
const DOT_FILL = '#facc15';
const DOT_STROKE = '#f59e0b';

export default function GeoFigureDiagram({
  kind = 'segment', // 'point' | 'line' | 'ray' | 'segment'
  labelA = 'A',
  labelB = 'B',
}) {
  const y = 72;
  const x1 = 76;
  const x2 = 204;

  const endpointDot = (x, label) => (
    <g key={label}>
      <circle cx={x} cy={y} r="6.5" fill={DOT_FILL} stroke={DOT_STROKE} strokeWidth="2.5" />
      <text x={x} y={y - 16} textAnchor="middle" className="diagram-label">{label}</text>
    </g>
  );

  return (
    <svg
      viewBox="0 0 280 130"
      className="geo-figure-diagram"
      role="img"
      aria-label={
        kind === 'point' ? `Point ${labelA}` :
        kind === 'line' ? `Line through ${labelA} and ${labelB}, extending forever both ways` :
        kind === 'ray' ? `Ray starting at ${labelA} through ${labelB}, extending forever one way` :
        `Line segment from ${labelA} to ${labelB}`
      }
    >
      <defs>
        <marker
          id="geo-arrow"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="4"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L8,4 L0,8 Z" fill={STROKE} />
        </marker>
      </defs>

      {kind === 'point' && endpointDot(140, labelA)}

      {kind === 'line' && (
        <>
          <line
            x1={x1 - 42}
            y1={y}
            x2={x2 + 42}
            y2={y}
            stroke={STROKE}
            strokeWidth="4"
            strokeLinecap="round"
            markerStart="url(#geo-arrow)"
            markerEnd="url(#geo-arrow)"
          />
          {endpointDot(x1, labelA)}
          {endpointDot(x2, labelB)}
        </>
      )}

      {kind === 'ray' && (
        <>
          <line
            x1={x1}
            y1={y}
            x2={x2 + 44}
            y2={y}
            stroke={STROKE}
            strokeWidth="4"
            strokeLinecap="round"
            markerEnd="url(#geo-arrow)"
          />
          {endpointDot(x1, labelA)}
          {endpointDot(x2, labelB)}
        </>
      )}

      {kind === 'segment' && (
        <>
          <line x1={x1} y1={y} x2={x2} y2={y} stroke={STROKE} strokeWidth="4" strokeLinecap="round" />
          {endpointDot(x1, labelA)}
          {endpointDot(x2, labelB)}
        </>
      )}
    </svg>
  );
}
