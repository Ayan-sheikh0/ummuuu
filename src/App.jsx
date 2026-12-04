import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Effects from './components/Effects.jsx'
import PageVideo from './components/PageVideo.jsx'
import { TopBar, BottomBar } from './components/Nav.jsx'
import Welcome from './pages/Welcome.jsx'
import Birthday from './pages/Birthday.jsx'
import Special from './pages/Special.jsx'
import PhotoPage from './pages/PhotoPage.jsx'
import LittleThings from './pages/LittleThings.jsx'
import Letter from './pages/Letter.jsx'
import Final from './pages/Final.jsx'
import { PHOTO_BACKDROPS, ROUTES } from './data/content.js'

const base = import.meta.env.BASE_URL

export default function App() {
  const location = useLocation()
  const mainRef = useRef(null)
  const isPhoto = location.pathname === '/memories-one' || location.pathname === '/memories-two'
  const isFinal = location.pathname === '/final'
  const isFullScreen = isPhoto || isFinal
  const showVideo = !isPhoto && !isFinal

  useEffect(() => {
    document.body.classList.toggle('night', isFinal)
    const r = ROUTES.find((x) => x.path === location.pathname)
    document.title = (r ? r.label : 'Salgirah Mubarak') + ' · ذہنش ❤️'
    if (mainRef.current) mainRef.current.scrollTop = 0
  }, [location.pathname, isFinal])

  return (
    <div className="h-[100dvh] flex flex-col relative">
      <AnimatePresence>{showVideo && <PageVideo key="page-video" />}</AnimatePresence>
      {/* PhotoReveal paints a full opaque screen over the background, so skip the
          ambient effects there instead of animating frames nobody can see. */}
      {!isPhoto && <Effects />}
      <TopBar />
      <main
        ref={mainRef}
        className={`relative z-10 flex-1 min-h-0 flex ${
          isFullScreen ? 'overflow-hidden p-0' : 'overflow-y-auto overscroll-contain px-3.5 sm:px-4 py-2'
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            className="flex w-full min-h-full"
            initial={isFullScreen ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={isFullScreen ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <Routes location={location}>
              <Route path="/" element={<Navigate to="/welcome" replace />} />
              <Route path="/welcome" element={<Welcome />} />
              <Route path="/birthday" element={<Birthday />} />
              <Route path="/special" element={<Special />} />
              <Route
                path="/memories-one"
                element={
                  <PhotoPage
                    src={`${base}assets/photo1.jpeg`}
                    mode={1}
                    caption={PHOTO_BACKDROPS[0].caption}
                    watermark={PHOTO_BACKDROPS[0].watermark}
                    alt="Zehnish, first photograph"
                  />
                }
              />
              <Route
                path="/memories-two"
                element={
                  <PhotoPage
                    src={`${base}assets/photo2.jpeg`}
                    mode={2}
                    caption={PHOTO_BACKDROPS[1].caption}
                    watermark={PHOTO_BACKDROPS[1].watermark}
                    alt="Zehnish, second photograph"
                  />
                }
              />
              <Route path="/little-things" element={<LittleThings />} />
              <Route path="/letter" element={<Letter />} />
              <Route path="/final" element={<Final />} />
              <Route path="*" element={<Navigate to="/welcome" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <BottomBar />
    </div>
  )
}
