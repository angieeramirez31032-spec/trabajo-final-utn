# ChatApp – TP Final Frontend

Aplicación de mensajería simil WhatsApp hecha con React.

## Desafío elegido
App de mensajería: login, lista de chats con buscador, conversación con envío de mensajes (el contacto responde automáticamente) y creación de chats nuevos.

## Librerías
- React 18
- react-router-dom 6 (rutas, parámetros de ruta y `useSearchParams`)
- Vite

## Requisitos cubiertos
- **Estados**: `useState` en formularios, mensajes, errores.
- **Contextos**: `AuthContext` (usuario) y `ChatContext` (chats y mensajes, persistidos en `localStorage`).
- **Routing**: `/login`, `/chats`, `/chats/:chatId`, `/nuevo`, `*` (404). Rutas protegidas.
- **Search params**: el buscador filtra con `/chats?q=texto` y se conserva al abrir un chat.
- **Formularios**: login, nuevo chat y envío de mensajes (con validación accesible).
- **Componentes**: Avatar, SearchBar, ChatList, ChatItem, Conversation, MessageBubble, MessageForm.
- **Responsive 320px–2000px**: una columna en mobile, dos paneles en escritorio.
- **Accesibilidad**: texto oscuro sobre fondos claros, blanco sobre verde oscuro (contraste > 4.5:1), labels, `aria-*`, foco visible.

## Correr local
```bash
npm install
npm run dev
```

## Deploy
Vercel detecta Vite automáticamente; `vercel.json` redirige todas las rutas a `index.html`.

## Dificultades
- Mantener el parámetro `?q=` al navegar entre chats.
- Mostrar un solo panel en mobile y dos en escritorio con la misma ruta.
