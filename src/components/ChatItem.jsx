import { NavLink, useSearchParams } from 'react-router-dom'
import Avatar from './Avatar.jsx'
import { formatTime } from '../utils.js'

export default function ChatItem({ chat }) {
  const [params] = useSearchParams()
  const last = chat.messages[chat.messages.length - 1]
  const search = params.toString() ? `?${params}` : ''

  return (
    <li>
      <NavLink to={`/chats/${chat.id}${search}`} className="chat-item">
        <Avatar name={chat.name} color={chat.color} />
        <span className="chat-item__body">
          <span className="chat-item__top">
            <strong>{chat.name}</strong>
            {last && <time dateTime={last.at}>{formatTime(last.at)}</time>}
          </span>
          <span className="chat-item__bottom">
            <span className="chat-item__preview">{last ? last.text : 'Sin mensajes todavía'}</span>
            {chat.unread > 0 && (
              <span className="badge" aria-label={`${chat.unread} mensajes sin leer`}>{chat.unread}</span>
            )}
          </span>
        </span>
      </NavLink>
    </li>
  )
}
