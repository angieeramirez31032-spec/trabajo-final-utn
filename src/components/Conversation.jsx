import { useEffect, useRef } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useChats } from '../context/ChatContext.jsx'
import Avatar from './Avatar.jsx'
import MessageBubble from './MessageBubble.jsx'
import MessageForm from './MessageForm.jsx'

export default function Conversation() {
  const { chatId } = useParams()
  const [params] = useSearchParams()
  const { chats, sendMessage, markAsRead } = useChats()
  const chat = chats.find((c) => c.id === chatId)
  const endRef = useRef(null)
  const back = params.toString() ? `/chats?${params}` : '/chats'

  useEffect(() => { if (chat) markAsRead(chat.id) }, [chat?.id, chat?.messages.length])
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [chat?.messages.length])

  if (!chat) {
    return (
      <section className="conversation conversation--empty">
        <p>El chat no existe. <Link to="/chats">Volver a chats</Link></p>
      </section>
    )
  }

  return (
    <section className="conversation" aria-label={`Conversación con ${chat.name}`}>
      <header className="topbar">
        <Link to={back} className="back" aria-label="Volver a la lista de chats">←</Link>
        <Avatar name={chat.name} color={chat.color} />
        <h2>{chat.name}</h2>
      </header>
      <ul className="messages" aria-live="polite">
        {chat.messages.length === 0 && <li className="empty">Escribí el primer mensaje.</li>}
        {chat.messages.map((m) => <MessageBubble key={m.id} message={m} />)}
        <li ref={endRef} aria-hidden="true" />
      </ul>
      <MessageForm onSend={(text) => sendMessage(chat.id, text)} />
    </section>
  )
}
