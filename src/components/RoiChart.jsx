// Grafica ROI de Growth-Driven Design recreada en codigo (SVG), sin PNG.
// Misma info que la imagen original: escalera de mejoras continuas (GDD),
// curva "Marketing & Sales", pines "Site / Launch new site", "1.5 - 2 Years",
// "3 Month Redesign" y flechas de crecimiento. Paleta GCL (naranja/tinta/hueso).
// Se anima al hacer scroll (ver [data-ex-roi] en useSiteMotion): la geometria
// se "dibuja" con un barrido, los pines hacen pop y las etiquetas fade-in.

const ORANGE = '#f7931e'
const INK = '#16150f'
const HUESO = '#f4f2ea'
const DIM = '#8a887f'
const DEEP = '#b35c00'

// Escalera: sube a la derecha en pasos (cada peldano = un rediseno de 3 meses).
const STAIR = 'M70 400 H132 V360 H194 V320 H256 V280 H318 V240 H380 V200 H442 V160 H504 V120 H566 V80'
const STAIR_FILL = `${STAIR} L566 410 L70 410 Z`

// Pin "Site" (globo con punta hacia abajo, apuntando a un punto de la escalera).
function Pin({ x, y }) {
  return (
    <g className="roi-pin" transform={`translate(${x} ${y})`}>
      <path d="M0 0 L-9 -18 A22 22 0 1 1 9 -18 Z" fill={ORANGE} />
      <circle cx="0" cy="-30" r="21" fill={ORANGE} />
      <circle cx="0" cy="-30" r="15.5" fill="#fffdf7" />
      <text x="0" y="-26" textAnchor="middle" fontFamily="'Space Grotesk', sans-serif"
        fontSize="13" fontWeight="700" fill={INK}>Site</text>
    </g>
  )
}

// Barra "Launch new site".
function LaunchBar({ x, y }) {
  return (
    <g className="roi-bar" transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width="150" height="26" rx="4" fill={INK} />
      <text x="14" y="18" fontFamily="'Space Grotesk', sans-serif" fontSize="13"
        fontWeight="600" fill={HUESO}>Launch new site</text>
    </g>
  )
}

export default function RoiChart() {
  return (
    <svg viewBox="0 0 700 470" role="img" width="100%" height="auto" data-ex-roi
      aria-label="Growth-Driven Design ROI: continuous small redesigns outgrow occasional full relaunches">
      <defs>
        <pattern id="roiHatch" width="10" height="10" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="10" stroke={ORANGE} strokeWidth="2" opacity="0.35" />
        </pattern>
        <marker id="roiArrowGray" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto">
          <path d="M0 0 L8 5 L0 10 z" fill={DIM} />
        </marker>
        <clipPath id="roiWipe"><rect className="roi-wipe" x="0" y="0" width="700" height="470" /></clipPath>
      </defs>

      {/* Geometria que se "dibuja" con el barrido (izq -> der). */}
      <g clipPath="url(#roiWipe)">
        {/* eje base */}
        <line x1="55" y1="410" x2="650" y2="410" stroke={INK} strokeWidth="2.5" />
        {/* area rayada bajo la escalera */}
        <path d={STAIR_FILL} fill="url(#roiHatch)" />
        {/* curva ideal "Marketing & Sales" (punteada, con flecha) */}
        <path d="M58 404 C 170 388 250 250 470 108" fill="none" stroke={DIM}
          strokeWidth="2.5" strokeDasharray="7 7" strokeLinecap="round" markerEnd="url(#roiArrowGray)" />
        {/* escalera GDD (naranja) */}
        <path d={STAIR} fill="none" stroke={ORANGE} strokeWidth="4.5" strokeLinejoin="miter" />
        {/* flecha naranja al final de la escalera */}
        <path d="M566 84 V44" stroke={ORANGE} strokeWidth="4.5" />
        <path d="M556 52 L566 34 L576 52 Z" fill={ORANGE} />
        {/* marcas de "3 meses" (rediseños frecuentes) sobre un peldaño */}
        <g stroke={ORANGE} strokeWidth="3" strokeLinecap="round" opacity="0.9">
          <line x1="410" y1="192" x2="410" y2="176" />
          <line x1="420" y1="192" x2="420" y2="172" />
          <line x1="430" y1="192" x2="430" y2="176" />
        </g>
      </g>

      {/* Etiqueta curva */}
      <text className="roi-label" x="150" y="140" fontFamily="'Space Grotesk', sans-serif"
        fontSize="18" fontWeight="600" fill={DIM}>Marketing &amp; Sales</text>

      {/* pines de lanzamiento + barras */}
      <Pin x={140} y={360} />
      <LaunchBar x={165} y={318} />
      <Pin x={380} y={200} />
      <LaunchBar x={405} y={158} />

      {/* tramo "1.5 - 2 Years" entre lanzamientos */}
      <g className="roi-label">
        <g stroke={DIM} strokeWidth="1.6">
          <line x1="140" y1="412" x2="140" y2="426" />
          <line x1="380" y1="412" x2="380" y2="426" />
          <line x1="140" y1="426" x2="380" y2="426" />
        </g>
        <text x="260" y="446" textAnchor="middle" fontFamily="'Space Mono', monospace"
          fontSize="13" fill={DIM}>1.5 - 2 Years</text>
      </g>

      {/* "3 Month Redesign" (cadencia GDD) */}
      <g className="roi-label">
        <line x1="504" y1="410" x2="504" y2="426" stroke={DEEP} strokeWidth="1.8" />
        <text x="516" y="446" fontFamily="'Space Mono', monospace" fontSize="13"
          fontWeight="700" fill={DEEP}>3 Month Redesign</text>
      </g>
    </svg>
  )
}
