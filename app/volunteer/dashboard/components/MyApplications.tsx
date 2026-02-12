'use client'

import { useState, useEffect } from 'react'
import { MessageCircle } from 'lucide-react'

interface MyApplicationsProps {
  showAll?: boolean
  onViewAll?: () => void
  setActiveSection?: (section: string) => void
}

interface Application {
  _id: string
  opportunityTitle: string
  ngoName: string
  ngoId: string
  status: 'pending' | 'accepted' | 'rejected'
  appliedAt: Date
}

export default function MyApplications({ showAll = false, onViewAll, setActiveSection }: MyApplicationsProps) {
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [currentUser, setCurrentUser] = useState<any>(null)

  useEffect(() => {
    const userStr = localStorage.getItem('user')
    if (userStr) {
      const user = JSON.parse(userStr)
      setCurrentUser(user)
      fetchApplications(user.id)
    }
  }, [])

  const fetchApplications = async (volunteerId: string) => {
    try {
      const response = await fetch(`/api/applications?volunteerId=${volunteerId}`)
      const data = await response.json()
      
      if (data.success) {
        setApplications(data.applications)
      }
    } catch (error) {
      console.error('Error fetching applications:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleMessageNGO = async (application: Application) => {
    if (!currentUser) {
      alert('Please log in to send messages')
      return
    }

    try {
      // Create conversation with NGO
      const response = await fetch('/api/conversations/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user1Id: currentUser.id,
          user1Name: currentUser.name,
          user1Type: 'volunteer',
          user2Id: application.ngoId,
          user2Name: application.ngoName,
          user2Type: 'ngo'
        })
      })

      const data = await response.json()
      
      if (data.success) {
        // Store conversation ID to open in chat
        localStorage.setItem('openConversation', data.conversation.conversationId)
        
        // Navigate to chat section
        if (setActiveSection) {
          setActiveSection('chat')
        } else {
          alert(`Conversation created with ${application.ngoName}. Go to Chat to message them.`)
        }
      }
    } catch (error) {
      console.error('Error creating conversation:', error)
      alert('Failed to create conversation')
    }
  }

  const displayApplications = showAll ? applications : applications.slice(0, 4)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return '🟡'
      case 'accepted':
        return '🟢'
      case 'rejected':
        return '🔴'
      default:
        return '⚪'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'accepted':
        return 'bg-green-100 text-green-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div className="bg-white shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          {showAll ? 'All My Applications' : 'My Applications'}
        </h2>
        {!showAll && applications.length > 4 && (
          <button 
            onClick={onViewAll}
            className="text-primary-700 hover:text-primary-800 text-sm font-medium"
          >
            View All
          </button>
        )}
      </div>
      
      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Loading applications...</p>
        </div>
      ) : applications.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No applications yet</p>
          <p className="text-sm text-gray-400 mt-2">Start applying to opportunities!</p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-2 font-medium text-gray-700">Event</th>
                  <th className="text-left py-3 px-2 font-medium text-gray-700">NGO</th>
                  <th className="text-left py-3 px-2 font-medium text-gray-700">Date</th>
                  <th className="text-left py-3 px-2 font-medium text-gray-700">Status</th>
                  <th className="text-left py-3 px-2 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {displayApplications.map((application) => (
                  <tr key={application._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-2 font-medium text-gray-900">{application.opportunityTitle}</td>
                    <td className="py-3 px-2 text-gray-600">{application.ngoName}</td>
                    <td className="py-3 px-2 text-gray-600">{formatDate(application.appliedAt)}</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{getStatusIcon(application.status)}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(application.status)}`}>
                          {application.status}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <button
                        onClick={() => handleMessageNGO(application)}
                        className="flex items-center space-x-1 px-3 py-1.5 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                        title="Message NGO"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Message</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {!showAll && applications.length > 4 && (
            <div className="text-center mt-4">
              <button 
                onClick={onViewAll}
                className="text-primary-700 hover:text-primary-800 font-medium"
              >
                View All Applications →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}