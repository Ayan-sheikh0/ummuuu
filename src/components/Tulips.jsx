// Delicate botanical tulip icon & swaying corner tulip garden in rose-champagne & sage tones.

export function TulipIcon({ className = 'w-5 h-5 inline-block', color = '#d94e78', accent = '#f7bac9' }) {
  return (
    <svg viewBox="0 0 32 40" className={className} aria-hidden="true">
      <path d="M16 19v19" stroke="#538d66" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M16 32c-5-1-8-5-9-9 4 0 7 3 9 7z" fill="#68a37b" opacity="0.88" />
      <path d="M16 34c5-1 8-4 9-8-4 0-7 2-9 6z" fill="#538d66" opacity="0.85" />
      <path d="M9 12c0 7 3 11 7 11s7-4 7-11c0-3-2-6-3.5-8-1.3 1.8-2.4 2.5-3.5 3.5-1.1-1-2.2-1.7-3.5-3.5C11 6 9 9 9 12z" fill={color} />
      <path d="M16 5c2.2 2.4 3.5 5 3.5 9.2 0 4.2-1.6 7.8-3.5 8.8-1.9-1-3.5-4.6-3.5-8.8C12.5 10 13.8 7.4 16 5z" fill={accent} opacity="0.72" />
    </svg>
  )
}

function TulipStem({ x, height, tilt = 0, petal = '#d94e78', inner = '#f7bac9', sway = '5s', delay = '0s', scale = 1, side }) {
  const topY = 160 - height
  return (
    <g
      className="tulip-sway"
      style={{ '--sway': sway, '--delay': delay, transformOrigin: `${x}px 160px` }}
    >
      <g transform={`translate(${x}, 160) rotate(${tilt}) scale(${scale}) translate(${-x}, -160)`}>
        <path
          d={`M${x} 162 Q${x + tilt * 0.6} ${(160 + topY) / 2} ${x} ${topY + 18}`}
          fill="none"
          stroke={`url(#stemGrad-${side})`}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d={`M${x} 156 Q${x - 24} 130 ${x - 18} 96 Q${x - 4} 122 ${x} 148Z`}
          fill={`url(#leafGrad-${side})`}
          opacity="0.88"
        />
        <path
          d={`M${x} 150 Q${x + 22} 126 ${x + 17} 98 Q${x + 5} 122 ${x} 144Z`}
          fill={`url(#leafGrad-${side})`}
          opacity="0.8"
        />
        <g transform={`translate(${x}, ${topY})`}>
          <path
            d="M-15 6 C-16 22 -8 29 0 29 C8 29 16 22 15 6 C15 -1 11 -7 8 -10 C5 -6 2 -3 0 -1 C-2 -3 -5 -6 -8 -10 C-11 -7 -15 -1 -15 6 Z"
            fill={petal}
          />
          <path
            d="M0 -13 C5 -7 9 0 9 11 C9 21 5 28 0 29 C-5 28 -9 21 -9 11 C-9 0 -5 -7 0 -13 Z"
            fill={inner}
            opacity="0.76"
          />
          <path
            d="M-5 -7 C-2 -2 0 4 0 14"
            stroke="#fff"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.42"
            fill="none"
          />
        </g>
      </g>
    </g>
  )
}

function TulipDefs({ side }) {
  return (
    <defs>
      <linearGradient id={`stemGrad-${side}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#74ad85" />
        <stop offset="100%" stopColor="#467a56" />
      </linearGradient>
      <linearGradient id={`leafGrad-${side}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#85be95" />
        <stop offset="100%" stopColor="#4d855e" />
      </linearGradient>
    </defs>
  )
}

export default function TulipGarden({ subtle = false }) {
  const op = subtle ? 'opacity-20' : 'opacity-65 sm:opacity-85'
  return (
    <div className={`fixed inset-x-0 bottom-0 pointer-events-none z-[2] flex justify-between items-end overflow-hidden transition-opacity duration-700 ${op}`} aria-hidden="true">
      <svg viewBox="0 0 180 165" className="w-[104px] sm:w-[185px] h-auto -ml-3 -mb-2">
        <TulipDefs side="l" />
        <TulipStem side="l" x={34} height={95} tilt={-8} petal="#d94e78" inner="#f8bfd0" sway="4.8s" delay="0.2s" scale={0.95} />
        <TulipStem side="l" x={74} height={118} tilt={4} petal="#e87a90" inner="#fde0e7" sway="5.6s" delay="0.8s" scale={1.05} />
        <TulipStem side="l" x={115} height={82} tilt={12} petal="#d49a7a" inner="#fae5d7" sway="4.3s" delay="1.4s" scale={0.85} />
      </svg>

      <svg viewBox="0 0 180 165" className="w-[104px] sm:w-[185px] h-auto -mr-3 -mb-2">
        <TulipDefs side="r" />
        <TulipStem side="r" x={66} height={84} tilt={-11} petal="#d49a7a" inner="#fae5d7" sway="4.6s" delay="0.6s" scale={0.86} />
        <TulipStem side="r" x={106} height={120} tilt={-3} petal="#d94e78" inner="#f8bfd0" sway="5.4s" delay="0.1s" scale={1.05} />
        <TulipStem side="r" x={146} height={94} tilt={9} petal="#e87a90" inner="#fde0e7" sway="4.9s" delay="1.1s" scale={0.94} />
      </svg>
    </div>
  )
}
