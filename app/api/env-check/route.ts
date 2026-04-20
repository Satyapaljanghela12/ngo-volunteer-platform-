import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  return NextResponse.json({
    mongodbConfigured: !!process.env.MONGODB_URI,
    jwtConfigured: !!process.env.JWT_SECRET,
    nodeEnv: process.env.NODE_ENV,
    mongodbPreview: process.env.MONGODB_URI 
      ? process.env.MONGODB_URI.substring(0, 25) + '...' 
      : 'NOT SET',
    timestamp: new Date().toISOString()
  })
}
