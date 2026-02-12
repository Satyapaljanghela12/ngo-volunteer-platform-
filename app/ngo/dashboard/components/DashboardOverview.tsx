'use client'

import { useState, useEffect } from 'react'
import { Users, Briefcase, FileText, Clock } from 'lucide-react'

export default function DashboardOverview() {
  const [stats, setStats] = useState({
    totalVolunteers: 0,
    activeOpportunities: 0,
    applicationsReceived: 0,
    pendingApplications: 0
  })
  const [recentApplications, setRecentApplications] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [currentUser, setCurrentUser] = useState<any>(null)

  useEffect(() => {
    const userStr = localStorage.getItem('user')
    if (userStr) {
      const user = JSON.parse(userStr)
      setCurrentUser(user)
      fetchDashboardData(user.id)
    }
  }, [])

  const fetchDashboardData = async (ngoId: string) => {
    try {
      // Fetch opportunities
      const oppResponse = await fetch(`/api/opportunities?ngoId=${ngoId}`)
      const oppData = await oppResponse.json()
      const opportunities = oppData.success ? oppData.opportunities : []

      // Fetch applications
      const appResponse = await fetch(`/api/applications?ngoId=${ngoId}`)
      const appData = await appResponse.json()
      const applications = appData.success ? appData.applications : []

      // Calculate stats
      const acceptedVolunteers = new Set(
        applications.filter((app: any) => app.status === 'accepted').map((app: any) => app.volunteerId)
      ).size

      setStats({
        totalVolunteers: acceptedVolunteers,
        activeOpportunities: opportunities.length,
        applicationsReceived: applications.length,
        pendingApplications: applications.filter((app: any) => app.status === 'pending').length
      })

      // Get recent applications (last 5)
      setRecentApplications(applications.slice(0, 5))
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffMs = now.getTime() - new Date(date).getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 60) return `${diffMins} ${diffMins === 1 ? 'minute' : 'minutes'} ago`
    if (diffHours < 24) return `${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`
    return `${diffDays} ${diffDays === 1 ? 'day' : 'days'} ago`
  }

  const statsDisplay = [
    {
      icon: Users,
      label: 'Accepted Volunteers',
      value: stats.totalVolunteers.toString(),
      change: 'Unique volunteers',
      color: 'bg-blue-100 text-blue-700'
    },
    {
      icon: Briefcase,
      label: 'Posted Opportunities',
      value: stats.activeOpportunities.toString(),
      change: 'Total opportunities',
      color: 'bg-green-100 text-green-700'
    },
    {
      icon: FileText,
      label: 'Total Applications',
      value: stats.applicationsReceived.toString(),
      change: `${stats.pendingApplications} pending review`,
      color: 'bg-purple-100 text-purple-700'
    },
    {
      icon: Clock,
      label: 'Pending Reviews',
      value: stats.pendingApplications.toString(),
      change: 'Awaiting action',
      color: 'bg-orange-100 text-orange-700'
    }
  ]

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your organization.</p>
      </div>

      {/* Stats Grid */}
      {loading ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center mb-8">
          <p className="text-gray-500">Loading dashboard data...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsDisplay.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                <p className="text-xs text-gray-500">{stat.change}</p>
              </div>
            ))}
          </div>

          {/* Recent Applications */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Applications</h2>
            
            {recentApplications.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No applications yet</p>
                <p className="text-sm text-gray-400 mt-1">Applications will appear here when volunteers apply</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentApplications.map((app) => (
                  <div key={app._id} className="border-l-4 border-green-600 pl-4 py-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{app.volunteerName}</p>
                        <p className="text-xs text-gray-600">
                          Applied for <span className="font-medium">{app.opportunityTitle}</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{formatTimeAgo(app.appliedAt)}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        app.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        app.status === 'accepted' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {app.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}