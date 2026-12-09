import { useSearchParams } from 'react-router-dom'

// El filtro vive en la URL: /chats?q=texto
export default function SearchBar() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''

  const onChange = (e) => {
    const value = e.target.value
    setParams(value ? { q: value } : {}, { replace: true })
  }

  return (
    <div className="search">
      <label htmlFor="search" className="sr-only">Buscar chats</label>
      <input id="search" type="search" placeholder="Buscar o empezar un chat nuevo" value={q} onChange={onChange} />
    </div>
  )
}
