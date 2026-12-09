const t = (h, m) => {
  const d = new Date()
  d.setHours(h, m, 0, 0)
  return d.toISOString()
}

export const initialChats = [
  {
    id: '1', name: 'Mamá', color: '#b3261e', unread: 1,
    messages: [
      { id: 'm1', from: 'them', text: 'Hola hija, ¿cómo vas con el TP?', at: t(9, 12) },
      { id: 'm2', from: 'me', text: 'Bien, ya casi lo termino', at: t(9, 14) },
      { id: 'm3', from: 'them', text: '¿Venís a comer el domingo?', at: t(9, 20) },
    ],
  },
  {
    id: '2', name: 'Grupo Frontend', color: '#1a5fb4', unread: 3,
    messages: [
      { id: 'm1', from: 'them', text: '¿Alguien entendió React Router?', at: t(10, 2) },
      { id: 'm2', from: 'them', text: 'useSearchParams es lo que necesitamos para el TP', at: t(10, 5) },
      { id: 'm3', from: 'them', text: 'Mañana subimos todo a Vercel', at: t(10, 9) },
    ],
  },
  {
    id: '3', name: 'Lucía', color: '#7a3e9d', unread: 0,
    messages: [
      { id: 'm1', from: 'me', text: 'Te paso los apuntes de la clase', at: t(8, 30) },
      { id: 'm2', from: 'them', text: '¡Gracias, sos lo más!', at: t(8, 31) },
    ],
  },
  {
    id: '4', name: 'Tomás', color: '#8a5a00', unread: 0,
    messages: [{ id: 'm1', from: 'them', text: 'Nos vemos a las 18 en la facu', at: t(7, 45) }],
  },
]
