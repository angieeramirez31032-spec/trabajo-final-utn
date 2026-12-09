import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useChats } from '../context/ChatContext.jsx'

export default function NewChatPage() {
  const { chats, createChat } = useChats()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const n = name.trim()
    if (!n) return setError('El nombre es obligatorio.')
    if (chats.some((c) => c.name.toLowerCase() === n.toLowerCase())) return setError('Ya existe un chat con ese nombre.')
    navigate(`/chats/${createChat(n)}`)
  }

  return (
    <main className="center-page">
      <form className="card" onSubmit={submit} noValidate>
        <h1>Nuevo chat</h1>
        <label htmlFor="contact">Nombre del contacto</label>
        <input id="contact" value={name} onChange={(e) => { setName(e.target.value); setError('') }}
          aria-invalid={!!error} aria-describedby={error ? 'contact-error' : undefined} autoFocus />
        {error && <p id="contact-error" role="alert" className="error">{error}</p>}
        <button className="btn btn--block" type="submit">Crear chat</button>
        <Link to="/chats" className="link">Cancelar</Link>
      </form>
    </main>
  )
}
