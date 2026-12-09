import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ChatProvider } from './context/ChatContext.jsx'
import './css/base.css'
import './css/layout.css'
import './css/topbar.css'
import './css/forms.css'
import './css/chat-list.css'
import './css/conversation.css'
import './css/pages.css'
import './css/responsive.css'

// En el artefacto publicado no hay rutas reales de URL, se usa MemoryRouter
const Router = import.meta.env.VITE_ROUTER === 'memory' ? MemoryRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <AuthProvider>
        <ChatProvider>
          <App />
        </ChatProvider>
      </AuthProvider>
    </Router>
  </React.StrictMode>
)
