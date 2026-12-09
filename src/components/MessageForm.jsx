import { useState } from 'react'

export default function MessageForm({ onSend }) {
  const [text, setText] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onSend(text.trim())
    setText('')
  }

  return (
    <form className="message-form" onSubmit={submit}>
      <label htmlFor="msg" className="sr-only">Escribir mensaje</label>
      <input id="msg" value={text} onChange={(e) => setText(e.target.value)} placeholder="Escribí un mensaje" autoComplete="off" />
      <button type="submit" className="btn" disabled={!text.trim()}>Enviar</button>
    </form>
  )
}
