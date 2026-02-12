'use client'

import { useState } from 'react'
import Sidebar from './Sidebar'
import TopWelcomeBar from './TopWelcomeBar'
import NearbyOpportunities from './NearbyOpportunities'
import MyApplications from './MyApplications'
import ChatPreview from './ChatPreview'
import ImpactStats from './ImpactStats'
import UpcomingReminder from './UpcomingReminder'
import ProfileQuickAccess from './ProfileQuickAccess'
import Chat from './Chat'

export default function VolunteerDashboard() {
  const [activeSection, setActiveSection] = useState('dashboard')

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      {/* Main Content - Full Screen */}
      <div className="flex-1">
        {/* Dashboard Content */}
        <div className="h-screen overflow-y-auto">
          {activeSection === 'dashboard' && (
            <div>
              {/* Full Width Nearby Opportunities */}
              <NearbyOpportunities 
                onViewAll={() => setActiveSection('opportunities')}
              />
              
              {/* My Applications below */}
              <MyApplications 
                onViewAll={() => setActiveSection('applications')}
                setActiveSection={setActiveSection}
              />
            </div>
          )}
          
          {activeSection === 'opportunities' && (
            <div className="h-full">
              <NearbyOpportunities showAll={true} />
            </div>
          )}
          
          {activeSection === 'applications' && (
            <div className="h-full">
              <MyApplications showAll={true} setActiveSection={setActiveSection} />
            </div>
          )}
          
          {activeSection === 'upcoming' && (
            <div className="p-6 h-full">
              <UpcomingReminder />
            </div>
          )}
          
          {activeSection === 'chat' && (
            <div className="h-full">
              <Chat />
            </div>
          )}
          
          {activeSection === 'impact' && (
            <div className="p-6 h-full">
              <ImpactStats showAll={true} />
            </div>
          )}
          
          {activeSection === 'profile' && (
            <div className="p-6 h-full">
              <ProfileQuickAccess showAll={true} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}