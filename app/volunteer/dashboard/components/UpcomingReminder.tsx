'use client'

import { useState, useEffect } from 'react'
import { Calendar, MapPin, Clock, Users } from 'lucide-react'

export default function UpcomingReminder() {
  const [loading, setLoading] = useState(true)
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [upcomingEvent, setUpcomingEvent] = useState<any>(null)

  useEffect(() => {
    const userStr = localStorage.getItem('user')
    if (userStr) {
      const user = JSON.parse(userStr)
      setCurrentUser(user)
      fetchUpcomingEvent(user.id)
    }
  }, [])

  const fetchUpcomingEvent = async (volunteerId: string) => {
    try {
      // Fetch accepted applications
      const appResponse = await fetch(`/api/applications?volunteerId=${volunteerId}&status=accepted`)
      const appData = await appResponse.json()
      
      if (appData.success && appData.applications.length > 0) {
        // Get the first accepted application
        const application = appData.applications[0]
        
        // Fetch the opportunity details
        const oppResponse = await fetch(`/api/opportunities?opportunityId=${application.opportunityId}`)
        const oppData = await oppResponse.json()
        
        if (oppData.success && oppData.opportunities.length > 0) {
          const opportunity = oppData.opportunities[0]
          
          // Calculate days left
          const startDate = new Date(opportunity.startDate)
          const now = new Date()
          const daysLeft = Math.ceil((startDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
          
          setUpcomingEvent({
            title: opportunity.title,
            ngo: application.ngoName,
            date: startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            time: opportunity.time || 'TBD',
            location: opportunity.location,
            daysLeft: daysLeft > 0 ? daysLeft : 0,
            volunteers: opportunity.volunteersApplied || 0,
            maxVolunteers: opportunity.volunteersNeeded || 0
          })
        }
      }
    } catch (error) {
      console.error('Error fetching upcoming event:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl shadow-sm p-6 text-white">
        <p className="text-center">Loading upcoming events...</p>
      </div>
    )
  }

  if (!upcomingEvent) {
    return (
      <div className="bg-gradient-to-r from-gray-400 to-gray-500 rounded-xl shadow-sm p-6 text-white">
        <div className="flex items-center space-x-2 mb-4">
          <Calendar className="h-5 w-5" />
          <h2 className="text-lg font-bold">Upcoming Event</h2>
        </div>
        <div className="text-center py-8">
          <p className="text-white/90 mb-2">No upcoming events</p>
          <p className="text-sm text-white/70">Apply to opportunities to see your next event here</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl shadow-sm p-6 text-white">
      <div className="flex items-center space-x-2 mb-4">
        <Calendar className="h-5 w-5" />
        <h2 className="text-lg font-bold">Upcoming Event</h2>
      </div>
      
      <div className="mb-4">
        <h3 className="font-semibold text-lg mb-1">{upcomingEvent.title}</h3>
        <p className="text-primary-100 text-sm">{upcomingEvent.ngo}</p>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center space-x-2 text-sm">
          <Clock className="h-4 w-4" />
          <span>{upcomingEvent.date} • {upcomingEvent.time}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm">
          <MapPin className="h-4 w-4" />
          <span>{upcomingEvent.location}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm">
          <Users className="h-4 w-4" />
          <span>{upcomingEvent.volunteers}/{upcomingEvent.maxVolunteers} volunteers</span>
        </div>
      </div>
      
      {upcomingEvent.daysLeft > 0 && (
        <div className="bg-white/20 rounded-lg p-3 mb-4">
          <p className="text-center font-medium">
            Your next event starts in <span className="text-xl font-bold">{upcomingEvent.daysLeft} {upcomingEvent.daysLeft === 1 ? 'day' : 'days'}</span>
          </p>
        </div>
      )}
      
      {upcomingEvent.daysLeft === 0 && (
        <div className="bg-white/20 rounded-lg p-3 mb-4">
          <p className="text-center font-medium text-xl">
            🎉 Event is <span className="font-bold">Today!</span>
          </p>
        </div>
      )}
    </div>
  )
}