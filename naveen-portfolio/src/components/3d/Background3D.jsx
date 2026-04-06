import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function RotatingShape({ mouse }) {
  const meshRef = useRef()
  
  useFrame(() => {
    if (!meshRef.current) return
    meshRef.current.rotation.x += 0.002
    meshRef.current.rotation.y += 0.003
    
    if (mouse.current) {
      meshRef.current.rotation.x += mouse.current.y * 0.0003
      meshRef.current.rotation.y += mouse.current.x * 0.0003
    }
  })

  const geometry = useMemo(() => new THREE.TorusKnotGeometry(1.5, 0.4, 100, 16), [])

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshStandardMaterial
        color="#1a1a2e"
        wireframe={false}
        roughness={0.4}
        metalness={0.8}
      />
    </mesh>
  )
}

function createParticles(count) {
  const temp = []
  for (let i = 0; i < count; i++) {
    const x = (Math.random() - 0.5) * 15
    const y = (Math.random() - 0.5) * 15
    const z = (Math.random() - 0.5) * 15
    const scale = Math.random() * 0.3 + 0.1
    temp.push({ x, y, z, scale })
  }
  return temp
}

function ParticleField() {
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768)
  const particlesRef = useRef()
  const count = isMobile ? 50 : 100
  
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const particles = useMemo(() => createParticles(count), [count])

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02
    }
  })

  return (
    <group ref={particlesRef}>
      {particles.map((particle, i) => (
        <mesh key={i} position={[particle.x, particle.y, particle.z]} scale={particle.scale}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial 
            color={i % 2 === 0 ? '#00F0FF' : '#B026FF'} 
            transparent 
            opacity={0.6} 
          />
        </mesh>
      ))}
    </group>
  )
}

function Scene() {
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00F0FF" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#B026FF" />
      <RotatingShape mouse={mouse} />
      <ParticleField />
    </>
  )
}

export default function Background3D() {
  const [error, setError] = useState(false)

  const hasWebGL = (() => {
    try {
      const canvas = document.createElement('canvas')
      return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    } catch {
      return false
    }
  })()

  if (!hasWebGL || error) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#0F0F0F] to-[#0A0A0A]">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-[#00F0FF]/20 to-transparent rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-l from-[#B026FF]/20 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        </div>
      </div>
    )
  }

  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        onCreated={() => {
          console.log('Canvas created successfully')
        }}
        onError={() => {
          setError(true)
        }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
