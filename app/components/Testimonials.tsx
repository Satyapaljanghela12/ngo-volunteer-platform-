import { Star, Quote } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Software Engineer',
      image: '👩‍💻',
      rating: 5,
      text: 'VolConnect helped me find the perfect volunteering opportunity that matched my tech skills. I\'ve been teaching coding to underprivileged kids for 6 months now!'
    },
    {
      name: 'Michael Rodriguez',
      role: 'College Student',
      image: '👨‍🎓',
      rating: 5,
      text: 'As a student, I was looking for meaningful ways to give back. The platform made it so easy to find events that fit my schedule and interests.'
    },
    {
      name: 'Priya Sharma',
      role: 'NGO Director',
      image: '👩‍💼',
      rating: 5,
      text: 'The verification process gave us confidence, and the quality of volunteers we\'ve connected with has been exceptional. Our events are always fully staffed now!'
    },
    {
      name: 'David Thompson',
      role: 'Marketing Manager',
      image: '👨‍💼',
      rating: 5,
      text: 'Our company uses VolConnect for CSR activities. The platform makes it simple to organize team volunteering events and track our impact.'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Community Says
          </h2>
          <p className="text-xl text-gray-600">
            Real stories from volunteers and NGOs making a difference together
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-xl relative">
              <Quote className="h-8 w-8 text-primary-200 mb-4" />
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-6 leading-relaxed text-sm">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center">
                <div className="text-2xl mr-3">
                  {testimonial.image}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-600 text-xs">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}