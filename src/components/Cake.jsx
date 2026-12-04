export const CANDLE_XS = [142, 161, 180, 199, 218]
const COLORS = ['#fce4ec', '#f9eadf', '#fff6f0', '#fce4ec', '#f9eadf']

export default function Cake({ smoke }) {
  return (
    <svg
      viewBox="0 0 360 350"
      role="img"
      aria-label="Birthday cake with five candles"
      className="w-full h-full max-h-[62dvh] block overflow-visible sm:drop-shadow-[0_24px_55px_rgba(0,0,0,0.55)]"
    >
      <defs>
        <linearGradient id="standGrad" x1="0" x2="1">
          <stop offset="0" stopColor="#b88469" />
          <stop offset=".5" stopColor="#f4c694" />
          <stop offset="1" stopColor="#9e6d54" />
        </linearGradient>
        <linearGradient id="g1" x1="0" x2="1">
          <stop offset="0" stopColor="#9d2f54" />
          <stop offset=".45" stopColor="#df6287" />
          <stop offset="1" stopColor="#812040" />
        </linearGradient>
        <linearGradient id="g2" x1="0" x2="1">
          <stop offset="0" stopColor="#dfc0b6" />
          <stop offset=".48" stopColor="#fff3ec" />
          <stop offset="1" stopColor="#c9a295" />
        </linearGradient>
        <linearGradient id="g3" x1="0" x2="1">
          <stop offset="0" stopColor="#e8c3b0" />
          <stop offset=".5" stopColor="#fff9f4" />
          <stop offset="1" stopColor="#cfa08b" />
        </linearGradient>
        <radialGradient id="gf" cx=".5" cy=".7">
          <stop offset="0" stopColor="#fffef0" />
          <stop offset=".45" stopColor="#ffd27d" />
          <stop offset="1" stopColor="#ff7448" />
        </radialGradient>
        <filter id="smokeBlur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>

      {/* Champagne-gold pedestal cake stand */}
      <ellipse cx="180" cy="332" rx="68" ry="11" fill="url(#standGrad)" opacity="0.92" />
      <path d="M164 298 L155 330 Q180 336 205 330 L196 298 Z" fill="url(#standGrad)" />
      <ellipse cx="180" cy="296" rx="156" ry="24" fill="#d9a58b" opacity="0.88" />
      <ellipse cx="180" cy="291" rx="152" ry="22" fill="#fff8f4" />
      <ellipse cx="180" cy="291" rx="142" ry="18" fill="#f7e3e6" opacity="0.55" />

      {/* Bottom velvet tier */}
      <path d="M62 214v71a118 24 0 0 0 236 0v-71z" fill="url(#g1)" />
      <ellipse cx="180" cy="214" rx="118" ry="24" fill="#f4b3c6" />
      {/* Frosting scallops on bottom tier */}
      <path
        d="M64 218 Q79 235 94 221 Q109 238 124 224 Q139 240 154 226 Q169 241 180 227 Q191 241 206 226 Q221 240 236 224 Q251 238 266 221 Q281 235 296 218"
        fill="none"
        stroke="#fff6f2"
        strokeWidth="5.5"
        strokeLinecap="round"
        opacity="0.92"
      />
      {/* Bottom tier pearls */}
      {[74, 100, 126, 153, 180, 207, 234, 260, 286].map((x) => (
        <circle key={x} cx={x} cy={281 + (1 - Math.abs(x - 180) / 130) * 14} r="4.2" fill="#f4c694" opacity="0.92" />
      ))}

      {/* Middle champagne tier */}
      <path d="M98 153v63a82 17 0 0 0 164 0v-63z" fill="url(#g2)" />
      <ellipse cx="180" cy="153" rx="82" ry="17" fill="#fff9f6" />
      <path
        d="M100 157 Q114 171 128 159 Q142 173 156 161 Q168 174 180 162 Q192 174 204 161 Q218 173 232 159 Q246 171 260 157"
        fill="none"
        stroke="#f0769b"
        strokeWidth="4.2"
        strokeLinecap="round"
        opacity="0.82"
      />
      {[114, 136, 158, 180, 202, 224, 246].map((x) => (
        <circle key={x} cx={x} cy={186 + (1 - Math.abs(x - 180) / 85) * 8} r="3.4" fill="#d94e78" opacity="0.88" />
      ))}

      {/* Top ivory tier */}
      <path d="M130 107v48a50 11 0 0 0 100 0v-48z" fill="url(#g3)" />
      <ellipse cx="180" cy="107" rx="50" ry="11" fill="#fffdf9" />
      {[140, 160, 180, 200, 220].map((x) => (
        <circle key={x} cx={x} cy={149 + (1 - Math.abs(x - 180) / 55) * 5} r="2.8" fill="#f4c694" />
      ))}

      {/* Five candles + layered flames */}
      {CANDLE_XS.map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy="107" rx="5" ry="1.8" fill="#f4c694" opacity="0.85" />
          <rect x={x - 3.6} y="68" width="7.2" height="39" rx="2.5" fill={COLORS[i]} />
          <path d={`M${x - 3.6} 76l7.2 5M${x - 3.6} 88l7.2 5M${x - 3.6} 99l7.2 4`} stroke="#e06384" strokeWidth="1.6" />
          <rect x={x - 0.7} y="61" width="1.4" height="7" rx="0.7" fill="#4f3128" />
          <g className="flame" style={{ animationDelay: `${i * 0.08}s` }}>
            <ellipse cx={x} cy="49" rx="12" ry="18" fill="#ffbe6b" opacity="0.28" />
            <path d={`M${x} 33c7.5 9 6.5 17 4.2 22.5a5 5 0 0 1-8.4 0c-2.3-5.5-3.3-13.5 4.2-22.5z`} fill="url(#gf)" />
            <ellipse cx={x} cy="51" rx="2.2" ry="4.5" fill="#fffef5" opacity="0.95" />
          </g>
        </g>
      ))}

      {/* Wispy translucent smoke curls when candles blow out */}
      {smoke.map((s) => (
        <path
          key={s.id}
          className="smoke"
          filter="url(#smokeBlur)"
          d={`M${s.x} 54 Q${s.x - 5} 40 ${s.x + 4} 28 T${s.x} 8`}
          fill="none"
          stroke="#f4e7ec"
          strokeWidth="3.5"
          strokeLinecap="round"
          style={{ '--dx': `${s.dx}px`, animationDelay: `${s.delay}s` }}
        />
      ))}
    </svg>
  )
}
