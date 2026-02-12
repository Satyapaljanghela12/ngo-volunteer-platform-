'use client'

import { useState, useEffect, useRef } from 'react'
import { Send, Search, MessageCircle, ArrowLeft } from 'lucide-react'
import { initSocket, getSocket } from '@/lib/socket'

interface Message {
  _id?: string
  conversationId: string
  senderId: string
  senderName: string
  senderType: 'volunteer' | 'ngo'
  receiverId: string
  receiverName: string
  receiverType: 'volunteer' | 'ngo'
  message: string
  timestamp: Date
  read: boolean
}

interface Conversation {
  _id?: string
  conversationId: string
  participants: {
    userId: string
    userName: string
    userType: 'volunteer' | 'ngo'
  }[]
  lastMessage: string
  lastMessageTime: Date
  unreadCount: {
    [userId: string]: number
  }
}

export default function MessagingCenter() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const typingTimeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    // Get current user from localStorage
    const userStr = localStorage.getItem('user')
    if (userStr) {
      const user = JSON.parse(userStr)
      setCurrentUser(user)
      
      // Initialize socket
      const socket = initSocket(user.id)
      
      // Listen for incoming messages
      socket.on('message:receive', (message: Message) => {
        if (selectedConversation && message.conversationId === selectedConversation.conversationId) {
          setMessages(prev => [...prev, message])
          // Mark as read
          markAsRead(message.conversationId)
        }
        // Update conversation list
        fetchConversations(user.id)
      })

      socket.on('message:sent', (message: Message) => {
        // Message sent confirmation
        fetchConversations(user.id)
      })

      socket.on('typing:show', ({ senderName }) => {
        setIsTyping(true)
      })

      socket.on('typing:hide', () => {
        setIsTyping(false)
      })

      // Fetch conversations
      fetchConversations(user.id)
    }

    return () => {
      const socket = getSocket()
      if (socket) {
        socket.off('message:receive')
        socket.off('message:sent')
        socket.off('typing:show')
        socket.off('typing:hide')
      }
    }
  }, [])

  // Check for conversation to open from ApplicationManagement
  useEffect(() => {
    const openConvId = localStorage.getItem('openConversation')
    console.log('Checking for conversation to open:', openConvId)
    console.log('Available conversations:', conversations)
    
    if (openConvId && conversations.length > 0) {
      const convToOpen = conversations.find(c => c.conversationId === openConvId)
      console.log('Found conversation to open:', convToOpen)
      
      if (convToOpen) {
        setSelectedConversation(convToOpen)
        console.log('Auto-opened conversation with:', convToOpen.participants)
      } else {
        console.log('Conversation not found in list')
      }
      localStorage.removeItem('openConversation')
    }
  }, [conversations])

  useEffect(() => {
    if (selectedConversation && currentUser) {
      fetchMessages(selectedConversation.conversationId)
      markAsRead(selectedConversation.conversationId)
    }
  }, [selectedConversation])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const fetchConversations = async (userId: string) => {
    try {
      const response = await fetch(`/api/conversations?userId=${userId}`)
      const data = await response.json()
      if (data.success) {
        setConversations(data.conversations)
      }
    } catch (error) {
      console.error('Error fetching conversations:', error)
    }
  }

  const fetchMessages = async (conversationId: string) => {
    try {
      const response = await fetch(`/api/messages?conversationId=${conversationId}`)
      const data = await response.json()
      if (data.success) {
        setMessages(data.messages)
      }
    } catch (error) {
      console.error('Error fetching messages:', error)
    }
  }

  const markAsRead = async (conversationId: string) => {
    try {
      await fetch('/api/messages', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversationId, userId: currentUser.id })
      })
      
      const socket = getSocket()
      socket?.emit('message:read', { conversationId, userId: currentUser.id })
      
      fetchConversations(currentUser.id)
    } catch (error) {
      console.error('Error marking messages as read:', error)
    }
  }

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedConversation || !currentUser) return

    const otherParticipant = selectedConversation.participants.find(p => p.userId !== currentUser.id)
    if (!otherParticipant) return

    const messageData = {
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderType: 'ngo' as const,
      receiverId: otherParticipant.userId,
      receiverName: otherParticipant.userName,
      receiverType: otherParticipant.userType,
      message: newMessage
    }

    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(messageData)
      })

      const data = await response.json()
      if (data.success) {
        setMessages(prev => [...prev, data.message])
        setNewMessage('')
        
        // Send via socket
        const socket = getSocket()
        socket?.emit('message:send', {
          receiverId: otherParticipant.userId,
          message: data.message
        })

        // Stop typing indicator
        socket?.emit('typing:stop', { receiverId: otherParticipant.userId })
      }
    } catch (error) {
      console.error('Error sending message:', error)
    }
  }

  const handleTyping = (value: string) => {
    setNewMessage(value)
    
    if (!selectedConversation || !currentUser) return
    
    const otherParticipant = selectedConversation.participants.find(p => p.userId !== currentUser.id)
    if (!otherParticipant) return

    const socket = getSocket()
    
    if (value.trim()) {
      socket?.emit('typing:start', {
        receiverId: otherParticipant.userId,
        senderName: currentUser.name
      })
      
      // Clear previous timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
      }
      
      // Set new timeout to stop typing indicator
      typingTimeoutRef.current = setTimeout(() => {
        socket?.emit('typing:stop', { receiverId: otherParticipant.userId })
      }, 2000)
    } else {
      socket?.emit('typing:stop', { receiverId: otherParticipant.userId })
    }
  }

  const filteredConversations = conversations.filter(conv => {
    const otherParticipant = conv.participants.find(p => p.userId !== currentUser?.id)
    return otherParticipant?.userName.toLowerCase().includes(searchQuery.toLowerCase())
  })

  const formatTime = (date: Date) => {
    const d = new Date(date)
    const now = new Date()
    const diff = now.getTime() - d.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    
    if (hours < 24) {
      return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
    } else {
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }
  }

  if (!currentUser) {
    return <div className="p-6">Loading...</div>
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Messaging Center</h1>
        <p className="text-gray-600">Communicate with your volunteers</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden flex" style={{ height: '600px' }}>
        {/* Conversations List */}
        <div className="w-1/3 border-r border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>
          
          <div className="overflow-y-auto" style={{ height: 'calc(100% - 73px)' }}>
            {filteredConversations.length === 0 ? (
              <div className="p-8 text-center">
                <MessageCircle className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No conversations yet</p>
                <p className="text-sm text-gray-400 mt-1">Start chatting with volunteers</p>
              </div>
            ) : (
              filteredConversations.map((conv) => {
                const otherParticipant = conv.participants.find(p => p.userId !== currentUser.id)
                const unreadCount = conv.unreadCount[currentUser.id] || 0

                return (
                  <button
                    key={conv.conversationId}
                    onClick={() => setSelectedConversation(conv)}
                    className={`w-full p-4 border-b hover:bg-gray-50 text-left transition-colors ${
                      selectedConversation?.conversationId === conv.conversationId ? 'bg-green-50 border-r-2 border-green-600' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold">
                        {otherParticipant?.userName.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-gray-900 truncate">{otherParticipant?.userName}</h3>
                          <span className="text-xs text-gray-500">{formatTime(conv.lastMessageTime)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-gray-600 truncate">{conv.lastMessage}</p>
                          {unreadCount > 0 && (
                            <span className="ml-2 bg-green-600 text-white text-xs rounded-full px-2 py-0.5 min-w-[20px] text-center">
                              {unreadCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                )
              })
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200">
                <h3 className="font-bold text-gray-900">
                  {selectedConversation.participants.find(p => p.userId !== currentUser.id)?.userName}
                </h3>
                <p className="text-sm text-gray-600">
                  {selectedConversation.participants.find(p => p.userId !== currentUser.id)?.userType === 'volunteer' ? 'Volunteer' : 'NGO'}
                </p>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, index) => {
                  const isOwn = msg.senderId === currentUser.id
                  return (
                    <div key={index} className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] ${isOwn ? 'order-2' : 'order-1'}`}>
                        <div
                          className={`rounded-lg px-4 py-2 ${
                            isOwn
                              ? 'bg-green-600 text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          <p className="text-sm">{msg.message}</p>
                        </div>
                        <p className={`text-xs text-gray-500 mt-1 ${isOwn ? 'text-right' : 'text-left'}`}>
                          {formatTime(msg.timestamp)}
                        </p>
                      </div>
                    </div>
                  )
                })}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-lg px-4 py-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => handleTyping(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!newMessage.trim()}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <MessageCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Select a conversation</h3>
                <p className="text-gray-500">Choose a conversation from the list to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}