'use client'

import { useState } from 'react'
import Sidebar from './Sidebar'
import DashboardOverview from './DashboardOverview'
import PostOpportunity from './PostOpportunity'
import ManageOpportunities from './ManageOpportunities'
import ApplicationManagement from './ApplicationManagement'
import VolunteerManagement from './VolunteerManagement'
import MessagingCenter from './MessagingCenter'
import ImpactAnalytics from './ImpactAnalytics'
import NGOProfile from './NGOProfile'

export default function NGODashboard() {
  const [activeSection, setActiveSection] = useState('overview')

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      {/* Main Content */}
      <div className="flex-1">
        <div className="h-screen overflow-y-auto">
          {activeSection === 'overview' && <DashboardOverview />}
          {activeSection === 'post-opportunity' && <PostOpportunity />}
          {activeSection === 'opportunities' && <ManageOpportunities setActiveSection={setActiveSection} />}
          {activeSection === 'applications' && <ApplicationManagement setActiveSection={setActiveSection} />}
          {activeSection === 'volunteers' && <VolunteerManagement />}
          {activeSection === 'messages' && <MessagingCenter />}
          {activeSection === 'analytics' && <ImpactAnalytics />}
          {activeSection === 'profile' && <NGOProfile />}
        </div>
      </div>
    </div>
  )
}