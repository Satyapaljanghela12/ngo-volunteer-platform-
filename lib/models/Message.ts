import { ObjectId } from 'mongodb'

export interface Message {
  _id?: ObjectId
  conversationId: string // Format: "userId1_userId2" (sorted alphabetically)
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

export interface Conversation {
  _id?: ObjectId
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
