import { useState } from 'react'
import { Briefcase, User, Target, Wand2, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Briefcase,
    number: '01',
    title: 'Business Websites',
    description: 'Professional, SEO-optimized websites that establish credibility and generate leads for your business.',
  },
  {
    icon: User,
    number: '02',
    title: 'Portfolio Websites',
    description: 'Showcase your work beautifully with custom-designed portfolio sites that highlight your best projects.',
  },
  {
    icon: Target,
    number: '03',
    title: 'Landing Pages',
    description: 'High-converting landing pages designed to capture leads and drive sales for your campaigns.',
  },
  {
    icon: Wand2,
    number: '04',
    title: 'Website Redesign',
    description: 'Transform your existing website with modern UI/UX and subtle 3D elements that wow your visitors.',
  },
]

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <section id="services" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0F0F0F]/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-[#00F0FF] text-sm font-semibold tracking-widest uppercase mb-4">
            Services
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            What I <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive web solutions tailored to elevate your digital presence and drive business growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="group relative bg-[#0F0F0F] rounded-2xl p-6 border border-white/[0.08] hover:border-[#00F0FF]/30 transition-all duration-500"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <span className="text-5xl font-black text-white/[0.04] group-hover:text-[#00F0FF]/10 transition-colors absolute top-4 right-4">
                    {service.number}
                  </span>
                  
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00F0FF]/20 to-[#B026FF]/20 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <Icon size={24} className="text-[#00F0FF] group-hover:text-[#B026FF] transition-colors" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-white group-hover:text-[#00F0FF] transition-colors mb-2">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#00F0FF] hover:gap-3 transition-all"
                  >
                    Get Started
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
