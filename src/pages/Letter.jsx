import { useEffect, useState } from 'react'
import Envelope from '../components/Envelope.jsx'
import { TulipIcon } from '../components/Tulips.jsx'
import { burst } from '../fx.js'
import { BIRTHDAY_NOTE } from '../data/content.js'

export default function Letter() {
  const [stage, setStage] = useState('closed') // closed -> opening -> read

  useEffect(() => {
    if (stage !== 'opening') return
    const t = setTimeout(() => setStage('read'), 950)
    return () => clearTimeout(t)
  }, [stage])

  return (
    <div className="m-auto w-full max-w-[640px] text-center py-2 px-2 relative">
      <div className="glass inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-2.5 font-sans text-[0.68rem] uppercase tracking-[0.2em] text-[#f4c694]">
        <TulipIcon className="w-3.5 h-3.5" color="#f0769b" accent="#f4c694" />
        <span>Ek Chhota Khat</span>
      </div>

      <h2 className="font-display italic font-bold leading-tight text-[clamp(1.6rem,5.4vw,2.4rem)] mb-1 bg-gradient-to-r from-[#fff3f6] via-[#f9c9d8] to-[#f4c694] bg-clip-text text-transparent">
        {BIRTHDAY_NOTE.heading}
      </h2>
      <p className="hint mb-3">{BIRTHDAY_NOTE.badge}</p>

      {stage !== 'read' && (
        <>
          <Envelope
            open={stage === 'opening'}
            label="Open the birthday letter"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              burst(r.x + r.width / 2, r.y + 40, 150, { sp: 4.5, g: 0.02, h: 342 })
              setStage('opening')
            }}
          />
          {stage === 'closed' && <p className="hint">Envelope par tap karke khat kholo</p>}
        </>
      )}

      {stage === 'read' && (
        <div className="paper">
          <div className="flex items-center justify-between border-b border-[#f4c694]/20 pb-2.5 mb-3">
            <span className="font-sans text-[0.68rem] uppercase tracking-[0.2em] text-[#f4c694]">
              For Zehnish
            </span>
            <TulipIcon className="w-6 h-6" color="#f0769b" accent="#f4c694" />
          </div>
          <div className="space-y-3">
            {BIRTHDAY_NOTE.lines.map((l, i) => (
              <p
                key={i}
                className={i === 0 ? 'text-[#f4c694] font-bold text-lg sm:text-xl' : i === BIRTHDAY_NOTE.lines.length - 1 ? 'text-[#f9c9d8] italic font-semibold pt-1' : 'text-[#fff4f7]/92'}
                style={{ animationDelay: `${0.2 + i * 0.48}s` }}
              >
                {l}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
