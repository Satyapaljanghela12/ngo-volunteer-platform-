'use client'

import { useState } from 'react'
import { X, Plus, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

type ToastType = 'success' | 'error' | 'info'

interface Toast {
  id: number
  type: ToastType
  message: string
}

export default function PostOpportunity() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    locationType: 'city',
    duration: 'short-term',
    volunteersNeeded: '',
    startDate: '',
    endDate: ''
  })

  const [skills, setSkills] = useState<string[]>([])
  const [newSkill, setNewSkill] = useState('')
  const [perks, setPerks] = useState<string[]>([])
  const [toasts, setToasts] = useState<Toast[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const categories = [
    'Education',
    'Health',
    'Environment',
    'Poverty Alleviation',
    'Women Empowerment',
    'Child Welfare',
    'Elderly Care',
    'Disaster Relief',
    'Animal Welfare',
    'Other'
  ]

  const perkOptions = [
    'Certificate of Completion',
    'Recommendation Letter',
    'Skill Development',
    'Networking Opportunities',
    'Meals Provided',
    'Transportation Provided'
  ]

  const showToast = (type: ToastType, message: string) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, type, message }])
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id))
    }, 4000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()])
      setNewSkill('')
    }
  }

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove))
  }

  const togglePerk = (perk: string) => {
    if (perks.includes(perk)) {
      setPerks(perks.filter(p => p !== perk))
    } else {
      setPerks([...perks, perk])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Get current NGO user
      const userStr = localStorage.getItem('user')
      if (!userStr) {
        showToast('error', 'Please log in to post opportunities')
        setIsSubmitting(false)
        return
      }

      const currentUser = JSON.parse(userStr)
      
      const opportunityData = {
        ngoId: currentUser.id,
        ngoName: currentUser.name,
        ngoEmail: currentUser.email,
        title: formData.title,
        description: formData.description,
        category: formData.category,
        skillsRequired: skills,
        location: formData.location,
        locationType: formData.locationType,
        duration: formData.duration,
        volunteersNeeded: parseInt(formData.volunteersNeeded),
        perks: perks,
        startDate: formData.startDate,
        endDate: formData.endDate,
        status: 'active'
      }

      const response = await fetch('/api/opportunities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(opportunityData)
      })

      const data = await response.json()

      if (data.success) {
        showToast('success', 'Opportunity posted successfully! Volunteers can now see and apply.')
        
        // Reset form
        setFormData({
          title: '',
          description: '',
          category: '',
          location: '',
          locationType: 'city',
          duration: 'short-term',
          volunteersNeeded: '',
          startDate: '',
          endDate: ''
        })
        setSkills([])
        setPerks([])
      } else {
        showToast('error', data.error || 'Failed to post opportunity')
      }
    } catch (error) {
      console.error('Error posting opportunity:', error)
      showToast('error', 'Failed to post opportunity. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSaveDraft = async () => {
    setIsSubmitting(true)

    try {
      const userStr = localStorage.getItem('user')
      if (!userStr) {
        showToast('error', 'Please log in to save drafts')
        setIsSubmitting(false)
        return
      }

      const currentUser = JSON.parse(userStr)
      
      const opportunityData = {
        ngoId: currentUser.id,
        ngoName: currentUser.name,
        ngoEmail: currentUser.email,
        title: formData.title || 'Untitled Draft',
        description: formData.description || '',
        category: formData.category || 'Other',
        skillsRequired: skills,
        location: formData.location || 'TBD',
        locationType: formData.locationType,
        duration: formData.duration,
        volunteersNeeded: parseInt(formData.volunteersNeeded) || 1,
        perks: perks,
        startDate: formData.startDate || new Date().toISOString().split('T')[0],
        endDate: formData.endDate || new Date().toISOString().split('T')[0],
        status: 'draft'
      }

      const response = await fetch('/api/opportunities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(opportunityData)
      })

      const data = await response.json()

      if (data.success) {
        showToast('success', 'Draft saved successfully!')
      } else {
        showToast('error', data.error || 'Failed to save draft')
      }
    } catch (error) {
      console.error('Error saving draft:', error)
      showToast('error', 'Failed to save draft. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Post New Opportunity</h1>
          <p className="text-gray-600">Create a volunteering opportunity for your organization</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-8">
          <div className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Opportunity Title *
              </label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="e.g., Beach Cleanup Drive"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                name="description"
                required
                value={formData.description}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Describe the opportunity, responsibilities, and impact..."
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cause Category *
              </label>
              <select
                name="category"
                required
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Skills Required */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Skills Required
              </label>
              <div className="flex space-x-2 mb-3">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Add a skill and press Enter"
                />
                <button
                  type="button"
                  onClick={addSkill}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center space-x-1"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="text-green-600 hover:text-green-800"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location Type *
                </label>
                <select
                  name="locationType"
                  value={formData.locationType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="city">City/Physical</option>
                  <option value="remote">Remote</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location *
                </label>
                <input
                  type="text"
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder={formData.locationType === 'remote' ? 'Online/Remote' : 'City name'}
                />
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Duration Type *
              </label>
              <select
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="short-term">Short-term (1-4 weeks)</option>
                <option value="long-term">Long-term (1+ months)</option>
                <option value="event-based">Event-based (Single day/event)</option>
              </select>
            </div>

            {/* Volunteers Needed */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Volunteers Needed *
              </label>
              <input
                type="number"
                name="volunteersNeeded"
                required
                min="1"
                value={formData.volunteersNeeded}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="e.g., 10"
              />
            </div>

            {/* Perks */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Perks & Benefits
              </label>
              <div className="grid grid-cols-2 gap-3">
                {perkOptions.map((perk) => (
                  <label
                    key={perk}
                    className="flex items-center space-x-2 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                  >
                    <input
                      type="checkbox"
                      checked={perks.includes(perk)}
                      onChange={() => togglePerk(perk)}
                      className="w-4 h-4 text-green-600 focus:ring-green-500"
                    />
                    <span className="text-sm text-gray-700">{perk}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date *
                </label>
                <input
                  type="date"
                  name="startDate"
                  required
                  value={formData.startDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date *
                </label>
                <input
                  type="date"
                  name="endDate"
                  required
                  value={formData.endDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8 flex space-x-4">
            <button
              type="button"
              onClick={handleSaveDraft}
              disabled={isSubmitting}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Saving...' : 'Save as Draft'}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Posting...' : 'Post Opportunity'}
            </button>
          </div>
        </form>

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
      </div>
    </div>
  )
}