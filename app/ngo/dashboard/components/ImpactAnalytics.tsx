'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, Users, Clock, Award } from 'lucide-react'

export default function ImpactAnalytics() {
  const [loading, setLoading] = useState(true)
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [stats, setStats] = useState({
    totalVolunteers: 0,
    totalApplications: 0,
    totalOpportunities: 0,
    acceptedVolunteers: 0
  })
  const [applicationsByMonth, setApplicationsByMonth] = useState<any[]>([])
  const [opportunitiesByCategory, setOpportunitiesByCategory] = useState<any[]>([])

  useEffect(() => {
    const userStr = localStorage.getItem('user')
    if (userStr) {
      const user = JSON.parse(userStr)
      setCurrentUser(user)
      fetchAnalyticsData(user.id)
    }
  }, [])

  const fetchAnalyticsData = async (ngoId: string) => {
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
      const uniqueVolunteers = new Set(applications.map((app: any) => app.volunteerId)).size
      const acceptedCount = applications.filter((app: any) => app.status === 'accepted').length

      setStats({
        totalVolunteers: uniqueVolunteers,
        totalApplications: applications.length,
        totalOpportunities: opportunities.length,
        acceptedVolunteers: acceptedCount
      })

      // Calculate applications by month (last 6 months)
      const monthlyData = calculateMonthlyApplications(applications)
      setApplicationsByMonth(monthlyData)

      // Calculate opportunities by category
      const categoryData = calculateOpportunitiesByCategory(opportunities)
      setOpportunitiesByCategory(categoryData)

    } catch (error) {
      console.error('Error fetching analytics data:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateMonthlyApplications = (applications: any[]) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const now = new Date()
    const monthlyData = []

    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const monthName = months[date.getMonth()]
      const count = applications.filter((app: any) => {
        const appDate = new Date(app.appliedAt)
        return appDate.getMonth() === date.getMonth() && appDate.getFullYear() === date.getFullYear()
      }).length

      monthlyData.push({ month: monthName, count })
    }

    return monthlyData
  }

  const calculateOpportunitiesByCategory = (opportunities: any[]) => {
    const categoryMap: { [key: string]: number } = {}
    
    opportunities.forEach((opp: any) => {
      const category = opp.category || 'Other'
      categoryMap[category] = (categoryMap[category] || 0) + 1
    })

    const colors = ['bg-blue-500', 'bg-green-500', 'bg-red-500', 'bg-yellow-500', 'bg-purple-500', 'bg-pink-500']
    
    return Object.entries(categoryMap).map(([category, count], index) => ({
      category,
      count,
      color: colors[index % colors.length]
    }))
  }

  const maxApplications = Math.max(...applicationsByMonth.map(m => m.count), 1)
  const maxOpportunities = Math.max(...opportunitiesByCategory.map(c => c.count), 1)

  const statsDisplay = [
    { 
      label: 'Total Volunteers', 
      value: stats.totalVolunteers.toString(), 
      subtext: 'Unique applicants',
      icon: Users, 
      color: 'text-blue-600' 
    },
    { 
      label: 'Total Applications', 
      value: stats.totalApplications.toString(), 
      subtext: 'All time',
      icon: TrendingUp, 
      color: 'text-green-600' 
    },
    { 
      label: 'Opportunities Posted', 
      value: stats.totalOpportunities.toString(), 
      subtext: 'Active listings',
      icon: Award, 
      color: 'text-purple-600' 
    },
    { 
      label: 'Accepted Volunteers', 
      value: stats.acceptedVolunteers.toString(), 
      subtext: 'Currently active',
      icon: Clock, 
      color: 'text-orange-600' 
    }
  ]

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Impact Analytics</h1>
        <p className="text-gray-600">Track your organization's impact and growth</p>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <p className="text-gray-500">Loading analytics...</p>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsDisplay.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                <p className="text-xs text-gray-500">{stat.subtext}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Applications Over Time */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Applications Over Time</h2>
              {applicationsByMonth.length === 0 || applicationsByMonth.every(m => m.count === 0) ? (
                <div className="text-center py-8">
                  <TrendingUp className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No application data yet</p>
                  <p className="text-sm text-gray-400 mt-1">Data will appear as volunteers apply</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {applicationsByMonth.map((data, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">{data.month}</span>
                        <span className="text-sm font-bold text-gray-900">{data.count}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full transition-all"
                          style={{ width: `${(data.count / maxApplications) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Opportunities by Category */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Opportunities by Category</h2>
              {opportunitiesByCategory.length === 0 ? (
                <div className="text-center py-8">
                  <Award className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No opportunities posted yet</p>
                  <p className="text-sm text-gray-400 mt-1">Post opportunities to see category breakdown</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {opportunitiesByCategory.map((data, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">{data.category}</span>
                        <span className="text-sm font-bold text-gray-900">{data.count}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className={`${data.color} h-3 rounded-full transition-all`}
                          style={{ width: `${(data.count / maxOpportunities) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Summary Cards */}
          {stats.totalApplications > 0 && (
            <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Summary</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg">
                  <h3 className="font-bold mb-1">{stats.totalVolunteers} Volunteers</h3>
                  <p className="text-sm opacity-90">Unique applicants reached</p>
                </div>
                <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-lg">
                  <h3 className="font-bold mb-1">{stats.acceptedVolunteers} Accepted</h3>
                  <p className="text-sm opacity-90">
                    {stats.totalApplications > 0 
                      ? `${Math.round((stats.acceptedVolunteers / stats.totalApplications) * 100)}% acceptance rate`
                      : 'No applications yet'
                    }
                  </p>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-lg">
                  <h3 className="font-bold mb-1">{stats.totalOpportunities} Opportunities</h3>
                  <p className="text-sm opacity-90">Active volunteer positions</p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}