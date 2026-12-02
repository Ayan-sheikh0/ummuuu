export default function Envelope({ open, onClick, label }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className={`envl ${open ? 'open' : 'float'}`}>
      <span className="flap" />
      <span className="heart">♥</span>
    </button>
  )
}
