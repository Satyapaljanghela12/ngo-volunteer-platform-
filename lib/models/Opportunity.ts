export interface Opportunity {
  _id?: string
  ngoId: string
  title: string
  description: string
  category: string
  skillsRequired: string[]
  location: string
  locationType: 'city' | 'remote'
  duration: 'short-term' | 'long-term' | 'event-based'
  volunteersNeeded: number
  volunteersAccepted: number
  perks: string[]
  startDate: Date
  endDate: Date
  status: 'open' | 'closed' | 'completed'
  createdAt: Date
  updatedAt: Date
}

export interface Application {
  _id?: string
  opportunityId: string
  volunteerId: string
  message: string
  resumeLink?: string
  status: 'pending' | 'accepted' | 'rejected'
  appliedAt: Date
  updatedAt: Date
}

export interface VolunteerWork {
  _id?: string
  opportunityId: string
  volunteerId: string
  ngoId: string
  hoursLogged: number
  status: 'ongoing' | 'completed'
  feedback?: string
  rating?: number
  startedAt: Date
  completedAt?: Date
}

export interface Certificate {
  _id?: string
  volunteerId: string
  ngoId: string
  opportunityId: string
  volunteerName: string
  ngoName: string
  opportunityTitle: string
  duration: string
  hoursCompleted: number
  issuedAt: Date
  certificateUrl?: string
}

export interface Message {
  _id?: string
  senderId: string
  receiverId: string
  conversationId: string
  message: string
  read: boolean
  sentAt: Date
}

export interface Review {
  _id?: string
  reviewerId: string
  revieweeId: string
  opportunityId: string
  rating: number
  feedback: string
  createdAt: Date
}