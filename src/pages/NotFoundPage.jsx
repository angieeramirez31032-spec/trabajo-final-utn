import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="center-page">
      <div className="card">
        <h1>404</h1>
        <p>La página que buscás no existe.</p>
        <Link to="/chats" className="btn btn--block">Ir a mis chats</Link>
      </div>
    </main>
  )
}
