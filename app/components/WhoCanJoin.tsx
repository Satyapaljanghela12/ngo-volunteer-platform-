import Link from 'next/link'
import { GraduationCap, Briefcase, Users, Building } from 'lucide-react'

export default function WhoCanJoin() {
  const groups = [
    {
      icon: GraduationCap,
      title: 'Students',
      description: 'Gain real-world experience while making a positive impact in your community',
      color: 'bg-blue-100 text-blue-700'
    },
    {
      icon: Briefcase,
      title: 'Professionals',
      description: 'Use your skills and expertise to support causes you care about',
      color: 'bg-green-100 text-green-700'
    },
    {
      icon: Users,
      title: 'Families',
      description: 'Volunteer together and teach children the value of giving back',
      color: 'bg-purple-100 text-purple-700'
    },
    {
      icon: Building,
      title: 'Corporates (CSR)',
      description: 'Fulfill corporate social responsibility while engaging your team',
      color: 'bg-orange-100 text-orange-700'
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Who Can Join?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            VolConnect welcomes everyone who wants to make a difference. 
            Whether you're an individual or organization, there's a place for you here.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {groups.map((group, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${group.color}`}>
                <group.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {group.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {group.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 mb-6">
            Ready to start your volunteering journey?
          </p>
          <Link href="/signup" className="bg-primary-700 text-white px-8 py-3 rounded-lg hover:bg-primary-800 font-medium text-lg">
            Join Our Community
          </Link>
        </div>
      </div>
    </section>
  )
}