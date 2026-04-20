import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { verifyPassword, generateToken } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    const client = await clientPromise
    const db = client.db('volunteer-ngo-connect')
    
    // Find user by email
    const user = await db.collection('users').findOne({ email })
    
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    // Verify password
    const isValidPassword = await verifyPassword(password, user.password)
    
    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    // Get additional user data based on role
    let userData: any = {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role
    }

    if (user.role === 'ngo') {
      const ngoProfile = await db.collection('ngo_profiles').findOne({ userId: user._id.toString() })
      if (ngoProfile) {
        userData = {
          ...userData,
          phone: user.phone,
          contactPerson: ngoProfile.contactPersonName,
          registrationNumber: ngoProfile.registrationNumber,
          category: ngoProfile.category,
          address: ngoProfile.address,
          website: ngoProfile.website,
          verificationStatus: ngoProfile.verificationStatus
        }
      }
    } else if (user.role === 'volunteer') {
      const volunteerProfile = await db.collection('volunteer_profiles').findOne({ userId: user._id.toString() })
      if (volunteerProfile) {
        userData = {
          ...userData,
          skills: volunteerProfile.skills || [],
          interests: volunteerProfile.interests || [],
          availability: volunteerProfile.availability || ''
        }
      }
    }

    // Generate token
    const token = generateToken(user._id.toString(), user.email, user.role)
    
    return NextResponse.json({
      success: true,
      token,
      user: userData
    })
    
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}