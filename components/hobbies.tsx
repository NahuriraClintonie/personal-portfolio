'use client'

import { useInView } from 'react-intersection-observer'
import { Code, Music, Gamepad2, BookOpen, Coffee, Mountain } from 'lucide-react'

const Hobbies = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  const hobbies = [
    {
      icon: Code,
      title: 'Open Source',
      description: 'Contributing to open source projects and exploring new technologies'
    },
    {
      icon: BookOpen,
      title: 'Tech Blogging',
      description: 'Writing about software engineering, AI, and cloud technologies'
    },
    {
      icon: Mountain,
      title: 'Hiking & Outdoors',
      description: 'Exploring nature and staying active in outdoor adventures'
    },
    {
      icon: Gamepad2,
      title: 'Gaming',
      description: 'Strategic and immersive gaming experiences in my spare time'
    },
    {
      icon: Coffee,
      title: 'Coffee & Conversations',
      description: 'Enjoying good coffee while discussing tech and ideas'
    },
    {
      icon: Music,
      title: 'Music',
      description: 'Listening to diverse music genres for inspiration and relaxation'
    },
  ]

  return (
    <section
      ref={ref}
      id="hobbies"
      className="py-32 px-6 relative overflow-hidden bg-card/30"
    >
      <div className="max-w-6xl mx-auto">
        <div className={`space-y-16 ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text">
              Hobbies & Interests
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Beyond code, I'm passionate about continuous learning, outdoor adventures, and connecting with the tech community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {hobbies.map((hobby, index) => {
              const Icon = hobby.icon
              return (
                <div
                  key={index}
                  className="glass-effect p-8 rounded-xl hover-lift group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{hobby.title}</h3>
                      <p className="text-sm text-muted-foreground">{hobby.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hobbies
