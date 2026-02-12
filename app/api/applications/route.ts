import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { ObjectId } from 'mongodb'

export const dynamic = 'force-dynamic'

export interface Application {
  _id?: ObjectId
  opportunityId: string
  opportunityTitle: string
  volunteerId: string
  volunteerName: string
  volunteerEmail: string
  volunteerSkills: string[]
  ngoId: string
  ngoName: string
  message: string
  resumeUrl?: string
  status: 'pending' | 'accepted' | 'rejected'
  appliedAt: Date
  updatedAt: Date
}

// GET - Fetch applications
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const ngoId = searchParams.get('ngoId')
    const volunteerId = searchParams.get('volunteerId')
    const opportunityId = searchParams.get('opportunityId')
    const status = searchParams.get('status')

    const client = await clientPromise
    const db = client.db('volunteer-ngo-connect')

    const query: any = {}
    if (ngoId) query.ngoId = ngoId
    if (volunteerId) query.volunteerId = volunteerId
    if (opportunityId) query.opportunityId = opportunityId
    if (status) query.status = status

    const applications = await db
      .collection<Application>('applications')
      .find(query)
      .sort({ appliedAt: -1 })
      .toArray()

    return NextResponse.json({ success: true, applications })
  } catch (error) {
    console.error('Error fetching applications:', error)
    return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 })
  }
}

// POST - Create new application
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      opportunityId,
      opportunityTitle,
      volunteerId,
      volunteerName,
      volunteerEmail,
      volunteerSkills,
      ngoId,
      ngoName,
      message,
      resumeUrl
    } = body

    if (!opportunityId || !volunteerId || !ngoId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db('volunteer-ngo-connect')

    // Check if already applied
    const existing = await db.collection<Application>('applications').findOne({
      opportunityId,
      volunteerId
    })

    if (existing) {
      return NextResponse.json({ error: 'Already applied to this opportunity' }, { status: 400 })
    }

    const newApplication: Application = {
      opportunityId,
      opportunityTitle,
      volunteerId,
      volunteerName,
      volunteerEmail,
      volunteerSkills: volunteerSkills || [],
      ngoId,
      ngoName,
      message: message || '',
      resumeUrl,
      status: 'pending',
      appliedAt: new Date(),
      updatedAt: new Date()
    }

    const result = await db.collection<Application>('applications').insertOne(newApplication)

    // Update opportunity volunteers count
    await db.collection('opportunities').updateOne(
      { _id: new ObjectId(opportunityId) },
      { $inc: { volunteersApplied: 1 } }
    )

    return NextResponse.json({ 
      success: true, 
      application: { ...newApplication, _id: result.insertedId }
    })
  } catch (error) {
    console.error('Error creating application:', error)
    return NextResponse.json({ error: 'Failed to create application' }, { status: 500 })
  }
}

// PUT - Update application status
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { applicationId, status, ...otherUpdates } = body

    if (!applicationId) {
      return NextResponse.json({ error: 'Application ID required' }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db('volunteer-ngo-connect')

    const updateData: any = {
      ...otherUpdates,
      updatedAt: new Date()
    }

    if (status) {
      updateData.status = status
    }

    const result = await db.collection<Application>('applications').updateOne(
      { _id: new ObjectId(applicationId) },
      { $set: updateData }
    )

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating application:', error)
    return NextResponse.json({ error: 'Failed to update application' }, { status: 500 })
  }
}

// DELETE - Delete application
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const applicationId = searchParams.get('applicationId')

    if (!applicationId) {
      return NextResponse.json({ error: 'Application ID required' }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db('volunteer-ngo-connect')

    const result = await db.collection<Application>('applications').deleteOne({
      _id: new ObjectId(applicationId)
    })

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting application:', error)
    return NextResponse.json({ error: 'Failed to delete application' }, { status: 500 })
  }
}
