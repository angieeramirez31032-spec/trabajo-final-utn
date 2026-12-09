export default function Avatar({ name, color }) {
  return (
    <span className="avatar" style={{ background: color }} aria-hidden="true">
      {name.charAt(0).toUpperCase()}
    </span>
  )
}
