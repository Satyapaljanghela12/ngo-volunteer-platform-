'use client'

import { useEffect, useState } from 'react'

interface CounterProps {
  end: number
  duration: number
  suffix?: string
}

function AnimatedCounter({ end, duration, suffix = '' }: CounterProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      
      setCount(Math.floor(progress * end))
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration])

  return (
    <span className="text-4xl font-bold text-primary-700">
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export default function ImpactCounter() {
  const stats = [
    {
      number: 15420,
      suffix: '+',
      label: 'Volunteers Connected',
      description: 'Active volunteers making a difference'
    },
    {
      number: 2840,
      suffix: '+',
      label: 'Events Hosted',
      description: 'Successful volunteer events completed'
    },
    {
      number: 450,
      suffix: '+',
      label: 'NGOs Onboard',
      description: 'Verified organizations on our platform'
    },
    {
      number: 89600,
      suffix: '+',
      label: 'Hours of Service',
      description: 'Total volunteer hours contributed'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Growing Impact
          </h2>
          <p className="text-xl text-gray-600">
            Join thousands of volunteers creating real change in communities worldwide
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <AnimatedCounter 
                end={stat.number} 
                duration={2000} 
                suffix={stat.suffix}
              />
              <h3 className="text-xl font-semibold text-gray-900 mt-2 mb-1">
                {stat.label}
              </h3>
              <p className="text-gray-600 text-sm">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}