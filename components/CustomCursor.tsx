'use client'

import { useEffect, useState, useCallback } from 'react'

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [ringPosition, setRingPosition] = useState({ x: -100, y: -100 })
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setPosition({ x: e.clientX, y: e.clientY })
    setIsVisible(true)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setIsVisible(false)
  }, [])

  useEffect(() => {
    // Check if user prefers reduced motion or is on touch device
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouchDevice = window.matchMedia('(hover: none)').matches

    if (prefersReducedMotion || isTouchDevice) {
      return
    }

    // Enable custom cursor class on body
    document.body.classList.add('use-custom-cursor')

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    // Track hoverable elements
    const hoverableElements = document.querySelectorAll('a, button, [role="button"], input, textarea, select, .hoverable')

    const handleMouseEnter = () => setIsHovering(true)
    const handleMouseLeaveHoverable = () => setIsHovering(false)

    hoverableElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter)
      el.addEventListener('mouseleave', handleMouseLeaveHoverable)
    })

    return () => {
      document.body.classList.remove('use-custom-cursor')
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)

      hoverableElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeaveHoverable)
      })
    }
  }, [handleMouseMove, handleMouseLeave])

  // Smooth follow for ring
  useEffect(() => {
    let animationFrameId: number

    const updateRingPosition = () => {
      setRingPosition((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.15,
        y: prev.y + (position.y - prev.y) * 0.15,
      }))
      animationFrameId = requestAnimationFrame(updateRingPosition)
    }

    animationFrameId = requestAnimationFrame(updateRingPosition)

    return () => cancelAnimationFrame(animationFrameId)
  }, [position])

  // Only render on desktop with pointer
  if (typeof window !== 'undefined') {
    const isTouchDevice = window.matchMedia('(hover: none)').matches
    if (isTouchDevice) return null
  }

  return (
    <>
      {/* Dot - instant tracking */}
      <div
        className="cursor-dot hidden lg:block"
        style={{
          left: position.x,
          top: position.y,
          opacity: isVisible ? 1 : 0,
        }}
      />

      {/* Ring - smooth follow */}
      <div
        className={`cursor-ring hidden lg:block ${isHovering ? 'is-hovering' : ''}`}
        style={{
          left: ringPosition.x,
          top: ringPosition.y,
          opacity: isVisible ? 1 : 0,
        }}
      />
    </>
  )
}
