// Graceful animated SVG butterflies in warm champagne, rose-gold, and dusty blush tones.

const BUTTERFLIES = [
  {
    id: 1,
    color1: '#e06384',
    color2: '#fbd5df',
    x0: '-8vw', y0: '78vh', r0: '18deg',
    x1: '28vw', y1: '52vh', r1: '-10deg',
    x2: '68vw', y2: '28vh', r2: '14deg',
    x3: '108vw', y3: '12vh', r3: '-8deg',
    dur: '22s', delay: '0s', flap: '0.38s', sc: '0.78', op: '0.68',
  },
  {
    id: 2,
    color1: '#d49a7a',
    color2: '#f9e3d4',
    x0: '106vw', y0: '70vh', r0: '-22deg',
    x1: '72vw', y1: '46vh', r1: '12deg',
    x2: '34vw', y2: '60vh', r2: '-16deg',
    x3: '-10vw', y3: '22vh', r3: '10deg',
    dur: '26s', delay: '-6s', flap: '0.42s', sc: '0.7', op: '0.64',
  },
  {
    id: 3,
    color1: '#e87a90',
    color2: '#fff0f3',
    x0: '12vw', y0: '105vh', r0: '8deg',
    x1: '36vw', y1: '66vh', r1: '-14deg',
    x2: '52vw', y2: '30vh', r2: '18deg',
    x3: '82vw', y3: '-10vh', r3: '-10deg',
    dur: '24s', delay: '-12s', flap: '0.38s', sc: '0.66', op: '0.6',
  },
  {
    id: 4,
    color1: '#c87d98',
    color2: '#f6dfe7',
    x0: '88vw', y0: '104vh', r0: '-16deg',
    x1: '64vw', y1: '68vh', r1: '12deg',
    x2: '26vw', y2: '42vh', r2: '-12deg',
    x3: '6vw', y3: '-12vh', r3: '14deg',
    dur: '28s', delay: '-18s', flap: '0.45s', sc: '0.64', op: '0.58',
  },
  {
    id: 5,
    color1: '#e4a988',
    color2: '#fdf2ea',
    x0: '-10vw', y0: '32vh', r0: '14deg',
    x1: '30vw', y1: '18vh', r1: '20deg',
    x2: '72vw', y2: '40vh', r2: '-8deg',
    x3: '108vw', y3: '24vh', r3: '12deg',
    dur: '25s', delay: '-9s', flap: '0.4s', sc: '0.56', op: '0.56',
  },
  {
    id: 6,
    color1: '#d94e78',
    color2: '#f9d4df',
    x0: '106vw', y0: '26vh', r0: '-15deg',
    x1: '68vw', y1: '14vh', r1: '-25deg',
    x2: '36vw', y2: '28vh', r2: '8deg',
    x3: '-10vw', y3: '12vh', r3: '-12deg',
    dur: '29s', delay: '-21s', flap: '0.44s', sc: '0.58', op: '0.54',
  },
]

export default function Butterflies() {
  return (
    <div className="bfly-wrap" aria-hidden="true">
      {BUTTERFLIES.map((b, idx) => (
        <div
          key={b.id}
          className={`bfly-flight ${idx >= 4 ? 'hidden sm:block' : ''}`}
          style={{
            '--x0': b.x0, '--y0': b.y0, '--r0': b.r0,
            '--x1': b.x1, '--y1': b.y1, '--r1': b.r1,
            '--x2': b.x2, '--y2': b.y2, '--r2': b.r2,
            '--x3': b.x3, '--y3': b.y3, '--r3': b.r3,
            '--dur': b.dur, '--delay': b.delay, '--flap': b.flap,
            '--sc': b.sc, '--op': b.op,
          }}
        >
          <svg width="56" height="56" viewBox="0 0 100 100" className="sm:drop-shadow-[0_4px_10px_rgba(175,76,105,0.22)]">
            <g className="bfly-wing-l">
              <path d="M50 48 C34 18 8 18 14 42 C18 55 34 55 50 52 Z" fill={b.color1} opacity="0.88" />
              <path d="M50 52 C34 56 20 66 26 80 C32 90 45 78 50 58 Z" fill={b.color2} opacity="0.92" />
              <circle cx="28" cy="37" r="3.6" fill="#fffaf7" opacity="0.6" />
            </g>
            <g className="bfly-wing-r">
              <path d="M50 48 C66 18 92 18 86 42 C82 55 66 55 50 52 Z" fill={b.color1} opacity="0.88" />
              <path d="M50 52 C66 56 80 66 74 80 C68 90 55 78 50 58 Z" fill={b.color2} opacity="0.92" />
              <circle cx="72" cy="37" r="3.6" fill="#fffaf7" opacity="0.6" />
            </g>
            <ellipse cx="50" cy="53" rx="2.2" ry="11.5" fill="#3d2030" opacity="0.72" />
            <path d="M49 41 Q44 33 40 31 M51 41 Q56 33 60 31" stroke="#3d2030" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.65" />
          </svg>
        </div>
      ))}
    </div>
  )
}
