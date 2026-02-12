import { Shield, Star, AlertTriangle, Lock } from 'lucide-react'

export default function SafetyTrust() {
  const safetyFeatures = [
    {
      icon: Shield,
      title: "NGO Verification",
      description: "Every organization undergoes thorough verification including document checks, registration validation, and background screening."
    },
    {
      icon: Star,
      title: "Ratings & Reviews",
      description: "Transparent rating system where volunteers and NGOs rate each other after every event, building trust through community feedback."
    },
    {
      icon: AlertTriangle,
      title: "Report System",
      description: "Quick and confidential reporting system for any concerns, with dedicated support team for immediate response."
    },
    {
      icon: Lock,
      title: "Secure Login",
      description: "OTP-based authentication and encrypted data protection ensure your personal information stays safe and secure."
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Safety & Trust First
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your safety is our priority. We've built comprehensive security measures 
            to ensure every volunteer experience is safe, verified, and trustworthy.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {safetyFeatures.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <feature.icon className="h-8 w-8 text-green-700" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}