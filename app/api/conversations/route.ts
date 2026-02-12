import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { Conversation } from '@/lib/models/Message'

export const dynamic = 'force-dynamic'

// GET - Fetch all conversations for a user
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db('volunteer-ngo-connect')
    
    const conversations = await db
      .collection<Conversation>('conversations')
      .find({ 'participants.userId': userId })
      .sort({ lastMessageTime: -1 })
      .toArray()

    return NextResponse.json({ success: true, conversations })
  } catch (error) {
    console.error('Error fetching conversations:', error)
    return NextResponse.json({ error: 'Failed to fetch conversations' }, { status: 500 })
  }
}
