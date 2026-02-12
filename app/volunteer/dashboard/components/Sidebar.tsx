'use client'

import { useRouter } from 'next/navigation'
import { Home, Search, FileText, MessageCircle, Star, Settings, Heart, Calendar, LogOut } from 'lucide-react'

interface SidebarProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

export default function Sidebar({ activeSection, setActiveSection }: SidebarProps) {
  const router = useRouter()

  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'opportunities', icon: Search, label: 'Find Opportunities' },
    { id: 'applications', icon: FileText, label: 'My Applications' },
    { id: 'upcoming', icon: Calendar, label: 'Upcoming Events' },
    { id: 'chat', icon: MessageCircle, label: 'Chat' },
    { id: 'impact', icon: Star, label: 'My Impact' },
    { id: 'profile', icon: Settings, label: 'Profile' },
  ]

  const handleLogout = () => {
    // Clear authentication data
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    
    // Redirect to login page
    router.push('/login')
  }

  return (
    <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform lg:translate-x-0 lg:static lg:inset-0 flex flex-col">
      {/* Logo */}
      <div className="flex items-center space-x-2 p-6 border-b">
        <div className="bg-primary-700 p-2 rounded-lg">
          <Heart className="h-6 w-6 text-white" />
        </div>
        <span className="text-xl font-bold text-gray-900">VolConnect</span>
      </div>
      
      {/* Navigation */}
      <nav className="mt-6 flex-1">
        <div className="px-3">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-colors mb-1 ${
                activeSection === item.id
                  ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Logout Button at Bottom */}
      <div className="p-3 border-t">
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-colors text-red-600 hover:bg-red-50"
        >
          <LogOut className="h-5 w-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  )
}