import { useState } from 'react'
import { TulipIcon } from '../components/Tulips.jsx'
import { burst } from '../fx.js'
import { CARDS } from '../data/content.js'

export default function LittleThings() {
  const [opened, setOpened] = useState({})
  const openedCount = Object.keys(opened).length

  const open = (i, e) => {
    setOpened((o) => ({ ...o, [i]: true }))
    const r = e.currentTarget.getBoundingClientRect()
    burst(r.x + r.width / 2, r.y + r.height / 2, 42, { sp: 3.5, g: 0.02, h: 342 })
  }

  return (
    <div className="m-auto w-full max-w-[680px] text-center py-2 px-2 relative">
      <div className="glass inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-2.5 font-sans text-[0.68rem] uppercase tracking-[0.2em] text-[#f4c694]">
        <TulipIcon className="w-3.5 h-3.5" color="#f0769b" accent="#f4c694" />
        <span>Chhoti Baatein</span>
      </div>

      <h2 className="font-display italic font-bold leading-tight text-[clamp(1.65rem,5.5vw,2.45rem)] mb-1 bg-gradient-to-r from-[#fff3f6] via-[#f9c9d8] to-[#f4c694] bg-clip-text text-transparent">
        Jo Baatein Dil Me Rehti Hain…
      </h2>

      <p className="hint mb-3.5">
        Har tulip card par tap karo ({openedCount}/{CARDS.length} opened)
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3.5">
        {CARDS.map(([t, m], i) => (
          <button key={t} className={`fcard ${opened[i] ? 'open' : ''}`} onClick={(e) => open(i, e)}>
            <i className="in">
              <b className="f">
                <TulipIcon
                  className="w-5 h-5 mb-1.5"
                  color={i % 2 === 0 ? '#f0769b' : '#f4c694'}
                  accent={i % 2 === 0 ? '#f9c9d8' : '#fff1e2'}
                />
                <span>{t}</span>
              </b>
              <b className="b">{m}</b>
            </i>
          </button>
        ))}
      </div>
    </div>
  )
}
