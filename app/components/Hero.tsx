import Link from 'next/link'
import { Users, Building2, Zap, Heart } from 'lucide-react'

export default function Hero() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 leading-tight">
              Make a Difference.
              <br />
              <span className="text-primary-700">Find Your Purpose.</span>
            </h1>
            <p className="text-xl text-gray-600 mt-6 leading-relaxed">
              Connect with NGOs doing meaningful work. Volunteer your time, skills, and passion to create real impact in your community.
            </p>
            <div className="flex space-x-4 mt-8">
              <Link href="/signup" className="bg-primary-700 text-white px-6 py-3 rounded-lg hover:bg-primary-800 font-medium">
                Explore Opportunities
              </Link>
              <Link href="/login" className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 font-medium">
                Sign In
              </Link>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-xl text-center">
              <div className="bg-primary-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-primary-700" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Join Volunteers</h3>
              <p className="text-gray-600 text-sm">Thousands making a difference</p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl text-center">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="h-6 w-6 text-green-700" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Partner NGOs</h3>
              <p className="text-gray-600 text-sm">Verified organizations</p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-6 w-6 text-blue-700" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Quick Matching</h3>
              <p className="text-gray-600 text-sm">Find perfect fit fast</p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl text-center">
              <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-6 w-6 text-red-700" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Track Impact</h3>
              <p className="text-gray-600 text-sm">See your contributions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}