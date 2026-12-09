import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  if (user) return <Navigate to="/chats" replace />

  const submit = (e) => {
    e.preventDefault()
    if (name.trim().length < 2) return setError('Ingresá un nombre de al menos 2 caracteres.')
    login(name)
    navigate('/chats')
  }

  return (
    <main className="center-page">
      <form className="card" onSubmit={submit} noValidate>
        <h1>ChatApp</h1>
        <p>Ingresá tu nombre para comenzar.</p>
        <label htmlFor="name">Tu nombre</label>
        <input id="name" value={name} onChange={(e) => { setName(e.target.value); setError('') }}
          aria-invalid={!!error} aria-describedby={error ? 'name-error' : undefined} autoFocus />
        {error && <p id="name-error" role="alert" className="error">{error}</p>}
        <button className="btn btn--block" type="submit">Entrar</button>
      </form>
    </main>
  )
}
