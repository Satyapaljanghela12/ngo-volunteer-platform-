import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { Conversation } from '@/lib/models/Message'

export const dynamic = 'force-dynamic'

// POST - Create a new conversation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { user1Id, user1Name, user1Type, user2Id, user2Name, user2Type } = body

    if (!user1Id || !user2Id) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Create conversation ID (sorted alphabetically)
    const conversationId = [user1Id, user2Id].sort().join('_')

    const client = await clientPromise
    const db = client.db('volunteer-ngo-connect')

    // Check if conversation already exists
    const existing = await db.collection<Conversation>('conversations').findOne({ conversationId })
    
    if (existing) {
      return NextResponse.json({ success: true, conversation: existing, exists: true })
    }

    // Create new conversation
    const newConversation: Conversation = {
      conversationId,
      participants: [
        { userId: user1Id, userName: user1Name, userType: user1Type },
        { userId: user2Id, userName: user2Name, userType: user2Type }
      ],
      lastMessage: '',
      lastMessageTime: new Date(),
      unreadCount: {
        [user1Id]: 0,
        [user2Id]: 0
      }
    }

    const result = await db.collection<Conversation>('conversations').insertOne(newConversation)
    const insertedConversation = { ...newConversation, _id: result.insertedId }

    return NextResponse.json({ success: true, conversation: insertedConversation, exists: false })
  } catch (error) {
    console.error('Error creating conversation:', error)
    return NextResponse.json({ error: 'Failed to create conversation' }, { status: 500 })
  }
}
