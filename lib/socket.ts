import { io, Socket } from 'socket.io-client'

let socket: Socket | null = null

export const initSocket = (userId: string) => {
  if (!socket) {
    socket = io('http://localhost:3000', {
      transports: ['websocket', 'polling']
    })

    socket.on('connect', () => {
      console.log('Socket connected:', socket?.id)
      socket?.emit('user:join', userId)
    })

    socket.on('disconnect', () => {
      console.log('Socket disconnected')
    })
  }

  return socket
}

export const getSocket = () => socket

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}
