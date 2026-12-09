import { Link, useSearchParams } from 'react-router-dom'
import { useChats } from '../context/ChatContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import SearchBar from './SearchBar.jsx'
import ChatItem from './ChatItem.jsx'

export default function ChatList() {
  const { chats } = useChats()
  const { user, logout } = useAuth()
  const [params] = useSearchParams()
  const q = (params.get('q') ?? '').toLowerCase()
  const filtered = chats.filter((c) => c.name.toLowerCase().includes(q))

  return (
    <aside className="sidebar" aria-label="Lista de chats">
      <header className="topbar">
        <h1>Chats</h1>
        <span className="topbar__user">{user.name}</span>
        <Link to="/nuevo" className="btn btn--light">+ Nuevo</Link>
        <button className="btn btn--light" onClick={logout}>Salir</button>
      </header>
      <SearchBar />
      {filtered.length === 0 ? (
        <p className="empty">No hay chats que coincidan con “{q}”.</p>
      ) : (
        <ul className="chat-list">
          {filtered.map((c) => <ChatItem key={c.id} chat={c} />)}
        </ul>
      )}
    </aside>
  )
}
