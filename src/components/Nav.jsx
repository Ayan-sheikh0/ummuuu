import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import MusicPlayer from './MusicPlayer.jsx'
import { TulipIcon } from './Tulips.jsx'
import { ROUTES } from '../data/content.js'

export function TopBar() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <header className="relative z-30 flex items-center justify-between gap-2 px-4 py-3">
        <Link to="/welcome" className="ib" aria-label="Home">
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 10.5L12 3l9 7.5" />
            <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
          </svg>
        </Link>

        <div className="flex items-center gap-2">
          <MusicPlayer />
          <button type="button" className="ib" aria-label="Menu" onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h11" />
            </svg>
          </button>
        </div>
      </header>

      {open && (
        <nav
          className="fixed inset-0 z-[60] grid place-items-center bg-[rgba(24,10,28,.72)] backdrop-blur-md p-4"
          onClick={() => setOpen(false)}
        >
          <div className="glass-card rounded-3xl p-5 grid gap-2 min-w-[270px] max-w-[92vw]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-center gap-2 pb-2.5 mb-1 border-b border-[var(--edge)]">
              <TulipIcon className="w-5 h-5" />
              <span className="font-sans text-xs uppercase tracking-[0.18em] opacity-75">Chapters</span>
            </div>
            {ROUTES.map((r, idx) => (
              <NavLink
                key={r.path}
                to={r.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-2xl border text-center font-sans text-sm font-semibold no-underline transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#f0769b] to-[#f4c694] text-[#110617] border-transparent shadow-md'
                      : 'bg-white/10 border-[var(--edge)] hover:bg-white/20 text-[#fff4f7]'
                  }`
                }
              >
                {idx + 1}. {r.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </>
  )
}

export function BottomBar() {
  const { pathname } = useLocation()
  const nav = useNavigate()
  const i = ROUTES.findIndex((r) => r.path === pathname)
  return (
    <footer className="relative z-30 flex items-center justify-between px-4 py-3">
      <button
        type="button"
        className="ib"
        aria-label="Previous page"
        disabled={i <= 0}
        onClick={() => nav(ROUTES[i - 1].path)}
      >
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <div className="glass px-3.5 py-2 rounded-full flex items-center gap-1.5" aria-label="Page progress">
        {ROUTES.map((r, idx) => (
          <button
            type="button"
            key={r.path}
            aria-label={`Go to ${r.label}`}
            onClick={() => nav(r.path)}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer border-0 p-0 ${
              idx === i
                ? 'w-5 bg-gradient-to-r from-[#f0769b] to-[#f4c694]'
                : 'w-1.5 bg-current opacity-25 hover:opacity-55'
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        className="ib"
        aria-label="Next page"
        disabled={i < 0 || i >= ROUTES.length - 1}
        onClick={() => nav(ROUTES[i + 1].path)}
      >
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </footer>
  )
}
