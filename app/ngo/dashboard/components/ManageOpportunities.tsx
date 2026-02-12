'use client'

import { useState, useEffect } from 'react'
import { MapPin, Users, Calendar, MoreVertical, Edit, Trash2 } from 'lucide-react'

interface ManageOpportunitiesProps {
  setActiveSection: (section: string) => void
}

export default function ManageOpportunities({ setActiveSection }: ManageOpportunitiesProps) {
  const [opportunities, setOpportunities] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [currentUser, setCurrentUser] = useState<any>(null)

  useEffect(() => {
    const userStr = localStorage.getItem('user')
    if (userStr) {
      const user = JSON.parse(userStr)
      setCurrentUser(user)
      fetchOpportunities(user.id)
    }
  }, [])

  const fetchOpportunities = async (ngoId: string) => {
    try {
      const response = await fetch(`/api/opportunities?ngoId=${ngoId}`)
      const data = await response.json()
      
      if (data.success) {
        setOpportunities(data.opportunities)
      }
    } catch (error) {
      console.error('Error fetching opportunities:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Opportunities</h1>
        <p className="text-gray-600">Manage your posted volunteering opportunities</p>
      </div>

      <div className="grid gap-6">
        {loading ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <p className="text-gray-500">Loading opportunities...</p>
          </div>
        ) : opportunities.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <p className="text-gray-500">No opportunities posted yet</p>
            <p className="text-sm text-gray-400 mt-2">Click "Post Opportunity" to create your first opportunity</p>
          </div>
        ) : (
          opportunities.map((opp) => (
            <div key={opp._id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{opp.title}</h3>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      ACTIVE
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{opp.category}</p>
                  
                  <div className="flex items-center space-x-6 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{opp.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(opp.startDate)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{opp.volunteersApplied || 0} applications</span>
                    </div>
                  </div>
                </div>
                
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <MoreVertical className="h-5 w-5 text-gray-600" />
                </button>
              </div>

              <div className="flex space-x-3">
                <button 
                  onClick={() => setActiveSection('applications')}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                >
                  View Applications ({opp.volunteersApplied || 0})
                </button>
                <button 
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium flex items-center space-x-2"
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}