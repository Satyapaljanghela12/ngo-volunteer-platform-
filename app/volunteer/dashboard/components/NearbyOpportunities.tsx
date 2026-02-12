'use client'

import { useState, useEffect } from 'react'
import { MapPin, Clock, Users, ChevronDown, Search, Bell, User, Calendar } from 'lucide-react'

interface NearbyOpportunitiesProps {
  showAll?: boolean
  onViewAll?: () => void
}

interface Opportunity {
  _id: string
  ngoId: string
  ngoName: string
  title: string
  description: string
  category: string
  skillsRequired: string[]
  location: string
  locationType: string
  duration: string
  volunteersNeeded: number
  volunteersApplied: number
  perks: string[]
  startDate: string
  endDate: string
  status: string
  createdAt: string
}

export default function NearbyOpportunities({ showAll = false, onViewAll }: NearbyOpportunitiesProps) {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [currentUser, setCurrentUser] = useState<any>(null)

  useEffect(() => {
    // Get current user
    const userStr = localStorage.getItem('user')
    if (userStr) {
      setCurrentUser(JSON.parse(userStr))
    }
    
    fetchOpportunities()
  }, [])

  const fetchOpportunities = async () => {
    try {
      const response = await fetch('/api/opportunities?status=active')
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

  const handleApply = async (opportunity: Opportunity) => {
    if (!currentUser) {
      alert('Please log in to apply')
      return
    }

    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          opportunityId: opportunity._id,
          opportunityTitle: opportunity.title,
          volunteerId: currentUser.id,
          volunteerName: currentUser.name,
          volunteerEmail: currentUser.email,
          volunteerSkills: currentUser.skills || [],
          ngoId: opportunity.ngoId,
          ngoName: opportunity.ngoName,
          message: `I am interested in volunteering for ${opportunity.title}. I believe my skills align well with this opportunity.`
        })
      })

      const data = await response.json()

      if (data.success) {
        alert('Application submitted successfully! The NGO will review your profile.')
        // Refresh opportunities to update volunteer count
        fetchOpportunities()
      } else {
        alert(data.error || 'Failed to submit application')
      }
    } catch (error) {
      console.error('Error applying:', error)
      alert('Failed to submit application. Please try again.')
    }
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const filteredOpportunities = opportunities.filter(opp => 
    opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    opp.ngoName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    opp.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const sortedOpportunities = [...filteredOpportunities].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    } else if (sortBy === 'soonest') {
      return new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    }
    return 0
  })

  const displayOpportunities = showAll ? sortedOpportunities : sortedOpportunities.slice(0, 3)

  return (
    <div className="bg-white shadow-sm">
      {/* Top Bar with Welcome and Search - only show on dashboard */}
      {!showAll && currentUser && (
        <div className="border-b px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Welcome Section */}
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-primary-700" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Welcome, {currentUser.name}!</h1>
                <p className="text-sm text-gray-600">Ready to make a difference today?</p>
              </div>
            </div>
            
            {/* Search and Notifications */}
            <div className="flex items-center space-x-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-80 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              
              {/* Notification Bell */}
              <div className="relative">
                <button className="p-2 text-gray-600 hover:text-primary-700 hover:bg-gray-100 rounded-lg">
                  <Bell className="h-6 w-6" />
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    3
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Opportunities Section */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            {showAll ? 'All Opportunities' : 'Nearby Opportunities'}
          </h2>
          <div className="flex items-center space-x-2">
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="newest">Newest</option>
              <option value="soonest">Soonest</option>
            </select>
          </div>
        </div>
        
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading opportunities...</p>
          </div>
        ) : displayOpportunities.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No opportunities available at the moment.</p>
            <p className="text-sm text-gray-400 mt-2">Check back later for new opportunities!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {displayOpportunities.map((opportunity) => (
              <div key={opportunity._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{opportunity.title}</h3>
                      <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                        {opportunity.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{opportunity.ngoName}</p>
                    
                    <p className="text-sm text-gray-700 mb-3 line-clamp-2">{opportunity.description}</p>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(opportunity.startDate)} - {formatDate(opportunity.endDate)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{opportunity.location}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 mb-3">
                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <Users className="h-4 w-4" />
                        <span>{opportunity.volunteersApplied}/{opportunity.volunteersNeeded} volunteers</span>
                      </div>
                      {opportunity.skillsRequired.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {opportunity.skillsRequired.slice(0, 3).map((skill, index) => (
                            <span key={index} className="bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full">
                              {skill}
                            </span>
                          ))}
                          {opportunity.skillsRequired.length > 3 && (
                            <span className="text-xs text-gray-500">+{opportunity.skillsRequired.length - 3} more</span>
                          )}
                        </div>
                      )}
                    </div>

                    {opportunity.perks.length > 0 && (
                      <div className="flex flex-wrap gap-1 text-xs text-gray-600">
                        {opportunity.perks.slice(0, 2).map((perk, index) => (
                          <span key={index} className="bg-gray-100 px-2 py-1 rounded">
                            ✓ {perk}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <button 
                    onClick={() => handleApply(opportunity)}
                    disabled={opportunity.volunteersApplied >= opportunity.volunteersNeeded}
                    className="bg-primary-700 text-white px-4 py-2 rounded-lg hover:bg-primary-800 font-medium ml-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {opportunity.volunteersApplied >= opportunity.volunteersNeeded ? 'Full' : 'Apply'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {!showAll && sortedOpportunities.length > 3 && (
          <div className="text-center mt-4">
            <button 
              onClick={onViewAll}
              className="text-primary-700 hover:text-primary-800 font-medium"
            >
              View All Opportunities →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}