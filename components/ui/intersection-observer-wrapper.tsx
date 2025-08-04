"use client"

import type React from "react"

import { useEffect, useRef } from "react"

interface IntersectionObserverWrapperProps {
  children: React.ReactNode
  className?: string
}

export function IntersectionObserverWrapper({ children, className }: IntersectionObserverWrapperProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0")
          entry.target.classList.remove("opacity-0", "translate-y-30")
        }
      })
    }, observerOptions)

    if (ref.current) {
      ref.current.classList.add("opacity-0", "translate-y-30") // Initial state
      ref.current.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out"
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

export default IntersectionObserverWrapper
