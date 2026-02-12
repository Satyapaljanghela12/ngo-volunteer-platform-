'use client'

import { useState, useEffect } from 'react'
import { Building2, Mail, Phone, MapPin, Globe, FileText, Upload, Save, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

type ToastType = 'success' | 'error' | 'info'

interface Toast {
  id: number
  type: ToastType
  message: string
}

export default function NGOProfile() {
  const [toasts, setToasts] = useState<Toast[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [currentUser, setCurrentUser] = useState<any>(null)
  
  const [profileData, setProfileData] = useState({
    ngoName: '',
    email: '',
    phone: '',
    contactPerson: '',
    registrationNumber: '',
    category: '',
    address: '',
    website: '',
    socialMedia: '',
    description: '',
    established: '',
    teamSize: '',
    verificationStatus: 'Pending'
  })

  const [editData, setEditData] = useState(profileData)
  const [stats, setStats] = useState({
    totalOpportunities: 0,
    activeVolunteers: 0,
    memberSince: ''
  })

  useEffect(() => {
    const userStr = localStorage.getItem('user')
    if (userStr) {
      const user = JSON.parse(userStr)
      setCurrentUser(user)
      
      // Load profile data from user object
      setProfileData({
        ngoName: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        contactPerson: user.contactPerson || '',
        registrationNumber: user.registrationNumber || '',
        category: user.category || '',
        address: user.address || '',
        website: user.website || '',
        socialMedia: user.socialMedia || '',
        description: user.description || '',
        established: user.established || '',
        teamSize: user.teamSize || '',
        verificationStatus: user.verificationStatus || 'Pending'
      })
      
      setEditData({
        ngoName: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        contactPerson: user.contactPerson || '',
        registrationNumber: user.registrationNumber || '',
        category: user.category || '',
        address: user.address || '',
        website: user.website || '',
        socialMedia: user.socialMedia || '',
        description: user.description || '',
        established: user.established || '',
        teamSize: user.teamSize || '',
        verificationStatus: user.verificationStatus || 'Pending'
      })

      fetchStats(user.id)
      setLoading(false)
    }
  }, [])

  const fetchStats = async (ngoId: string) => {
    try {
      // Fetch opportunities
      const oppResponse = await fetch(`/api/opportunities?ngoId=${ngoId}`)
      const oppData = await oppResponse.json()
      const opportunities = oppData.success ? oppData.opportunities : []

      // Fetch accepted volunteers
      const appResponse = await fetch(`/api/applications?ngoId=${ngoId}&status=accepted`)
      const appData = await appResponse.json()
      const applications = appData.success ? appData.applications : []
      
      const uniqueVolunteers = new Set(applications.map((app: any) => app.volunteerId)).size

      setStats({
        totalOpportunities: opportunities.length,
        activeVolunteers: uniqueVolunteers,
        memberSince: currentUser?.createdAt ? new Date(currentUser.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Recently'
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const showToast = (type: ToastType, message: string) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, type, message }])
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id))
    }, 4000)
  }

  const handleEdit = () => {
    setIsEditing(true)
    setEditData(profileData)
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditData(profileData)
  }

  const handleSave = () => {
    // Update localStorage
    if (currentUser) {
      const updatedUser = {
        ...currentUser,
        name: editData.ngoName,
        email: editData.email,
        phone: editData.phone,
        contactPerson: editData.contactPerson,
        category: editData.category,
        address: editData.address,
        website: editData.website,
        socialMedia: editData.socialMedia,
        description: editData.description,
        established: editData.established,
        teamSize: editData.teamSize
      }
      localStorage.setItem('user', JSON.stringify(updatedUser))
      setCurrentUser(updatedUser)
    }
    
    setProfileData(editData)
    setIsEditing(false)
    showToast('success', 'Profile updated successfully!')
  }

  const handleInputChange = (field: string, value: string) => {
    setEditData(prev => ({ ...prev, [field]: value }))
  }

  const handleDocumentUpload = (docType: string) => {
    showToast('info', `${docType} uploaded successfully`)
  }

  return (
    <>
      {loading ? (
        <div className="p-6">
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <p className="text-gray-500">Loading profile...</p>
          </div>
        </div>
      ) : (
        <div className="p-6">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">NGO Profile</h1>
            <p className="text-gray-600">Manage your organization information</p>
          </div>
          {!isEditing ? (
            <button
              onClick={handleEdit}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
            >
              Edit Profile
            </button>
          ) : (
            <div className="flex space-x-3">
              <button
                onClick={handleCancel}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium flex items-center space-x-2"
              >
                <Save className="h-4 w-4" />
                <span>Save Changes</span>
              </button>
            </div>
          )}
        </div>

        {/* Verification Status Banner */}
        {profileData.verificationStatus === 'Verified' ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-center space-x-3">
            <CheckCircle className="h-6 w-6 text-green-600" />
            <div>
              <h3 className="font-semibold text-green-900">Verified Organization</h3>
              <p className="text-sm text-green-700">Your NGO has been verified and approved</p>
            </div>
          </div>
        ) : (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6 flex items-center space-x-3">
            <AlertCircle className="h-6 w-6 text-yellow-600" />
            <div>
              <h3 className="font-semibold text-yellow-900">Verification Pending</h3>
              <p className="text-sm text-yellow-700">Your NGO verification is in progress</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Profile Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Basic Information</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Building2 className="h-4 w-4 inline mr-2" />
                    NGO Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.ngoName}
                      onChange={(e) => handleInputChange('ngoName', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-900">{profileData.ngoName}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Mail className="h-4 w-4 inline mr-2" />
                      Email
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={editData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    ) : (
                      <p className="text-gray-900">{profileData.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Phone className="h-4 w-4 inline mr-2" />
                      Phone
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={editData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    ) : (
                      <p className="text-gray-900">{profileData.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Person
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.contactPerson}
                      onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-900">{profileData.contactPerson}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="h-4 w-4 inline mr-2" />
                    Address
                  </label>
                  {isEditing ? (
                    <textarea
                      value={editData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      rows={2}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-900">{profileData.address}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  {isEditing ? (
                    <textarea
                      value={editData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-900">{profileData.description}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Organization Details */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Organization Details</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FileText className="h-4 w-4 inline mr-2" />
                    Registration Number
                  </label>
                  <p className="text-gray-900">{profileData.registrationNumber}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  {isEditing ? (
                    <select
                      value={editData.category}
                      onChange={(e) => handleInputChange('category', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option>Environment</option>
                      <option>Education</option>
                      <option>Healthcare</option>
                      <option>Animal Welfare</option>
                      <option>Community Development</option>
                      <option>Disaster Relief</option>
                    </select>
                  ) : (
                    <p className="text-gray-900">{profileData.category}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Established Year
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.established}
                      onChange={(e) => handleInputChange('established', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-900">{profileData.established}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Team Size
                  </label>
                  {isEditing ? (
                    <select
                      value={editData.teamSize}
                      onChange={(e) => handleInputChange('teamSize', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option>1-10</option>
                      <option>10-50</option>
                      <option>50-100</option>
                      <option>100-500</option>
                      <option>500+</option>
                    </select>
                  ) : (
                    <p className="text-gray-900">{profileData.teamSize}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Globe className="h-4 w-4 inline mr-2" />
                    Website
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.website}
                      onChange={(e) => handleInputChange('website', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-900">{profileData.website}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Social Media
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.socialMedia}
                      onChange={(e) => handleInputChange('socialMedia', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-900">{profileData.socialMedia}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Documents Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Documents</h2>
              
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">Registration Certificate</h3>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Verified</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Uploaded on Jan 15, 2024</p>
                  <button
                    onClick={() => handleDocumentUpload('Registration Certificate')}
                    className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm flex items-center justify-center space-x-2"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Re-upload</span>
                  </button>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">ID Proof</h3>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Verified</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Uploaded on Jan 15, 2024</p>
                  <button
                    onClick={() => handleDocumentUpload('ID Proof')}
                    className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm flex items-center justify-center space-x-2"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Re-upload</span>
                  </button>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">Tax Exemption Certificate</h3>
                    <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">Optional</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Not uploaded</p>
                  <button
                    onClick={() => handleDocumentUpload('Tax Exemption Certificate')}
                    className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm flex items-center justify-center space-x-2"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Upload</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Profile Stats</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Profile Completeness</span>
                  <span className="font-bold text-green-600">95%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '95%' }}></div>
                </div>
                
                <div className="pt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Opportunities</span>
                    <span className="font-medium">{stats.totalOpportunities}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Active Volunteers</span>
                    <span className="font-medium">{stats.activeVolunteers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Member Since</span>
                    <span className="font-medium">{stats.memberSince}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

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
    </>
  )
}
