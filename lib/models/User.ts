export interface User {
  _id?: string
  email: string
  password: string
  role: 'volunteer' | 'ngo' | 'admin'
  name: string
  phone?: string
  location?: string
  createdAt: Date
  updatedAt: Date
}

export interface VolunteerProfile {
  _id?: string
  userId: string
  firstName: string
  lastName: string
  userType: string
  skills: string[]
  interests: string[]
  availability: string
  createdAt: Date
  updatedAt: Date
}

export interface NGOProfile {
  _id?: string
  userId: string
  ngoName: string
  contactPersonName: string
  registrationNumber: string
  category: string
  address: string
  website?: string
  verificationStatus: 'pending' | 'verified' | 'rejected'
  documents: {
    registrationCertificate?: string
    idProof?: string
  }
  createdAt: Date
  updatedAt: Date
}