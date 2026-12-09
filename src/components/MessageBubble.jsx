import { formatTime } from '../utils.js'

export default function MessageBubble({ message }) {
  return (
    <li className={`bubble bubble--${message.from}`}>
      <span>{message.text}</span>
      <time dateTime={message.at}>{formatTime(message.at)}</time>
    </li>
  )
}
