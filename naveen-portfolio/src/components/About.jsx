import { useInView } from 'react-intersection-observer'

const skills = [
  { name: 'HTML5' },
  { name: 'CSS3' },
  { name: 'JavaScript' },
  { name: 'React' },
  { name: 'Next.js' },
  { name: 'Three.js' },
  { name: 'Figma' },
  { name: 'Tailwind CSS' },
  { name: 'Framer Motion' },
  { name: 'UI/UX Design' },
]

export default function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  return (
    <section id="about" className="py-24 md:py-32 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid lg:grid-cols-2 gap-16 items-center ${inView ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <div>
            <p className="text-[#00F0FF] text-sm font-semibold tracking-widest uppercase mb-4">
              About Me
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Crafting Digital{' '}
              <span className="gradient-text">Experiences</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              I'm Naveen, a passionate web designer and developer with 5+ years of experience
              creating digital experiences that blend aesthetics with performance. I specialize
              in building websites that not only look stunning but also load fast, rank well on
              search engines, and convert visitors into loyal customers.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <div className="glassmorphism rounded-xl p-4 text-center min-w-[100px]">
                <div className="text-4xl font-extrabold gradient-text">2+</div>
                <div className="text-gray-400 text-sm">Years Exp.</div>
              </div>
              <div className="glassmorphism rounded-xl p-4 text-center min-w-[100px]">
                <div className="text-4xl font-extrabold gradient-text">3+</div>
                <div className="text-gray-400 text-sm">Projects</div>
              </div>
              <div className="glassmorphism rounded-xl p-4 text-center min-w-[100px]">
                <div className="text-4xl font-extrabold gradient-text">3+</div>
                <div className="text-gray-400 text-sm">Clients</div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6">Skills & Technologies</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <span
                  key={skill.name}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all cursor-default transform hover:scale-105 hover:shadow-lg"
                  style={{
                    backgroundColor: 'rgba(0, 240, 255, 0.1)',
                    border: '1px solid rgba(0, 240, 255, 0.3)',
                    color: '#00F0FF',
                    boxShadow: '0 0 15px rgba(0, 240, 255, 0.1)',
                    animationDelay: `${index * 0.05}s`,
                    opacity: inView ? undefined : 0,
                    transform: inView ? undefined : 'translateY(10px)',
                  }}
                >
                  {skill.name}
                </span>
              ))}
            </div>

            <div className="mt-12 glassmorphism rounded-2xl p-6">
              <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Currently Available for Freelance
              </h4>
              <p className="text-gray-400 text-sm">
                Open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
