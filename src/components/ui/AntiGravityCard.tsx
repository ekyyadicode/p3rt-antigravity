'use client'

import React, { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface AntiGravityCardProps {
  children: React.ReactNode
  className?: string
  floatDuration?: number
}

export function AntiGravityCard({ children, className = '', floatDuration = 5 }: AntiGravityCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  
  // State for random floating animation
  const [randomY, setRandomY] = useState(0)
  
  useEffect(() => {
    // Generate random continuous floating effect
    const floatInterval = setInterval(() => {
      // Gentle shift between -10px and 10px
      setRandomY(Math.random() * 20 - 10)
    }, floatDuration * 1000)
    
    // Initial float
    setRandomY(Math.random() * 20 - 10)
    
    return () => clearInterval(floatInterval)
  }, [floatDuration])

  // Mouse tracking for magnetic/3D effect
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Smooth springs
  const springConfig = { damping: 25, stiffness: 120, mass: 0.6 }
  const springX = useSpring(mouseX, springConfig)
  const springY = useSpring(mouseY, springConfig)

  // Transform mouse coordinates into 3D rotations
  const rotateX = useTransform(springY, [-150, 150], [12, -12])
  const rotateY = useTransform(springX, [-150, 150], [-12, 12])
  
  // Shift slightly towards the mouse (magnetic pull)
  const translateX = useTransform(springX, [-150, 150], [-8, 8])
  const translateY = useTransform(springY, [-150, 150], [-8, 8])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    // Set values relative to center
    mouseX.set(e.clientX - centerX)
    mouseY.set(e.clientY - centerY)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ y: 0 }}
      animate={{ y: randomY }}
      transition={{ 
        y: { 
          duration: floatDuration, 
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror"
        } 
      }}
      style={{
        rotateX,
        rotateY,
        x: translateX,
        y: translateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative rounded-2xl border border-white/10 bg-white/5 dark:bg-royal-950/20 backdrop-blur-md shadow-2xl transition-all duration-300 hover:border-gold-500/30 hover:shadow-[0_20px_50px_rgba(205,160,50,0.15)] ${className}`}
      whileHover={{ scale: 1.03 }}
    >
      {/* 3D Inner Container */}
      <div style={{ transform: "translateZ(40px)" }} className="h-full w-full">
        {children}
      </div>
    </motion.div>
  )
}
export default AntiGravityCard
