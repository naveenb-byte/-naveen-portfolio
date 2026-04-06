import { useState, useEffect } from 'react'
import { ArrowRight, Download } from 'lucide-react'
import Background3D from './3d/Background3D'

export default function Hero() {
  const [typedText, setTypedText] = useState('')
  const [showCursor, setShowCursor] = useState(true)
  const fullText = 'Web Designer & Developer'

  useEffect(() => {
    let index = 0
    const typeInterval = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(typeInterval)
      }
    }, 80)

    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 500)

    return () => {
      clearInterval(typeInterval)
      clearInterval(cursorInterval)
    }
  }, [])

  const handleScroll = (e, id) => {
    e.preventDefault()
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Background3D />
      
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A0A0A]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <p className="text-gray-400 text-sm md:text-base mb-4 tracking-widest uppercase">
            Welcome to my portfolio
          </p>
        </div>
        
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold mb-6 animate-fadeInUp">
          <span className="gradient-text">Naveen</span>
        </h1>
        
        <div className="h-12 md:h-16 mb-6 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-white">
            {typedText}
            <span
              className={`inline-block w-1 h-8 md:h-12 ml-2 bg-[#00F0FF] ${
                showCursor ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </h2>
        </div>
        
        <p className="text-gray-400 text-base md:text-lg lg:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
          I build fast, modern, and 3D-enhanced websites that convert visitors into clients
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
          <a
            href="#projects"
            onClick={(e) => handleScroll(e, 'projects')}
            className="group gradient-border px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:scale-105 transition-all duration-300 glow-effect"
          >
            View Projects
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a
            href="#contact"
            onClick={(e) => handleScroll(e, 'contact')}
            className="group px-8 py-4 rounded-full font-medium border border-white/10 hover:border-[#00F0FF]/50 flex items-center gap-2 hover:bg-white/5 transition-all duration-300"
          >
            Hire Me
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-[#00F0FF] rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}
