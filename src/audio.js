// One audio element for the whole site, so music never restarts between pages.
const base = import.meta.env.BASE_URL
export const audio = new Audio(`${base}assets/music.mp3`)
audio.loop = true
audio.volume = 0.7
audio.preload = 'auto'
export const playMusic = () => audio.play().catch(() => {})
