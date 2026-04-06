import { useState } from 'react'
import { ExternalLink, ArrowRight, Maximize2, Globe } from 'lucide-react'

const projects = [
  {
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    title: 'SAVOR',
    subtitle: 'Fine Dining Experience',
    description: 'A modern restaurant website with online reservation system, interactive menu, and 3D food gallery.',
    tech: ['React', 'Tailwind', 'Three.js', 'Node.js'],
    link: '#',
  },
  {
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    title: 'IRONPULSE',
    subtitle: 'Fitness Revolution',
    description: 'Dynamic gym website featuring class schedules, trainer profiles, membership plans, and a 3D exercise model viewer.',
    tech: ['React', 'Tailwind', 'Framer Motion', 'Three.js'],
    link: '#',
  },
  {
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    title: 'URBANMART',
    subtitle: 'Modern Shopping',
    description: 'Full-featured e-commerce platform with product filtering, shopping cart, wishlist, and smooth checkout flow.',
    tech: ['React', 'Context API', 'Tailwind', 'Stripe'],
    link: '#',
  },
]

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#00F0FF] text-sm font-semibold tracking-widest uppercase mb-4">
            Portfolio
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A selection of my recent work showcasing modern design and technical excellence.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative bg-[#0F0F0F] rounded-2xl overflow-hidden border border-white/[0.08] hover:border-[#00F0FF]/30 transition-all duration-500"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative h-56 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/30 to-transparent z-10 transition-opacity duration-300 ${hoveredIndex === index ? 'opacity-80' : 'opacity-60'}`} />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 z-20 flex gap-2">
                  <button className="p-2 rounded-lg bg-[#0A0A0A]/80 backdrop-blur-sm border border-white/10 hover:border-[#00F0FF]/50 transition-colors">
                    <Maximize2 size={14} className="text-white" />
                  </button>
                  <button className="p-2 rounded-lg bg-[#0A0A0A]/80 backdrop-blur-sm border border-white/10 hover:border-[#00F0FF]/50 transition-colors">
                    <Globe size={14} className="text-white" />
                  </button>
                </div>
              </div>

              <div className="relative z-10 p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#B026FF] font-medium">{project.subtitle}</p>
                  </div>
                  <span className="text-4xl font-black text-white/[0.05] group-hover:text-[#00F0FF]/20 transition-colors">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-white/[0.03] border border-white/[0.06] text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#00F0FF] hover:gap-3 transition-all"
                >
                  View Project
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
