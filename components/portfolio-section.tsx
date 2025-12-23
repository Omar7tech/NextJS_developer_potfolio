"use client"

import * as React from "react"
import { ExternalLink, Github, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AnimatedGradient } from "@/components/ui/animated-gradient"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const portfolioItems = [
  {
    title: "E-Commerce Revolution",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2070",
    description: "Next-gen e-commerce platform with AI-powered recommendations and seamless checkout experience.",
    tags: ["React", "Node.js", "MongoDB", "AI/ML"],
    link: "#",
    github: "#"
  },
  {
    title: "FinTech Dashboard",
    category: "Mobile & Web",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070",
    description: "Real-time financial analytics dashboard with advanced data visualization and trading features.",
    tags: ["React Native", "Python", "PostgreSQL", "WebSocket"],
    link: "#",
    github: "#"
  },
  {
    title: "Healthcare Management System",
    category: "Enterprise Solution",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070",
    description: "Comprehensive healthcare platform with patient management, telemedicine, and AI diagnostics.",
    tags: ["Vue.js", "Django", "AWS", "HIPAA"],
    link: "#",
    github: "#"
  },
  {
    title: "Smart City Platform",
    category: "IoT & Cloud",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070",
    description: "IoT-enabled smart city management system with real-time monitoring and predictive analytics.",
    tags: ["Angular", "Azure", "IoT", "Big Data"],
    link: "#",
    github: "#"
  },
  {
    title: "Social Media Analytics",
    category: "Data Science",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2070",
    description: "Advanced social media analytics platform with sentiment analysis and influencer tracking.",
    tags: ["Python", "TensorFlow", "React", "GraphQL"],
    link: "#",
    github: "#"
  },
  {
    title: "Education Platform",
    category: "EdTech",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2070",
    description: "Interactive learning platform with VR classrooms, AI tutoring, and personalized curriculum.",
    tags: ["Next.js", "WebRTC", "AI", "VR/AR"],
    link: "#",
    github: "#"
  }
]

export function PortfolioSection() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const cardRefs = React.useRef<(HTMLDivElement | null)[]>([])

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      // Enhanced parallax for portfolio cards
      cardRefs.current.forEach((card, index) => {
        if (!card) return
        
        gsap.to(card, {
          yPercent: -15 - (index * 3),
          rotation: index % 2 === 0 ? 1 : -1,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        })
      })

      // Parallax for portfolio images
      const images = sectionRef.current?.querySelectorAll('img')
      if (images) {
        images.forEach((img, index) => {
          gsap.to(img, {
            yPercent: -20 - (index * 5),
            scale: 1.05,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              start: "top bottom",
              end: "bottom top",
              scrub: 1
            }
          })
        })
      }

      // Parallax for category badges
      const badges = sectionRef.current?.querySelectorAll('.absolute.top-4')
      if (badges) {
        badges.forEach((badge, index) => {
          gsap.to(badge, {
            yPercent: -10 - (index * 2),
            xPercent: index % 2 === 0 ? -5 : 5,
            ease: "none",
            scrollTrigger: {
              trigger: badge,
              start: "top bottom",
              end: "bottom top",
              scrub: 1
            }
          })
        })
      }

      // Section entrance animation
      gsap.from('.portfolio-header > *', {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: '.portfolio-header',
          start: "top 80%"
        }
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 relative bg-background">
      <div className="container mx-auto px-6">
        {/* Clean, minimal header */}
        <div className="portfolio-header text-center mb-20">
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-light tracking-tight mb-6">
            <span className="text-foreground">Portfolio</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed">
            Discover our latest work that showcases innovation and technical excellence
          </p>
        </div>

        {/* Minimal portfolio cards with better image display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
          {portfolioItems.map((item, index) => (
            <div key={index} ref={(el) => { cardRefs.current[index] = el }} className="group relative">
              {/* Clean image display */}
              <div className="relative h-80 mb-8 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                
                {/* Minimal category badge */}
                <div className="absolute top-4 left-4">
                  <div className="px-3 py-1 bg-background/80 backdrop-blur-sm rounded-full text-foreground text-xs font-light border border-border/50">
                    {item.category}
                  </div>
                </div>

                {/* Minimal action buttons */}
                <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <button className="flex-1 px-3 py-2 bg-background/90 backdrop-blur-sm text-foreground border border-border hover:border-primary transition-all duration-300 text-sm font-light">
                    <ExternalLink className="h-3 w-3 inline mr-1" />
                    View
                  </button>
                  <button className="flex-1 px-3 py-2 bg-background/90 backdrop-blur-sm text-foreground border border-border hover:border-primary transition-all duration-300 text-sm font-light">
                    <Github className="h-3 w-3 inline mr-1" />
                    Code
                  </button>
                </div>
              </div>

              {/* Clean content section */}
              <div className="space-y-4">
                <h3 className="text-xl font-light text-foreground group-hover:text-primary transition-colors duration-500">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed font-light text-sm line-clamp-2">
                  {item.description}
                </p>
                
                {/* Minimal tags */}
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full font-light border border-border/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Minimal underline */}
                <div className="h-px bg-border transform origin-left transition-all duration-500 scale-0 group-hover:scale-100" />
              </div>
            </div>
          ))}
        </div>

        {/* Clean CTA */}
        <div className="text-center mt-20">
          <button className="inline-flex items-center gap-3 px-8 py-4 bg-background border border-border hover:border-primary transition-all duration-500 group">
            <span className="font-light text-foreground group-hover:text-primary transition-colors duration-500">
              View All Projects
            </span>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-500" />
          </button>
        </div>
      </div>
    </section>
  )
}
