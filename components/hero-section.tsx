"use client"

import * as React from "react"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedGradient } from "@/components/ui/animated-gradient"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function HeroSection() {
  const heroRef = React.useRef<HTMLDivElement>(null)
  const titleRef = React.useRef<HTMLHeadingElement>(null)
  const subtitleRef = React.useRef<HTMLParagraphElement>(null)
  const ctaRef = React.useRef<HTMLDivElement>(null)
  const handleMouseMoveRef = React.useRef<(e: MouseEvent) => void | null>(null)

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial state
      gsap.set(titleRef.current, { opacity: 0, y: 50 })
      gsap.set(subtitleRef.current, { opacity: 0, y: 30 })
      gsap.set(ctaRef.current, { opacity: 0, y: 20 })

      // Hero entrance animation
      const tl = gsap.timeline()
      tl.to(titleRef.current, { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" })
        .to(subtitleRef.current, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.6")
        .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.4")

      // Enhanced parallax effect on scroll
      gsap.to(heroRef.current, {
        yPercent: -40,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1
        }
      })

      // Parallax for blob background elements with different speeds
      const blobs = heroRef.current?.querySelectorAll('.animate-pulse')
      if (blobs) {
        blobs.forEach((blob, index) => {
          gsap.to(blob, {
            yPercent: -30 - (index * 15),
            xPercent: index % 2 === 0 ? -10 : 10,
            scale: 1.1 + (index * 0.05),
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1
            }
          })
        })
      }

      // Parallax for decorative elements with rotation
      const decorElements = heroRef.current?.querySelectorAll('.absolute.top-10, .absolute.bottom-10')
      if (decorElements) {
        decorElements.forEach((element, index) => {
          gsap.to(element, {
            yPercent: -25 - (index * 8),
            rotation: index % 2 === 0 ? 5 : -5,
            opacity: 0.3 + (index * 0.1),
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1
            }
          })
        })
      }

      // Floating particles parallax
      const createFloatingParticles = () => {
        const particlesContainer = heroRef.current?.querySelector('.particles-container')
        if (!particlesContainer) return

        for (let i = 0; i < 8; i++) {
          const particle = document.createElement('div')
          particle.className = 'absolute w-1 h-1 bg-primary/20 rounded-full'
          particle.style.left = `${Math.random() * 100}%`
          particle.style.top = `${Math.random() * 100}%`
          particlesContainer.appendChild(particle)

          gsap.to(particle, {
            yPercent: -50 - (i * 10),
            xPercent: Math.sin(i) * 20,
            opacity: 0.2 + (Math.random() * 0.3),
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1
            }
          })
        }
      }

      createFloatingParticles()

      // Enhanced text parallax on scroll
      gsap.to(titleRef.current, {
        yPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      })

      gsap.to(subtitleRef.current, {
        yPercent: -15,
        ease: "none",
        scrollTrigger: {
          trigger: subtitleRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      })

      gsap.to(ctaRef.current, {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      })

      // Mouse-responsive parallax effect
      const handleMouseMove = (e: MouseEvent) => {
        if (!heroRef.current) return
        
        const { clientX, clientY } = e
        const { innerWidth, innerHeight } = window
        const xPercent = (clientX - innerWidth / 2) / innerWidth * 20
        const yPercent = (clientY - innerHeight / 2) / innerHeight * 20
        
        // Move blobs based on mouse position
        const blobs = heroRef.current?.querySelectorAll('.animate-pulse')
        if (blobs) {
          blobs.forEach((blob, index) => {
            const speed = 0.02 + (index * 0.01)
            gsap.to(blob, {
              x: xPercent * speed,
              y: yPercent * speed,
              duration: 1,
              ease: "power2.out"
            })
          })
        }

        // Move floating particles
        const particles = heroRef.current?.querySelectorAll('.particles-container > div')
        if (particles) {
          particles.forEach((particle, index) => {
            const speed = 0.03 + (index * 0.005)
            gsap.to(particle, {
              x: xPercent * speed,
              y: yPercent * speed,
              duration: 0.8,
              ease: "power2.out"
            })
          })
        }

        // Subtle text movement
        if (titleRef.current) {
          gsap.to(titleRef.current, {
            x: xPercent * 0.01,
            y: yPercent * 0.01,
            duration: 1,
            ease: "power2.out"
          })
        }
      }

      handleMouseMoveRef.current = handleMouseMove
      window.addEventListener('mousemove', handleMouseMove)

      // Text reveal animation on hover
      const titleWords = titleRef.current?.querySelectorAll('span')
      if (titleWords) {
        titleWords.forEach((word, index) => {
          gsap.to(word, {
            yPercent: -5,
            duration: 0.3,
            ease: "power2.out",
            paused: true,
            scrollTrigger: {
              trigger: word,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          })
        })
      }

    }, heroRef)

    return () => {
      ctx.revert()
      if (handleMouseMoveRef.current) {
        window.removeEventListener('mousemove', handleMouseMoveRef.current)
      }
    }
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-16">
      {/* Blob background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="particles-container absolute inset-0 pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-primary/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Enhanced clean hero with better typography */}
          <div className="text-center">
            <h1 ref={titleRef} className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light tracking-tight mb-12">
              <span className="text-foreground inline-block hover:text-primary transition-colors duration-500">Digital</span>{' '}
              <span className="text-primary inline-block">Excellence</span>
            </h1>
            
            <p ref={subtitleRef} className="text-lg md:text-xl text-muted-foreground leading-relaxed font-light max-w-3xl mx-auto mb-16">
              Transform your business with cutting-edge web solutions that combine 
              stunning design with powerful functionality.
            </p>

            {/* Enhanced CTA with better styling */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="inline-flex items-center gap-3 px-10 py-4 bg-primary hover:bg-primary/90 transition-all duration-500 group rounded-xl shadow-lg hover:shadow-xl">
                <span className="font-light text-base text-primary-foreground transition-colors duration-500">
                  Schedule Consultation
                </span>
                <ArrowRight className="h-5 w-5 text-primary-foreground group-hover:translate-x-1 transition-all duration-500" />
              </button>
              
              <button className="inline-flex items-center gap-3 px-10 py-4 bg-background border border-border hover:border-primary transition-all duration-500 group rounded-xl shadow-sm hover:shadow-md">
                <Play className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-all duration-500" />
                <span className="font-light text-base text-foreground group-hover:text-primary transition-colors duration-500">
                  Watch Demo
                </span>
              </button>
            </div>
          </div>

          {/* Subtle decorative elements */}
          <div className="absolute top-10 left-10 w-px h-20 bg-border opacity-30" />
          <div className="absolute top-10 right-10 w-px h-20 bg-border opacity-30" />
          <div className="absolute bottom-10 left-10 w-20 h-px bg-border opacity-30" />
          <div className="absolute bottom-10 right-10 w-20 h-px bg-border opacity-30" />
        </div>
      </div>
    </section>
  )
}
