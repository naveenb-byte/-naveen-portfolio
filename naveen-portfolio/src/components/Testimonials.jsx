import { useInView } from 'react-intersection-observer'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useRef } from 'react'

const testimonials = [
  {
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    name: 'Sarah Johnson',
    role: 'CEO, TechStart Solutions',
    quote: 'Naveen redesigned our entire company website, and we saw a 40% increase in conversion rates within 3 months. His attention to detail and 3D elements made us stand out from competitors.',
    rating: 5,
  },
  {
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
    name: 'Michael Chen',
    role: 'Founder, FitLife Gym',
    quote: 'Working with Naveen was a game-changer. Our new gym website with 3D class previews has doubled our online membership signups. Highly recommended!',
    rating: 5,
  },
  {
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
    name: 'Emily Rodriguez',
    role: 'Creative Director, Studio Nine',
    quote: "Naveen's portfolio website for me helped land three major clients in the first month. His designs are not just beautiful — they're strategic.",
    rating: 5,
  },
  {
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    name: 'David Park',
    role: 'CTO, InnovateTech',
    quote: 'The animated 3D elements and smooth transitions brought our SaaS platform to life. Our user engagement increased by 60% after the redesign.',
    rating: 5,
  },
  {
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80',
    name: 'Lisa Thompson',
    role: 'Marketing Director, Bloom & Wild',
    quote: 'Our e-commerce redesign resulted in a 45% boost in sales. Naveen understands both design aesthetics and business ROI.',
    rating: 5,
  },
]

export default function Testimonials() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const scrollRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  const handleScroll = () => {
    if (scrollRef.current) {
      const index = Math.round(scrollRef.current.scrollLeft / 400)
      setCurrentIndex(index)
    }
  }

  return (
    <section id="testimonials" className="py-24 md:py-32 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0F0F0F]/50 to-transparent" />
      
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#00F0FF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-[#B026FF]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-[#00F0FF] text-sm font-semibold tracking-widest uppercase mb-4">
            Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Client <span className="gradient-text">Reviews</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            What my clients say about working with me.
          </p>
        </div>

        <div className="relative group">
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className={`flex-shrink-0 w-[350px] md:w-[380px] relative group/card transition-all duration-700 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  transitionDelay: `${index * 0.1}s`
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/10 to-[#B026FF]/10 rounded-3xl blur-xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                
                <div className="relative glassmorphism rounded-3xl p-8 h-full border border-white/5 hover:border-[#00F0FF]/30 transition-all duration-500 hover:scale-[1.02]">
                  <div className="absolute top-6 right-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00F0FF]/20 to-[#B026FF]/20 flex items-center justify-center">
                      <Quote size={20} className="text-[#00F0FF]" />
                    </div>
                  </div>

                  <div className="flex items-center gap-5 mb-6">
                    <div className="relative">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-2xl object-cover ring-2 ring-[#00F0FF]/30"
                        loading="lazy"
                      />
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#00F0FF] rounded-full flex items-center justify-center">
                        <Star size={10} className="text-black fill-black" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">{testimonial.name}</h4>
                      <p className="text-gray-400 text-sm">{testimonial.role}</p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className="text-yellow-400 fill-yellow-400"
                      />
                    ))}
                  </div>

                  <p className="text-gray-300 leading-relaxed">
                    "{testimonial.quote}"
                  </p>

                  <div className="mt-6 pt-4 border-t border-white/5">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        <div className="w-3 h-3 rounded-full bg-[#00F0FF]" />
                        <div className="w-3 h-3 rounded-full bg-[#B026FF]" />
                      </div>
                      <span className="text-xs text-gray-500">Verified Client</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 rounded-full glassmorphism flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#00F0FF]/20 z-10"
          >
            <ChevronLeft size={24} className="text-white" />
          </button>
          
          <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 rounded-full glassmorphism flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#00F0FF]/20 z-10"
          >
            <ChevronRight size={24} className="text-white" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (scrollRef.current) {
                  scrollRef.current.scrollTo({ left: index * 400, behavior: 'smooth' })
                  setCurrentIndex(index)
                }
              }}
              className={`transition-all duration-300 ${
                currentIndex === index 
                  ? 'w-8 h-2 bg-gradient-to-r from-[#00F0FF] to-[#B026FF]' 
                  : 'w-2 h-2 bg-gray-600 hover:bg-gray-500'
              } rounded-full`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}