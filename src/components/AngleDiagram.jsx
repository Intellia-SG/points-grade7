// src/components/AngleDiagram.jsx
// Renders an angle (including acute, right, obtuse, straight, and reflex)
// or a pair of adjacent angles (complementary 90° or supplementary 180°)
// centered in a 320x200 viewBox so obtuse, straight, and reflex arms are
// never clipped off the left edge.

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function polarPoint(vertex, angleDeg, len) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: vertex.x + len * Math.cos(rad),
    y: vertex.y - len * Math.sin(rad),
  };
}

function arcPath(vertex, fromDeg, toDeg, r) {
  const p1 = polarPoint(vertex, fromDeg, r);
  const p2 = polarPoint(vertex, toDeg, r);
  const diff = ((toDeg - fromDeg) % 360 + 360) % 360;
  const large = diff > 180 ? 1 : 0;
  // sweep=0 draws counter-clockwise in SVG screen coordinates (increasing standard angle)
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${large} 0 ${p2.x} ${p2.y}`;
}

export default function AngleDiagram({
  mode = 'single',       // 'single' | 'pair'
  measure = 60,           // degrees for 'single' mode (supports 10–350)
  label = '60°',
  vertexLabel = 'V',
  arm1Label = null,
  arm2Label = null,
  firstVisual = 40,       // degrees for the first angle in 'pair' mode
  firstLabel = '40°',
  secondLabel = '?',
  totalVisual = 90,       // 90 (complementary) or 180 (supplementary)
}) {
  if (mode === 'pair') {
    const total = clamp(totalVisual, 90, 180);
    const first = clamp(firstVisual, 15, total - 15);
    const vertex = total === 180 ? { x: 160, y: 164 } : { x: 110, y: 168 };
    const armLen = total === 180 ? 115 : 128;

    const baseEnd = polarPoint(vertex, 0, armLen);
    const midEnd = polarPoint(vertex, first, armLen);
    const topEnd = polarPoint(vertex, total, armLen);

    const r1 = 44;
    const r2 = 66;
    const mid1Angle = first / 2;
    const mid2Angle = (first + total) / 2;
    const label1Pos = polarPoint(vertex, mid1Angle, first < 28 ? r1 + 26 : r1 + 20);
    const label2Pos = polarPoint(vertex, mid2Angle, (total - first) < 28 ? r2 + 26 : r2 + 22);

    return (
      <svg
        viewBox="0 0 320 200"
        className="angle-diagram"
        role="img"
        aria-label={`Two angles sharing vertex ${vertexLabel}: ${firstLabel} and ${secondLabel}, together forming ${total === 180 ? 'a straight angle' : 'a right angle'}`}
      >
        <path d={`M ${vertex.x} ${vertex.y} L ${baseEnd.x} ${baseEnd.y}`} stroke="#9B8AC4" strokeWidth="4" strokeLinecap="round" />
        <path d={`M ${vertex.x} ${vertex.y} L ${midEnd.x} ${midEnd.y}`} stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <path d={`M ${vertex.x} ${vertex.y} L ${topEnd.x} ${topEnd.y}`} stroke="#fb923c" strokeWidth="4" strokeLinecap="round" />
        {total === 90 && (
          <rect x={vertex.x} y={vertex.y - 16} width="16" height="16" fill="none" stroke="#9B8AC4" strokeWidth="2" />
        )}
        <path d={arcPath(vertex, 0, first, r1)} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
        <path d={arcPath(vertex, first, total, r2)} fill="none" stroke="#fb923c" strokeWidth="2.5" />
        <circle cx={vertex.x} cy={vertex.y} r="5.5" fill="#facc15" stroke="#f59e0b" strokeWidth="2" />
        <text x={vertex.x} y={vertex.y + 20} textAnchor="middle" className="diagram-label">{vertexLabel}</text>
        <text x={label1Pos.x} y={label1Pos.y + 4} textAnchor="middle" className="diagram-num">{firstLabel}</text>
        <text x={label2Pos.x} y={label2Pos.y + 4} textAnchor="middle" className="diagram-num">{secondLabel}</text>
      </svg>
    );
  }

  // Single angle mode (supports acute, right, obtuse, straight, and reflex)
  const deg = clamp(measure, 10, 350);
  const isReflex = deg > 180;
  const isWide = deg > 90;

  const vertex = isReflex
    ? { x: 160, y: 102 }
    : isWide
    ? { x: 160, y: 164 }
    : { x: 100, y: 166 };
  const armLen = isReflex ? 78 : isWide ? 115 : 132;

  const base = polarPoint(vertex, 0, armLen);
  const arm = polarPoint(vertex, deg, armLen);
  const arcRadius = isReflex ? 36 : 46;
  const labelDist = isReflex ? 56 : 74;
  const labelAngle = deg / 2;
  const labelPos = polarPoint(vertex, labelAngle, deg < 26 ? 90 : labelDist);

  return (
    <svg
      viewBox="0 0 320 200"
      className="angle-diagram"
      role="img"
      aria-label={`Angle ${vertexLabel} measuring ${label}`}
    >
      <path d={`M ${vertex.x} ${vertex.y} L ${base.x} ${base.y}`} stroke="#9B8AC4" strokeWidth="4" strokeLinecap="round" />
      <path d={`M ${vertex.x} ${vertex.y} L ${arm.x} ${arm.y}`} stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
      {Math.round(deg) === 90 && (
        <rect x={vertex.x} y={vertex.y - 16} width="16" height="16" fill="none" stroke="#38bdf8" strokeWidth="2" />
      )}
      <path d={arcPath(vertex, 0, deg, arcRadius)} fill="none" stroke="#facc15" strokeWidth="3" />
      <circle cx={vertex.x} cy={vertex.y} r="5.5" fill="#facc15" stroke="#f59e0b" strokeWidth="2" />
      <text
        x={isReflex ? vertex.x - 16 : vertex.x}
        y={isReflex ? vertex.y + 4 : vertex.y + 20}
        textAnchor="middle"
        className="diagram-label"
      >
        {vertexLabel}
      </text>
      <text x={labelPos.x} y={labelPos.y + 5} textAnchor="middle" className="diagram-num">{label}</text>
      {arm1Label && (
        <text x={base.x + 12} y={base.y + 4} textAnchor="start" className="diagram-label">{arm1Label}</text>
      )}
      {arm2Label && (
        <text x={arm.x} y={deg > 180 ? arm.y + 18 : arm.y - 10} textAnchor="middle" className="diagram-label">{arm2Label}</text>
      )}
    </svg>
  );
}
