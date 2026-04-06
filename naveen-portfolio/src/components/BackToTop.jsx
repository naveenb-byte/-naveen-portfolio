import { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 500)
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  if (!isVisible) return null

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full glassmorphism flex items-center justify-center hover:bg-[#00F0FF]/20 transition-all duration-300 hover:scale-110 group"
      aria-label="Back to top"
    >
      <ArrowUp
        size={20}
        className="text-[#00F0FF] group-hover:-translate-y-1 transition-transform"
      />
    </button>
  )
}
