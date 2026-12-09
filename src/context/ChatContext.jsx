import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { load, save } from '../storage.js'
import { initialChats } from '../data/initialChats.js'

const ChatContext = createContext(null)
const COLORS = ['#b3261e', '#1a5fb4', '#7a3e9d', '#8a5a00', '#0b6b3a', '#a1295f']
const REPLIES = ['¡Dale!', 'Jaja, genial', 'Ahora no puedo, te escribo después', 'Perfecto 👍', '¿En serio?', 'Me parece bien']

export function ChatProvider({ children }) {
  const [chats, setChats] = useState(() => load('chat-data', initialChats))

  useEffect(() => {
    save('chat-data', chats)
  }, [chats])

  const addMessage = useCallback((chatId, msg) => {
    setChats((prev) => prev.map((c) => (c.id === chatId ? { ...c, messages: [...c.messages, msg] } : c)))
  }, [])

  const sendMessage = useCallback((chatId, text) => {
    addMessage(chatId, { id: crypto.randomUUID(), from: 'me', text, at: new Date().toISOString() })
    // Respuesta simulada del contacto
    setTimeout(() => {
      addMessage(chatId, {
        id: crypto.randomUUID(), from: 'them',
        text: REPLIES[Math.floor(Math.random() * REPLIES.length)],
        at: new Date().toISOString(),
      })
    }, 1500)
  }, [addMessage])

  const markAsRead = useCallback((chatId) => {
    setChats((prev) => prev.map((c) => (c.id === chatId && c.unread ? { ...c, unread: 0 } : c)))
  }, [])

  const createChat = useCallback((name) => {
    const id = crypto.randomUUID()
    setChats((prev) => [{ id, name, color: COLORS[prev.length % COLORS.length], unread: 0, messages: [] }, ...prev])
    return id
  }, [])

  return (
    <ChatContext.Provider value={{ chats, sendMessage, markAsRead, createChat }}>
      {children}
    </ChatContext.Provider>
  )
}

export const useChats = () => useContext(ChatContext)
