'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

interface PortalProps {
  imageSrc: string
  imageAlt: string
}

export default function Portal({ imageSrc, imageAlt }: PortalProps) {
  const portalRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [scale, setScale] = useState(1)
  const [isFixed, setIsFixed] = useState(false)

  useEffect(() => {
    // Parallax on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      if (!portalRef.current || isFixed) return

      const rect = portalRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      // Subtle offset opposite to cursor (max 20px)
      const offsetX = ((e.clientX - centerX) / window.innerWidth) * -20
      const offsetY = ((e.clientY - centerY) / window.innerHeight) * -20

      setOffset({ x: offsetX, y: offsetY })
    }

    // Scroll behavior - shrink and fix to corner
    const handleScroll = () => {
      const scrollY = window.scrollY
      const viewportHeight = window.innerHeight

      // Start shrinking after scrolling 20% of viewport
      const shrinkStart = viewportHeight * 0.2
      const shrinkEnd = viewportHeight * 0.8

      if (scrollY < shrinkStart) {
        setScale(1)
        setIsFixed(false)
      } else if (scrollY < shrinkEnd) {
        const progress = (scrollY - shrinkStart) / (shrinkEnd - shrinkStart)
        const newScale = 1 - progress * 0.4 // Scale from 1 to 0.6
        setScale(newScale)
        setIsFixed(false)
      } else {
        // Fix to corner and fade out when form section enters
        setScale(0.6)
        setIsFixed(true)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isFixed])

  // Check if we should hide (form section visible)
  const [isHidden, setIsHidden] = useState(false)

  useEffect(() => {
    const checkFormVisibility = () => {
      const formSection = document.getElementById('contact-form')
      if (formSection) {
        const rect = formSection.getBoundingClientRect()
        setIsHidden(rect.top < window.innerHeight * 0.5)
      }
    }

    window.addEventListener('scroll', checkFormVisibility, { passive: true })
    return () => window.removeEventListener('scroll', checkFormVisibility)
  }, [])

  return (
    <div
      ref={portalRef}
      className={`portal will-change-transform transition-all duration-500 ease-out ${
        isFixed ? 'fixed top-8 right-8 z-30' : 'relative z-10'
      } ${isHidden ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
      }}
    >
      <div className="portal-inner">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 768px) 70vw, 45vw"
          className="object-cover"
        />
      </div>
    </div>
  )
}
