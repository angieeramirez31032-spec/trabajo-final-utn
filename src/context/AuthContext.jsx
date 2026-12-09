import { createContext, useContext, useState } from 'react'
import { load, save, remove } from '../storage.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => load('chat-user', null))

  const login = (name) => {
    const u = { name: name.trim() }
    save('chat-user', u)
    setUser(u)
  }
  const logout = () => {
    remove('chat-user')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
