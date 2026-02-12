'use client'

import { useState } from 'react'
import { User, Edit, Settings, Calendar, X, Plus } from 'lucide-react'

interface ProfileQuickAccessProps {
  showAll?: boolean
}

export default function ProfileQuickAccess({ showAll = false }: ProfileQuickAccessProps) {
  const [activeModal, setActiveModal] = useState<string | null>(null)
  const [profileData, setProfileData] = useState({
    name: 'Sarah Chen',
    email: 'sarah.chen@email.com',
    phone: '+1 (555) 123-4567',
    location: 'Los Angeles, CA',
    joinDate: 'Joined Jan 2024',
    skills: ['Teaching', 'Environmental', 'Communication', 'Organization'],
    availability: 'Weekends & Evenings',
    bio: 'Passionate volunteer with 2+ years of experience in community service and environmental conservation.'
  })

  const [tempSkills, setTempSkills] = useState(profileData.skills)
  const [newSkill, setNewSkill] = useState('')

  const quickActions = [
    {
      icon: Edit,
      label: 'Edit Profile',
      description: 'Update your personal information',
      color: 'bg-blue-100 text-blue-700 hover:bg-blue-200',
      action: () => setActiveModal('editProfile')
    },
    {
      icon: Settings,
      label: 'Update Skills',
      description: 'Add or modify your skills',
      color: 'bg-green-100 text-green-700 hover:bg-green-200',
      action: () => setActiveModal('updateSkills')
    },
    {
      icon: Calendar,
      label: 'Change Availability',
      description: 'Set your available times',
      color: 'bg-purple-100 text-purple-700 hover:bg-purple-200',
      action: () => setActiveModal('changeAvailability')
    }
  ]

  const handleSaveProfile = (updatedData: any) => {
    setProfileData({ ...profileData, ...updatedData })
    setActiveModal(null)
  }

  const handleSaveSkills = () => {
    setProfileData({ ...profileData, skills: tempSkills })
    setActiveModal(null)
  }

  const addSkill = () => {
    if (newSkill.trim() && !tempSkills.includes(newSkill.trim())) {
      setTempSkills([...tempSkills, newSkill.trim()])
      setNewSkill('')
    }
  }

  const removeSkill = (skillToRemove: string) => {
    setTempSkills(tempSkills.filter(skill => skill !== skillToRemove))
  }

  return (
    <>
      <div className="bg-white shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Profile</h2>
          {!showAll && (
            <button className="text-primary-700 hover:text-primary-800 text-sm font-medium">
              View Full Profile
            </button>
          )}
        </div>
        
        {/* Profile Summary */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
            <User className="h-6 w-6 text-primary-700" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{profileData.name}</h3>
            <p className="text-sm text-gray-600">{profileData.location}</p>
            <p className="text-xs text-gray-500">{profileData.joinDate}</p>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="space-y-3">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={action.action}
              className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${action.color}`}
            >
              <action.icon className="h-5 w-5" />
              <div className="text-left">
                <div className="font-medium">{action.label}</div>
                {showAll && (
                  <div className="text-sm opacity-75">{action.description}</div>
                )}
              </div>
            </button>
          ))}
        </div>
        
        {/* Extended Profile Info */}
        {showAll && (
          <div className="border-t pt-6 mt-6 space-y-4">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Contact</h4>
              <p className="text-sm text-gray-600">{profileData.email}</p>
              <p className="text-sm text-gray-600">{profileData.phone}</p>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Bio</h4>
              <p className="text-sm text-gray-600">{profileData.bio}</p>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Skills</h4>
              <div className="flex flex-wrap gap-2">
                {profileData.skills.map((skill, index) => (
                  <span key={index} className="bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Availability</h4>
              <p className="text-sm text-gray-600">{profileData.availability}</p>
            </div>
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      {activeModal === 'editProfile' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Edit Profile</h3>
              <button onClick={() => setActiveModal(null)}>
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            
            <form onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.target as HTMLFormElement)
              handleSaveProfile({
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                location: formData.get('location'),
                bio: formData.get('bio')
              })
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    name="name"
                    type="text"
                    defaultValue={profileData.name}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    name="email"
                    type="email"
                    defaultValue={profileData.email}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    name="phone"
                    type="tel"
                    defaultValue={profileData.phone}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input
                    name="location"
                    type="text"
                    defaultValue={profileData.location}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                  <textarea
                    name="bio"
                    rows={3}
                    defaultValue={profileData.bio}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Update Skills Modal */}
      {activeModal === 'updateSkills' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Update Skills</h3>
              <button onClick={() => setActiveModal(null)}>
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Add New Skill</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Enter skill name"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  />
                  <button
                    onClick={addSkill}
                    className="px-3 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Skills</label>
                <div className="flex flex-wrap gap-2">
                  {tempSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-primary-100 text-primary-800 text-sm px-3 py-1 rounded-full flex items-center space-x-1"
                    >
                      <span>{skill}</span>
                      <button
                        onClick={() => removeSkill(skill)}
                        className="text-primary-600 hover:text-primary-800"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => {
                  setTempSkills(profileData.skills)
                  setActiveModal(null)
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveSkills}
                className="flex-1 px-4 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800"
              >
                Save Skills
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Change Availability Modal */}
      {activeModal === 'changeAvailability' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Change Availability</h3>
              <button onClick={() => setActiveModal(null)}>
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            
            <form onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.target as HTMLFormElement)
              handleSaveProfile({
                availability: formData.get('availability')
              })
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">When are you available?</label>
                  <select
                    name="availability"
                    defaultValue={profileData.availability}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="Weekends Only">Weekends Only</option>
                    <option value="Weekdays Only">Weekdays Only</option>
                    <option value="Weekends & Evenings">Weekends & Evenings</option>
                    <option value="Flexible Schedule">Flexible Schedule</option>
                    <option value="Mornings Only">Mornings Only</option>
                    <option value="Afternoons Only">Afternoons Only</option>
                    <option value="Evenings Only">Evenings Only</option>
                  </select>
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800"
                >
                  Save Availability
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}