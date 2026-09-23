// src/components/AngleDiagram.jsx
// Renders an angle (or a pair of adjacent angles sharing a vertex and a
// base ray) as a labelled SVG protractor-style diagram. The rendered arm
// separation is clamped to a legible visual range — the diagram teaches
// the SHAPE of the angle and where the missing piece sits, while the
// actual degree value used for the question logic lives in the label
// text and answer options, exactly like the reference module's other
// "preview the shape, not a scaled ruler" diagrams.

const VERTEX = { x: 60, y: 170 };
const ARM_LEN = 150;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function armPoint(angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: VERTEX.x + ARM_LEN * Math.cos(rad),
    y: VERTEX.y - ARM_LEN * Math.sin(rad),
  };
}

function arcPath(fromDeg, toDeg, r) {
  const p1 = { x: VERTEX.x + r * Math.cos((fromDeg * Math.PI) / 180), y: VERTEX.y - r * Math.sin((fromDeg * Math.PI) / 180) };
  const p2 = { x: VERTEX.x + r * Math.cos((toDeg * Math.PI) / 180), y: VERTEX.y - r * Math.sin((toDeg * Math.PI) / 180) };
  const large = Math.abs(toDeg - fromDeg) > 180 ? 1 : 0;
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${large} 0 ${p2.x} ${p2.y}`;
}

export default function AngleDiagram({
  mode = 'single',       // 'single' | 'pair'
  measure = 60,           // visual degrees for 'single' mode (clamped 12–168)
  label = '60°',
  vertexLabel = 'V',
  arm1Label = null,       // optional label at the base-arm endpoint ('single' mode)
  arm2Label = null,       // optional label at the angled-arm endpoint ('single' mode)
  firstVisual = 40,       // visual degrees for the FIRST (known) angle in 'pair' mode
  firstLabel = '40°',
  secondLabel = '?',
  totalVisual = 90,       // 90 (complementary-style) or 180 (supplementary-style), visual only
}) {
  if (mode === 'pair') {
    const total = clamp(totalVisual, 90, 180);
    const first = clamp(firstVisual, 10, total - 10);
    const baseEnd = armPoint(0);
    const midEnd = armPoint(first);
    const topEnd = armPoint(total);

    return (
      <svg viewBox="0 0 320 200" className="angle-diagram" role="img"
        aria-label={`Two angles sharing vertex ${vertexLabel}: ${firstLabel} and ${secondLabel}, together forming ${total === 180 ? 'a straight angle' : 'a right angle'}`}>
        <path d={`M ${VERTEX.x} ${VERTEX.y} L ${baseEnd.x} ${baseEnd.y}`} stroke="#9B8AC4" strokeWidth="4" />
        <path d={`M ${VERTEX.x} ${VERTEX.y} L ${midEnd.x} ${midEnd.y}`} stroke="#4A90D9" strokeWidth="4" />
        <path d={`M ${VERTEX.x} ${VERTEX.y} L ${topEnd.x} ${topEnd.y}`} stroke="#FF8A50" strokeWidth="4" />
        {total === 90 && (
          <rect x={VERTEX.x} y={VERTEX.y - 16} width="16" height="16" fill="none" stroke="#9B8AC4" strokeWidth="2" />
        )}
        <path d={arcPath(0, first, 46)} fill="none" stroke="#4A90D9" strokeWidth="2.5" />
        <path d={arcPath(first, total, 66)} fill="none" stroke="#FF8A50" strokeWidth="2.5" />
        <circle cx={VERTEX.x} cy={VERTEX.y} r="5" fill="#FFD54F" stroke="#FF8F00" strokeWidth="2" />
        <text x={VERTEX.x - 14} y={VERTEX.y + 16} textAnchor="middle" className="diagram-label">{vertexLabel}</text>
        <text
          x={VERTEX.x + 46 * Math.cos((first / 2) * Math.PI / 180)}
          y={VERTEX.y - 46 * Math.sin((first / 2) * Math.PI / 180) - 6}
          textAnchor="middle" className="diagram-num">{firstLabel}</text>
        <text
          x={VERTEX.x + 82 * Math.cos(((first + total) / 2) * Math.PI / 180)}
          y={VERTEX.y - 82 * Math.sin(((first + total) / 2) * Math.PI / 180)}
          textAnchor="middle" className="diagram-num">{secondLabel}</text>
      </svg>
    );
  }

  const deg = clamp(measure, 12, 168);
  const arm = armPoint(deg);
  const base = armPoint(0);

  return (
    <svg viewBox="0 0 320 200" className="angle-diagram" role="img"
      aria-label={`Angle ${vertexLabel} measuring ${label}`}>
      <path d={`M ${VERTEX.x} ${VERTEX.y} L ${base.x} ${base.y}`} stroke="#9B8AC4" strokeWidth="4" />
      <path d={`M ${VERTEX.x} ${VERTEX.y} L ${arm.x} ${arm.y}`} stroke="#4A90D9" strokeWidth="4" />
      {Math.round(deg) === 90 && (
        <rect x={VERTEX.x} y={VERTEX.y - 16} width="16" height="16" fill="none" stroke="#4A90D9" strokeWidth="2" />
      )}
      <path d={arcPath(0, deg, 50)} fill="none" stroke="#FFD54F" strokeWidth="3" />
      <circle cx={VERTEX.x} cy={VERTEX.y} r="5" fill="#FFD54F" stroke="#FF8F00" strokeWidth="2" />
      <text x={VERTEX.x - 14} y={VERTEX.y + 16} textAnchor="middle" className="diagram-label">{vertexLabel}</text>
      <text
        x={VERTEX.x + 76 * Math.cos((deg / 2) * Math.PI / 180)}
        y={VERTEX.y - 76 * Math.sin((deg / 2) * Math.PI / 180)}
        textAnchor="middle" className="diagram-num">{label}</text>
      {arm1Label && (
        <text x={base.x} y={base.y + 18} textAnchor="middle" className="diagram-label">{arm1Label}</text>
      )}
      {arm2Label && (
        <text x={arm.x} y={arm.y - 8} textAnchor="middle" className="diagram-label">{arm2Label}</text>
      )}
    </svg>
  );
}
