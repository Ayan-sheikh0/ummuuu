import PhotoReveal from '../components/PhotoReveal.jsx'

export default function PhotoPage({ src, mode, caption, watermark, alt }) {
  return <PhotoReveal src={src} mode={mode} caption={caption} watermark={watermark} alt={alt} />
}
