import { useState, useEffect, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Projects', href: '#projects' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
]

function NavMesh({ isScrolled }) {
  const meshRef = useRef()
  const count = isScrolled ? 3 : 6
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  const geometries = useRef(
    Array.from({ length: count }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 2,
        -2 - Math.random() * 3
      ],
      scale: 0.1 + Math.random() * 0.2,
    }))
  )

  return (
    <group ref={meshRef}>
      {geometries.current.map((geo, i) => (
        <mesh key={i} position={geo.position} scale={geo.scale}>
          {i % 2 === 0 ? (
            <octahedronGeometry args={[1, 0]} />
          ) : (
            <tetrahedronGeometry args={[1, 0]} />
          )}
          <meshStandardMaterial
            color={i % 2 === 0 ? '#00F0FF' : '#B026FF'}
            emissive={i % 2 === 0 ? '#00F0FF' : '#B026FF'}
            emissiveIntensity={0.2}
            transparent
            opacity={isScrolled ? 0.2 : 0.4}
            wireframe
          />
        </mesh>
      ))}
    </group>
  )
}

function NavCanvas({ isScrolled }) {
  const [hasWebGL, setHasWebGL] = useState(true)
  
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      setHasWebGL(!!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl')))
    } catch {
      setHasWebGL(false)
    }
  }, [])

  if (!hasWebGL) return null

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 1]}>
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={0.5} color="#00F0FF" />
        <NavMesh isScrolled={isScrolled} />
      </Canvas>
    </div>
  )
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      const sections = navLinks.map(link => link.href.substring(1))
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 150 && rect.bottom >= 150
        }
        return false
      })
      if (current) setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-white/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <NavCanvas isScrolled={isScrolled} />
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between relative z-10">
        <a
          href="#"
          className="relative group"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <span className="text-2xl font-bold gradient-text">N</span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#00F0FF] to-[#B026FF] group-hover:w-full transition-all duration-300" />
        </a>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 ${
                activeSection === link.href.substring(1)
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <span className="relative z-10">{link.name}</span>
              {activeSection === link.href.substring(1) && (
                <span className="absolute inset-0 bg-white/5 rounded-lg border border-white/10" />
              )}
              <span className="absolute inset-x-4 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/50 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
            </a>
          ))}
        </div>

        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, '#contact')}
          className="hidden md:flex relative group gradient-border px-6 py-2.5 rounded-full text-sm font-medium overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2">
            Hire Me
            <span className="w-1.5 h-1.5 bg-[#00F0FF] rounded-full animate-pulse" />
          </span>
          <span className="absolute inset-0 bg-gradient-to-r from-[#00F0FF]/10 to-[#B026FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </a>

        <button
          className="md:hidden relative group p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-6 h-6 flex items-center justify-center">
            {isMobileMenuOpen ? (
              <X size={24} className="text-white group-hover:text-[#00F0FF] transition-colors" />
            ) : (
              <Menu size={24} className="text-white group-hover:text-[#00F0FF] transition-colors" />
            )}
          </div>
        </button>
      </div>

      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
          isMobileMenuOpen ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="glassmorphism mx-4 rounded-2xl p-5">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative px-4 py-3 text-base font-medium rounded-xl transition-all duration-200 ${
                  activeSection === link.href.substring(1)
                    ? 'text-[#00F0FF] bg-[#00F0FF]/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="relative z-10">{link.name}</span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="gradient-border px-5 py-3 rounded-full text-base font-medium text-center mt-3 flex items-center justify-center gap-2"
            >
              Hire Me
              <span className="w-2 h-2 bg-[#00F0FF] rounded-full animate-pulse" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
