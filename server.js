const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')
const { Server } = require('socket.io')

const dev = process.env.NODE_ENV !== 'production'
const hostname = 'localhost'
const port = 3000

const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  const httpServer = createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  })

  const io = new Server(httpServer, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST']
    }
  })

  // Store connected users
  const connectedUsers = new Map()

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id)

    // User joins with their ID
    socket.on('user:join', (userId) => {
      connectedUsers.set(userId, socket.id)
      socket.userId = userId
      console.log(`User ${userId} joined with socket ${socket.id}`)
    })

    // Send message
    socket.on('message:send', (data) => {
      const { receiverId, message } = data
      
      // Send to receiver if online
      const receiverSocketId = connectedUsers.get(receiverId)
      if (receiverSocketId) {
        io.to(receiverSocketId).emit('message:receive', message)
      }
      
      // Send back to sender for confirmation
      socket.emit('message:sent', message)
    })

    // Mark messages as read
    socket.on('message:read', (data) => {
      const { conversationId, userId } = data
      const otherUserId = conversationId.split('_').find(id => id !== userId)
      const otherSocketId = connectedUsers.get(otherUserId)
      
      if (otherSocketId) {
        io.to(otherSocketId).emit('message:marked-read', { conversationId, userId })
      }
    })

    // Typing indicator
    socket.on('typing:start', (data) => {
      const { receiverId, senderName } = data
      const receiverSocketId = connectedUsers.get(receiverId)
      if (receiverSocketId) {
        io.to(receiverSocketId).emit('typing:show', { senderName })
      }
    })

    socket.on('typing:stop', (data) => {
      const { receiverId } = data
      const receiverSocketId = connectedUsers.get(receiverId)
      if (receiverSocketId) {
        io.to(receiverSocketId).emit('typing:hide')
      }
    })

    // Disconnect
    socket.on('disconnect', () => {
      if (socket.userId) {
        connectedUsers.delete(socket.userId)
        console.log(`User ${socket.userId} disconnected`)
      }
    })
  })

  httpServer
    .once('error', (err) => {
      console.error(err)
      process.exit(1)
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`)
      console.log(`> Socket.IO server running`)
    })
})
