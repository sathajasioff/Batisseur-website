// Line drawing of a Montréal-style triplex, drawn like a blueprint.
export default function BlueprintArt() {
  const win = (x, y) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="34" height="44" rx="2" />
      <line x1={x + 17} y1={y} x2={x + 17} y2={y + 44} />
    </g>
  )
  const floors = [70, 170, 270]
  return (
    <svg className="bp-art" viewBox="0 0 420 460" role="img" aria-label="Triplex">
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(1,110,1,.07)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="420" height="460" fill="url(#grid)" />
      <g className="bp-lines" fill="none" stroke="#0B8F06" strokeWidth="2" strokeLinejoin="round">
        {/* building */}
        <rect x="70" y="40" width="280" height="340" />
        <line x1="60" y1="40" x2="360" y2="40" strokeWidth="3" />
        <line x1="60" y1="32" x2="360" y2="32" />
        {/* floor lines */}
        <line x1="70" y1="150" x2="350" y2="150" strokeDasharray="4 6" opacity=".5" />
        <line x1="70" y1="250" x2="350" y2="250" strokeDasharray="4 6" opacity=".5" />
        {floors.map((y) => [win(100, y), win(193, y)])}
        {/* balconies */}
        {[140, 240].map((y) => (
          <g key={y}>
            <rect x="240" y={y - 6} width="96" height="10" />
            {[248, 264, 280, 296, 312, 328].map((x) => <line key={x} x1={x} y1={y - 22} x2={x} y2={y - 6} />)}
            <line x1="240" y1={y - 22} x2="336" y2={y - 22} />
          </g>
        ))}
        {/* doors */}
        <rect x="256" y="300" width="28" height="80" />
        <rect x="298" y="300" width="28" height="80" />
        {/* outdoor stairs */}
        <path d="M284 140 L 230 250" />
        <path d="M296 140 L 242 250" />
        <path d="M284 240 L 300 300" opacity=".7" />
        {/* ground */}
        <line x1="20" y1="380" x2="400" y2="380" strokeWidth="3" />
      </g>
      {/* dimension lines */}
      <g stroke="rgba(13,26,15,.4)" strokeWidth="1" fill="rgba(13,26,15,.6)" fontFamily="Inter, sans-serif" fontSize="11">
        <line x1="70" y1="412" x2="350" y2="412" />
        <line x1="70" y1="404" x2="70" y2="420" />
        <line x1="350" y1="404" x2="350" y2="420" />
        <text x="210" y="434" textAnchor="middle" stroke="none" letterSpacing="2">TRIPLEX</text>
        <line x1="384" y1="40" x2="384" y2="380" />
        <line x1="376" y1="40" x2="392" y2="40" />
        <line x1="376" y1="380" x2="392" y2="380" />
      </g>
      <g fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="13" fill="#fff">
        {[['1', 110], ['2', 210], ['3', 310]].map(([n, y]) => (
          <g key={n}>
            <circle cx="40" cy={y} r="13" fill="#0B8F06" />
            <text x="40" y={y + 4.5} textAnchor="middle">{n}</text>
          </g>
        ))}
      </g>
    </svg>
  )
}
