'use client'

import { useState, useEffect } from 'react'
import { Check, X, MessageCircle, FileText, Download, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

type ToastType = 'success' | 'error' | 'info'

interface Toast {
  id: number
  type: ToastType
  message: string
}

interface ApplicationManagementProps {
  setActiveSection?: (section: string) => void
}

export default function ApplicationManagement({ setActiveSection }: ApplicationManagementProps = {}) {
  const [applications, setApplications] = useState<any[]>([])
  const [toasts, setToasts] = useState<Toast[]>([])
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [confirmAction, setConfirmAction] = useState<{ type: 'accept' | 'reject', id: string } | null>(null)
  const [activeTab, setActiveTab] = useState<'pending' | 'accepted' | 'rejected'>('pending')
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

  const fetchApplications = async (ngoId: string) => {
    try {
      const response = await fetch(`/api/applications?ngoId=${ngoId}`)
      const data = await response.json()
      
      if (data.success) {
        setApplications(data.applications)
      }
    } catch (error) {
      console.error('Error fetching applications:', error)
      showToast('error', 'Failed to load applications')
    } finally {
      setLoading(false)
    }
  }

  const showToast = (type: ToastType, message: string) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, type, message }])
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id))
    }, 4000)
  }

  const handleAccept = (applicationId: string) => {
    setConfirmAction({ type: 'accept', id: applicationId })
    setShowConfirmModal(true)
  }

  const handleReject = (applicationId: string) => {
    setConfirmAction({ type: 'reject', id: applicationId })
    setShowConfirmModal(true)
  }

  const confirmActionHandler = async () => {
    if (!confirmAction) return

    const application = applications.find(app => app._id === confirmAction.id)
    
    try {
      const response = await fetch('/api/applications', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applicationId: confirmAction.id,
          status: confirmAction.type === 'accept' ? 'accepted' : 'rejected'
        })
      })

      const data = await response.json()

      if (data.success) {
        // Update local state
        setApplications(applications.map(app => 
          app._id === confirmAction.id 
            ? { ...app, status: confirmAction.type === 'accept' ? 'accepted' : 'rejected' }
            : app
        ))

        if (confirmAction.type === 'accept') {
          showToast('success', `Application accepted! ${application?.volunteerName} has been notified and moved to Volunteer Management.`)
        } else {
          showToast('error', `Application rejected. ${application?.volunteerName} has been notified.`)
        }
      } else {
        showToast('error', data.error || 'Failed to update application')
      }
    } catch (error) {
      console.error('Error updating application:', error)
      showToast('error', 'Failed to update application')
    }

    setShowConfirmModal(false)
    setConfirmAction(null)
  }

  const handleMessage = async (application: any) => {
    // Get current NGO user
    if (!currentUser) {
      showToast('error', 'Please log in to send messages')
      return
    }

    // Validate volunteer data
    if (!application.volunteerId || !application.volunteerName) {
      console.error('Missing volunteer data:', application)
      showToast('error', 'Unable to start conversation - missing volunteer information')
      return
    }
    
    console.log('Creating conversation with:', {
      ngo: { id: currentUser.id, name: currentUser.name },
      volunteer: { id: application.volunteerId, name: application.volunteerName }
    })
    
    // Create a conversation with the volunteer
    try {
      const response = await fetch('/api/conversations/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user1Id: currentUser.id,
          user1Name: currentUser.name,
          user1Type: 'ngo',
          user2Id: application.volunteerId,
          user2Name: application.volunteerName,
          user2Type: 'volunteer'
        })
      })

      const data = await response.json()
      
      if (data.success) {
        console.log('Conversation created:', data.conversation)
        localStorage.setItem('openConversation', data.conversation.conversationId)
        
        if (setActiveSection) {
          setActiveSection('messages')
          showToast('success', `Opening chat with ${application.volunteerName}`)
        } else {
          showToast('info', `Conversation created with ${application.volunteerName}. Go to Messages to chat.`)
        }
      } else {
        console.error('Failed to create conversation:', data)
        showToast('error', data.error || 'Failed to create conversation')
      }
    } catch (error) {
      console.error('Error creating conversation:', error)
      showToast('error', 'Failed to create conversation')
    }
  }

  const handleDownloadResume = (volunteerName: string, volunteerId: string) => {
    const pdfContent = `
      RESUME
      
      Name: ${volunteerName}
      ID: ${volunteerId}
      
      EXPERIENCE
      - 3+ years of volunteer work
      - Multiple community service projects
      - Strong communication skills
      
      EDUCATION
      - Bachelor's Degree
      - Relevant certifications
      
      SKILLS
      - Leadership
      - Teamwork
      - Problem Solving
    `
    
    const blob = new Blob([pdfContent], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${volunteerName.replace(' ', '_')}_Resume.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
    showToast('info', `Resume downloaded for ${volunteerName}`)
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

  const pendingApplications = applications.filter(app => app.status === 'pending')
  const acceptedApplications = applications.filter(app => app.status === 'accepted')
  const rejectedApplications = applications.filter(app => app.status === 'rejected')

  const currentApplications = 
    activeTab === 'pending' ? pendingApplications :
    activeTab === 'accepted' ? acceptedApplications :
    rejectedApplications

  return (
    <>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Application Management</h1>
          <p className="text-gray-600">Review and manage volunteer applications</p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6 border-b border-gray-200">
          <button 
            onClick={() => setActiveTab('pending')}
            className={`px-4 py-2 font-medium ${
              activeTab === 'pending' 
                ? 'text-green-600 border-b-2 border-green-600' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Pending ({pendingApplications.length})
          </button>
          <button 
            onClick={() => setActiveTab('accepted')}
            className={`px-4 py-2 font-medium ${
              activeTab === 'accepted' 
                ? 'text-green-600 border-b-2 border-green-600' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Accepted ({acceptedApplications.length})
          </button>
          <button 
            onClick={() => setActiveTab('rejected')}
            className={`px-4 py-2 font-medium ${
              activeTab === 'rejected' 
                ? 'text-green-600 border-b-2 border-green-600' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Rejected ({rejectedApplications.length})
          </button>
        </div>

        {/* Applications Grid */}
        <div className="grid gap-6">
          {loading ? (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <p className="text-gray-500">Loading applications...</p>
            </div>
          ) : currentApplications.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <p className="text-gray-500">
                {activeTab === 'pending' && 'No pending applications'}
                {activeTab === 'accepted' && 'No accepted applications'}
                {activeTab === 'rejected' && 'No rejected applications'}
              </p>
            </div>
          ) : (
            currentApplications.map((app) => (
              <div key={app._id} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{app.volunteerName}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        app.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        app.status === 'accepted' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {app.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{app.volunteerEmail}</p>
                    <p className="text-sm text-gray-600 mb-3">Applied for: <span className="font-medium">{app.opportunityTitle}</span></p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {app.volunteerSkills && app.volunteerSkills.map((skill: string, index: number) => (
                        <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>

                    {app.message && (
                      <div className="bg-gray-50 p-4 rounded-lg mb-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Application Message:</h4>
                        <p className="text-sm text-gray-700">{app.message}</p>
                      </div>
                    )}

                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <button 
                        onClick={() => handleDownloadResume(app.volunteerName, app.volunteerId)}
                        className="flex items-center space-x-1 text-green-600 hover:text-green-700 font-medium"
                      >
                        <FileText className="h-4 w-4" />
                        <span>View Resume</span>
                        <Download className="h-3 w-3" />
                      </button>
                      <span>•</span>
                      <span>Applied {formatTimeAgo(app.appliedAt)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  {app.status === 'pending' && (
                    <>
                      <button 
                        onClick={() => handleAccept(app._id)}
                        className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium flex items-center justify-center space-x-2"
                      >
                        <Check className="h-4 w-4" />
                        <span>Accept</span>
                      </button>
                      <button 
                        onClick={() => handleReject(app._id)}
                        className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium flex items-center justify-center space-x-2"
                      >
                        <X className="h-4 w-4" />
                        <span>Reject</span>
                      </button>
                    </>
                  )}
                  <button 
                    onClick={() => handleMessage(app)}
                    className={`px-4 py-2 ${app.status === 'pending' ? 'border border-gray-300 text-gray-700 hover:bg-gray-50' : 'flex-1 bg-green-600 text-white hover:bg-green-700'} rounded-lg font-medium flex items-center justify-center space-x-2`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Message</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Toast Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-start space-x-3 px-4 py-3 rounded-lg shadow-lg min-w-[300px] max-w-md animate-slide-in ${
              toast.type === 'success' ? 'bg-green-600 text-white' :
              toast.type === 'error' ? 'bg-red-600 text-white' :
              'bg-blue-600 text-white'
            }`}
          >
            {toast.type === 'success' && <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />}
            {toast.type === 'error' && <XCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />}
            {toast.type === 'info' && <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />}
            <p className="text-sm font-medium flex-1">{toast.message}</p>
          </div>
        ))}
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && confirmAction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4 shadow-2xl">
            <div className="flex items-center justify-center mb-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                confirmAction.type === 'accept' ? 'bg-green-100' : 'bg-red-100'
              }`}>
                {confirmAction.type === 'accept' ? (
                  <Check className="h-6 w-6 text-green-600" />
                ) : (
                  <X className="h-6 w-6 text-red-600" />
                )}
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
              {confirmAction.type === 'accept' ? 'Accept Application?' : 'Reject Application?'}
            </h3>
            
            <p className="text-gray-600 text-center mb-6">
              {confirmAction.type === 'accept' 
                ? 'The volunteer will be notified and moved to Volunteer Management. You can start coordinating with them.'
                : 'The volunteer will be notified about the rejection. This action cannot be undone.'
              }
            </p>

            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowConfirmModal(false)
                  setConfirmAction(null)
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={confirmActionHandler}
                className={`flex-1 px-4 py-2 text-white rounded-lg font-medium ${
                  confirmAction.type === 'accept' 
                    ? 'bg-green-600 hover:bg-green-700' 
                    : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                {confirmAction.type === 'accept' ? 'Accept' : 'Reject'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}