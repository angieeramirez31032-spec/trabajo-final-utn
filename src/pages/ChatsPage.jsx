import { useParams } from 'react-router-dom'
import ChatList from '../components/ChatList.jsx'
import Conversation from '../components/Conversation.jsx'

export default function ChatsPage() {
  const { chatId } = useParams()
  return (
    <div className={`layout ${chatId ? 'layout--open' : ''}`}>
      <ChatList />
      {chatId ? (
        <Conversation />
      ) : (
        <section className="conversation conversation--empty" aria-label="Sin chat seleccionado">
          <p>Seleccioná un chat para empezar a conversar.</p>
        </section>
      )}
    </div>
  )
}
