'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, FileText } from 'lucide-react'

interface VolunteerManagementProps {
  setActiveSection?: (section: string) => void
}

export default function VolunteerManagement({ setActiveSection }: VolunteerManagementProps = {}) {
  const [volunteers, setVolunteers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [currentUser, setCurrentUser] = useState<any>(null)

  useEffect(() => {
    const userStr = localStorage.getItem('user')
    if (userStr) {
      const user = JSON.parse(userStr)
      setCurrentUser(user)
      fetchAcceptedVolunteers(user.id)
    }
  }, [])

  const fetchAcceptedVolunteers = async (ngoId: string) => {
    try {
      const response = await fetch(`/api/applications?ngoId=${ngoId}&status=accepted`)
      const data = await response.json()
      
      if (data.success) {
        setVolunteers(data.applications)
      }
    } catch (error) {
      console.error('Error fetching volunteers:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleMessage = async (volunteer: any) => {
    if (!currentUser) return

    try {
      const response = await fetch('/api/conversations/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user1Id: currentUser.id,
          user1Name: currentUser.name,
          user1Type: 'ngo',
          user2Id: volunteer.volunteerId,
          user2Name: volunteer.volunteerName,
          user2Type: 'volunteer'
        })
      })

      const data = await response.json()
      
      if (data.success) {
        localStorage.setItem('openConversation', data.conversation.conversationId)
        
        if (setActiveSection) {
          setActiveSection('messages')
        }
      }
    } catch (error) {
      console.error('Error creating conversation:', error)
    }
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Volunteer Management</h1>
        <p className="text-gray-600">Track and manage your accepted volunteers</p>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <p className="text-gray-500">Loading volunteers...</p>
        </div>
      ) : volunteers.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <p className="text-gray-500">No accepted volunteers yet</p>
          <p className="text-sm text-gray-400 mt-2">Accepted volunteers will appear here</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 font-medium text-gray-700">Volunteer</th>
                <th className="text-left py-4 px-6 font-medium text-gray-700">Email</th>
                <th className="text-left py-4 px-6 font-medium text-gray-700">Skills</th>
                <th className="text-left py-4 px-6 font-medium text-gray-700">Opportunity</th>
                <th className="text-left py-4 px-6 font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {volunteers.map((volunteer) => (
                <tr key={volunteer._id} className="border-t border-gray-100">
                  <td className="py-4 px-6 font-medium text-gray-900">{volunteer.volunteerName}</td>
                  <td className="py-4 px-6 text-gray-600">{volunteer.volunteerEmail}</td>
                  <td className="py-4 px-6">
                    <div className="flex flex-wrap gap-1">
                      {volunteer.volunteerSkills && volunteer.volunteerSkills.map((skill: string, index: number) => (
                        <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{volunteer.opportunityTitle}</td>
                  <td className="py-4 px-6">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => handleMessage(volunteer)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                        title="Message Volunteer"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </button>
                      <button 
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="View Details"
                      >
                        <FileText className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}