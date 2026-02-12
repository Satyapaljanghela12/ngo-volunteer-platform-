'use client'

import { useState, useEffect } from 'react'
import { Calendar, Clock, Award, Star } from 'lucide-react'

interface ImpactStatsProps {
  showAll?: boolean
}

export default function ImpactStats({ showAll = false }: ImpactStatsProps) {
  const [loading, setLoading] = useState(true)
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [stats, setStats] = useState({
    eventsJoined: 0,
    totalApplications: 0,
    acceptedApplications: 0,
    pendingApplications: 0
  })

  useEffect(() => {
    const userStr = localStorage.getItem('user')
    if (userStr) {
      const user = JSON.parse(userStr)
      setCurrentUser(user)
      fetchImpactData(user.id)
    }
  }, [])

  const fetchImpactData = async (volunteerId: string) => {
    try {
      const response = await fetch(`/api/applications?volunteerId=${volunteerId}`)
      const data = await response.json()
      
      if (data.success) {
        const applications = data.applications
        const acceptedCount = applications.filter((app: any) => app.status === 'accepted').length
        const pendingCount = applications.filter((app: any) => app.status === 'pending').length

        setStats({
          eventsJoined: acceptedCount,
          totalApplications: applications.length,
          acceptedApplications: acceptedCount,
          pendingApplications: pendingCount
        })
      }
    } catch (error) {
      console.error('Error fetching impact data:', error)
    } finally {
      setLoading(false)
    }
  }

  const statsDisplay = [
    {
      icon: Calendar,
      label: 'Applications',
      value: stats.totalApplications.toString(),
      color: 'bg-blue-100 text-blue-700'
    },
    {
      icon: Clock,
      label: 'Accepted',
      value: stats.acceptedApplications.toString(),
      color: 'bg-green-100 text-green-700'
    },
    {
      icon: Award,
      label: 'Pending',
      value: stats.pendingApplications.toString(),
      color: 'bg-purple-100 text-purple-700'
    },
    {
      icon: Star,
      label: 'Events Joined',
      value: stats.eventsJoined.toString(),
      color: 'bg-yellow-100 text-yellow-700'
    }
  ]

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">My Impact</h2>
      </div>
      
      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Loading stats...</p>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {statsDisplay.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
          
          {/* Motivation Message */}
          {stats.acceptedApplications > 0 && (
            <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mt-4">
              <p className="text-primary-800 text-sm font-medium">
                🎉 Great work! You've been accepted to {stats.acceptedApplications} {stats.acceptedApplications === 1 ? 'opportunity' : 'opportunities'}.
              </p>
            </div>
          )}
          
          {stats.totalApplications === 0 && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mt-4 text-center">
              <p className="text-gray-600 text-sm">
                Start applying to opportunities to track your impact!
              </p>
            </div>
          )}
        </>
      )}
    </div>
  )
}