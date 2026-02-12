import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { ObjectId } from 'mongodb'

export const dynamic = 'force-dynamic'

export interface Opportunity {
  _id?: ObjectId
  ngoId: string
  ngoName: string
  ngoEmail: string
  title: string
  description: string
  category: string
  skillsRequired: string[]
  location: string
  locationType: 'city' | 'remote'
  duration: 'short-term' | 'long-term' | 'event-based'
  volunteersNeeded: number
  volunteersApplied: number
  perks: string[]
  startDate: Date
  endDate: Date
  status: 'active' | 'closed' | 'draft'
  createdAt: Date
  updatedAt: Date
}

// GET - Fetch all opportunities or filter by query
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const ngoId = searchParams.get('ngoId')
    const status = searchParams.get('status')
    const category = searchParams.get('category')
    const location = searchParams.get('location')

    const client = await clientPromise
    const db = client.db('volunteer-ngo-connect')

    // Build query
    const query: any = {}
    if (ngoId) query.ngoId = ngoId
    if (status) query.status = status
    if (category) query.category = category
    if (location) query.location = { $regex: location, $options: 'i' }

    const opportunities = await db
      .collection<Opportunity>('opportunities')
      .find(query)
      .sort({ createdAt: -1 })
      .toArray()

    return NextResponse.json({ success: true, opportunities })
  } catch (error) {
    console.error('Error fetching opportunities:', error)
    return NextResponse.json({ error: 'Failed to fetch opportunities' }, { status: 500 })
  }
}

// POST - Create a new opportunity
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      ngoId,
      ngoName,
      ngoEmail,
      title,
      description,
      category,
      skillsRequired,
      location,
      locationType,
      duration,
      volunteersNeeded,
      perks,
      startDate,
      endDate,
      status = 'active'
    } = body

    // Validation
    if (!ngoId || !title || !description || !category || !location || !volunteersNeeded || !startDate || !endDate) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db('volunteer-ngo-connect')

    const newOpportunity: Opportunity = {
      ngoId,
      ngoName,
      ngoEmail,
      title,
      description,
      category,
      skillsRequired: skillsRequired || [],
      location,
      locationType: locationType || 'city',
      duration: duration || 'short-term',
      volunteersNeeded: parseInt(volunteersNeeded),
      volunteersApplied: 0,
      perks: perks || [],
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      status,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const result = await db.collection<Opportunity>('opportunities').insertOne(newOpportunity)
    const insertedOpportunity = { ...newOpportunity, _id: result.insertedId }

    return NextResponse.json({ success: true, opportunity: insertedOpportunity })
  } catch (error) {
    console.error('Error creating opportunity:', error)
    return NextResponse.json({ error: 'Failed to create opportunity' }, { status: 500 })
  }
}

// PUT - Update an opportunity
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { opportunityId, ...updateData } = body

    if (!opportunityId) {
      return NextResponse.json({ error: 'Opportunity ID required' }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db('volunteer-ngo-connect')

    const result = await db.collection<Opportunity>('opportunities').updateOne(
      { _id: new ObjectId(opportunityId) },
      {
        $set: {
          ...updateData,
          updatedAt: new Date()
        }
      }
    )

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Opportunity not found' }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating opportunity:', error)
    return NextResponse.json({ error: 'Failed to update opportunity' }, { status: 500 })
  }
}

// DELETE - Delete an opportunity
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const opportunityId = searchParams.get('opportunityId')

    if (!opportunityId) {
      return NextResponse.json({ error: 'Opportunity ID required' }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db('volunteer-ngo-connect')

    const result = await db.collection<Opportunity>('opportunities').deleteOne({
      _id: new ObjectId(opportunityId)
    })

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'Opportunity not found' }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting opportunity:', error)
    return NextResponse.json({ error: 'Failed to delete opportunity' }, { status: 500 })
  }
}
