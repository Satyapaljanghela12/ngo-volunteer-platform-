import { MapPin, Shield, MessageCircle, Star, Calendar, Users } from 'lucide-react'

export default function Features() {
  const features = [
    {
      icon: MapPin,
      title: "Location-Based Matching",
      description: "Find volunteer opportunities near you with smart location filtering and distance-based recommendations."
    },
    {
      icon: Shield,
      title: "Verified NGOs Only",
      description: "All organizations go through our verification process to ensure legitimacy and trustworthiness."
    },
    {
      icon: MessageCircle,
      title: "Real-Time Chat",
      description: "Connect instantly with NGOs through our built-in messaging system for seamless communication."
    },
    {
      icon: Star,
      title: "Rating System",
      description: "Rate your experience and help build a trusted community of volunteers and organizations."
    },
    {
      icon: Calendar,
      title: "Event Management",
      description: "Easy application process with status tracking and event reminders to keep you organized."
    },
    {
      icon: Users,
      title: "Community Impact",
      description: "Track your volunteer hours and see the collective impact of our community's efforts."
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose VolConnect?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've built the most comprehensive platform to make volunteering accessible, 
            safe, and impactful for everyone involved.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <feature.icon className="h-6 w-6 text-primary-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}