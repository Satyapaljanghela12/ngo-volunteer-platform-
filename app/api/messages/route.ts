import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { Message, Conversation } from '@/lib/models/Message'

export const dynamic = 'force-dynamic'

// GET - Fetch messages for a conversation
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const conversationId = searchParams.get('conversationId')

    if (!conversationId) {
      return NextResponse.json({ error: 'Conversation ID required' }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db('volunteer-ngo-connect')
    
    const messages = await db
      .collection<Message>('messages')
      .find({ conversationId })
      .sort({ timestamp: 1 })
      .toArray()

    return NextResponse.json({ success: true, messages })
  } catch (error) {
    console.error('Error fetching messages:', error)
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 })
  }
}

// POST - Send a new message
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { senderId, senderName, senderType, receiverId, receiverName, receiverType, message } = body

    if (!senderId || !receiverId || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Create conversation ID (sorted alphabetically)
    const conversationId = [senderId, receiverId].sort().join('_')

    const client = await clientPromise
    const db = client.db('volunteer-ngo-connect')

    // Create message
    const newMessage: Message = {
      conversationId,
      senderId,
      senderName,
      senderType,
      receiverId,
      receiverName,
      receiverType,
      message,
      timestamp: new Date(),
      read: false
    }

    const result = await db.collection<Message>('messages').insertOne(newMessage)
    const insertedMessage = { ...newMessage, _id: result.insertedId }

    // Update or create conversation
    const conversation = await db.collection<Conversation>('conversations').findOne({ conversationId })

    if (conversation) {
      // Update existing conversation
      await db.collection<Conversation>('conversations').updateOne(
        { conversationId },
        {
          $set: {
            lastMessage: message,
            lastMessageTime: new Date()
          },
          $inc: {
            [`unreadCount.${receiverId}`]: 1
          }
        }
      )
    } else {
      // Create new conversation
      const newConversation: Conversation = {
        conversationId,
        participants: [
          { userId: senderId, userName: senderName, userType: senderType },
          { userId: receiverId, userName: receiverName, userType: receiverType }
        ],
        lastMessage: message,
        lastMessageTime: new Date(),
        unreadCount: {
          [senderId]: 0,
          [receiverId]: 1
        }
      }
      await db.collection<Conversation>('conversations').insertOne(newConversation)
    }

    return NextResponse.json({ success: true, message: insertedMessage })
  } catch (error) {
    console.error('Error sending message:', error)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}

// PUT - Mark messages as read
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { conversationId, userId } = body

    if (!conversationId || !userId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db('volunteer-ngo-connect')

    // Mark all messages in conversation as read for this user
    await db.collection<Message>('messages').updateMany(
      { conversationId, receiverId: userId, read: false },
      { $set: { read: true } }
    )

    // Reset unread count in conversation
    await db.collection<Conversation>('conversations').updateOne(
      { conversationId },
      { $set: { [`unreadCount.${userId}`]: 0 } }
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error marking messages as read:', error)
    return NextResponse.json({ error: 'Failed to mark messages as read' }, { status: 500 })
  }
}
