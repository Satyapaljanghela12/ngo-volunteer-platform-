import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { hashPassword, generateToken } from '@/lib/auth'
import { User, VolunteerProfile, NGOProfile } from '@/lib/models/User'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userType, ...userData } = body

    const client = await clientPromise
    const db = client.db('volunteer-ngo-connect')
    
    // Check if user already exists
    const existingUser = await db.collection('users').findOne({ 
      email: userData.email || userData.officialEmail 
    })
    
    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists with this email' },
        { status: 400 }
      )
    }

    if (userType === 'volunteer') {
      // Handle volunteer signup
      const { firstName, lastName, email, password, userType: volunteerType } = userData
      
      const hashedPassword = await hashPassword(password)
      
      // Create user
      const user: Omit<User, '_id'> = {
        email,
        password: hashedPassword,
        role: 'volunteer',
        name: `${firstName} ${lastName}`,
        createdAt: new Date(),
        updatedAt: new Date()
      }
      
      const userResult = await db.collection('users').insertOne(user)
      
      // Create volunteer profile
      const volunteerProfile: Omit<VolunteerProfile, '_id'> = {
        userId: userResult.insertedId.toString(),
        firstName,
        lastName,
        userType: volunteerType,
        skills: [],
        interests: [],
        availability: '',
        createdAt: new Date(),
        updatedAt: new Date()
      }
      
      await db.collection('volunteer_profiles').insertOne(volunteerProfile)
      
      // Generate token
      const token = generateToken(userResult.insertedId.toString(), email, 'volunteer')
      
      return NextResponse.json({
        success: true,
        token,
        user: {
          id: userResult.insertedId.toString(),
          email,
          name: user.name,
          role: 'volunteer'
        }
      })
      
    } else if (userType === 'ngo') {
      // Handle NGO signup
      const { 
        ngoName, 
        officialEmail, 
        password, 
        contactPersonName, 
        phoneNumber,
        registrationNumber,
        category,
        address,
        website
      } = userData
      
      const hashedPassword = await hashPassword(password)
      
      // Create user
      const user: Omit<User, '_id'> = {
        email: officialEmail,
        password: hashedPassword,
        role: 'ngo',
        name: ngoName,
        phone: phoneNumber,
        createdAt: new Date(),
        updatedAt: new Date()
      }
      
      const userResult = await db.collection('users').insertOne(user)
      
      // Create NGO profile
      const ngoProfile: Omit<NGOProfile, '_id'> = {
        userId: userResult.insertedId.toString(),
        ngoName,
        contactPersonName,
        registrationNumber,
        category,
        address,
        website,
        verificationStatus: 'pending',
        documents: {},
        createdAt: new Date(),
        updatedAt: new Date()
      }
      
      await db.collection('ngo_profiles').insertOne(ngoProfile)
      
      // Generate token
      const token = generateToken(userResult.insertedId.toString(), officialEmail, 'ngo')
      
      return NextResponse.json({
        success: true,
        token,
        user: {
          id: userResult.insertedId.toString(),
          email: officialEmail,
          name: ngoName,
          role: 'ngo',
          phone: phoneNumber,
          contactPerson: contactPersonName,
          registrationNumber,
          category,
          address,
          website,
          verificationStatus: 'pending'
        }
      })
    }
    
    return NextResponse.json(
      { error: 'Invalid user type' },
      { status: 400 }
    )
    
  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}