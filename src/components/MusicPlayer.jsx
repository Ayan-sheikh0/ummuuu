import { useEffect, useState } from 'react'
import { audio, playMusic } from '../audio.js'

// Small side sound mute/unmute toggle button only.
export default function MusicPlayer() {
  const [muted, setMuted] = useState(audio.muted)

  useEffect(() => {
    const sync = () => setMuted(audio.muted)
    audio.addEventListener('volumechange', sync)
    return () => audio.removeEventListener('volumechange', sync)
  }, [])

  const toggleMute = () => {
    audio.muted = !audio.muted
    setMuted(audio.muted)
    if (!audio.muted && audio.paused) {
      playMusic()
    }
  }

  return (
    <button
      type="button"
      onClick={toggleMute}
      aria-label={muted ? 'Unmute sound' : 'Mute sound'}
      title={muted ? 'Unmute sound' : 'Mute sound'}
      className="ib"
    >
      {muted ? (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5L6 9H3v6h3l5 4V5z" />
          <path d="M22 9l-6 6M16 9l6 6" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5L6 9H3v6h3l5 4V5z" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 5.5a9 9 0 0 1 0 13" />
        </svg>
      )}
    </button>
  )
}
