'use client'

import { useInView } from 'react-intersection-observer'

const About = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section
      ref={ref}
      id="about"
      className="py-32 px-6 relative overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className={`grid md:grid-cols-2 gap-12 items-center ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {/* Profile Image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-64 h-64 md:w-72 md:h-72">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-2xl blur-3xl"></div>
              <img
                src="/software-engineer-portrait.jpeg"
                alt="Nahurira Clintonie"
                className="relative w-full h-full object-cover rounded-2xl shadow-2xl border-2 border-primary/20"
              />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text">
              About Me
            </h2>

            <div className="space-y-4 text-lg text-foreground/85 leading-relaxed">
              <p>
                I'm a Software Engineer with 3+ years of experience in Full Stack Web Development, AI & Machine Learning, DevOps, and Cloud Technologies. I build scalable, intelligent systems with user-centric design.
              </p>
              <p>
                Bachelor of Science in Software Engineering from Makerere University, combining strong foundations in software design, data structures, and AI with practical industry experience.
              </p>
              <p>
                At Pahappa Company Limited, I grew from intern to Junior Developer. Currently at AIBOS Uganda as Web & AI Engineer and Project Management Officer, leading AI projects and mentoring teams.
              </p>
              <p>
                Tech blogging and continuous learning are passions of mine — exploring cloud platforms, DevOps, and emerging AI technologies.
              </p>
            </div>

            <div className="pt-4 space-y-3 glass-effect p-6">
              <p className="text-base">
                <span className="font-semibold text-secondary">Motto:</span> "Embrace Challenges, Drive Innovation."
              </p>
              <p className="text-base">
                <span className="font-semibold text-secondary">Interests:</span> Cloud Technologies, DevOps, Machine Learning, IoT, Healthcare Innovation
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
