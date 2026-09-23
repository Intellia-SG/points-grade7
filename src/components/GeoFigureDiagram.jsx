// src/components/GeoFigureDiagram.jsx
// Renders one of the four basic geometry figures — POINT, LINE, RAY, or
// LINE SEGMENT — as a labelled SVG, reusing the same visual language
// (diagram-num / diagram-label classes) as the module's other diagrams.
// This is the primary visual aid for "identify the figure" and
// "name it correctly" practice questions.

const STROKE = '#4A90D9';
const DOT_FILL = '#FFD54F';
const DOT_STROKE = '#FF8F00';

export default function GeoFigureDiagram({
  kind = 'segment', // 'point' | 'line' | 'ray' | 'segment'
  labelA = 'A',
  labelB = 'B',
}) {
  const y = 70;
  const x1 = 60, x2 = 220;

  const endpointDot = (x, label) => (
    <g key={label}>
      <circle cx={x} cy={y} r="6" fill={DOT_FILL} stroke={DOT_STROKE} strokeWidth="2.5" />
      <text x={x} y={y - 16} textAnchor="middle" className="diagram-label">{label}</text>
    </g>
  );

  return (
    <svg
      viewBox="0 0 280 140"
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
        <marker id="geo-arrow" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto">
          <path d="M0,0 L9,4.5 L0,9 Z" fill={STROKE} />
        </marker>
      </defs>

      {kind === 'point' && endpointDot(140, labelA)}

      {kind === 'line' && (
        <>
          <line x1={x1 - 26} y1={y} x2={x2 + 26} y2={y} stroke={STROKE} strokeWidth="4"
            markerStart="url(#geo-arrow)" markerEnd="url(#geo-arrow)"
            transform={`rotate(180 ${x1 - 26} ${y})`} />
          <line x1={x1 - 26} y1={y} x2={x2 + 26} y2={y} stroke={STROKE} strokeWidth="4" markerEnd="url(#geo-arrow)" />
          {endpointDot(x1, labelA)}
          {endpointDot(x2, labelB)}
        </>
      )}

      {kind === 'ray' && (
        <>
          <line x1={x1} y1={y} x2={x2 + 30} y2={y} stroke={STROKE} strokeWidth="4" markerEnd="url(#geo-arrow)" />
          {endpointDot(x1, labelA)}
          {endpointDot(x2, labelB)}
        </>
      )}

      {kind === 'segment' && (
        <>
          <line x1={x1} y1={y} x2={x2} y2={y} stroke={STROKE} strokeWidth="4" />
          {endpointDot(x1, labelA)}
          {endpointDot(x2, labelB)}
        </>
      )}
    </svg>
  );
}
