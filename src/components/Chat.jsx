import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Status } from './Status.jsx'
import { ChatRoom } from './ChatRoom.jsx'
import { useSocket } from '../contexts/SocketIOContext.jsx'

export function Chat() {
  const { socket, status } = useSocket()
  const [notification, setNotification] = useState([])

  useEffect(() => {
    if (!socket) return

    const handlePostNotification = ({ postId, title }) => {
      setNotification((current) => [{ postId, title }, ...current])
    }

    socket.on('post.notification', handlePostNotification)
    return () => socket.off('post.notification', handlePostNotification)
  }, [socket])

  return (
    <div style={{ padding: 8 }}>
      <Status />

      {notification.map(({ postId, title }) => (
        <p key={postId}>
          New recipe posted: <Link to={`/posts/${postId}`}>{title}</Link>
        </p>
      ))}

      {status === 'connected' && <ChatRoom />}
    </div>
  )
}
