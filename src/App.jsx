import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import LoginPage from './pages/LoginPage.jsx'
import ChatsPage from './pages/ChatsPage.jsx'
import NewChatPage from './pages/NewChatPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function Protected({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/chats" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/chats" element={<Protected><ChatsPage /></Protected>} />
      <Route path="/chats/:chatId" element={<Protected><ChatsPage /></Protected>} />
      <Route path="/nuevo" element={<Protected><NewChatPage /></Protected>} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
