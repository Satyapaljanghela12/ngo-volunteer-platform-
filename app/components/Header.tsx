import Link from 'next/link'
import { Heart } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-primary-700 p-2 rounded-lg">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">VolConnect</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <Link href="/login" className="text-gray-700 hover:text-primary-700 font-medium">
              Sign In
            </Link>
            <Link href="/signup" className="bg-primary-700 text-white px-4 py-2 rounded-lg hover:bg-primary-800 font-medium">
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}