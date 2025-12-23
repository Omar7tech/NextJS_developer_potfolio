"use client"

import * as React from "react"
import { Users, Trophy, Coffee, Heart } from "lucide-react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const stats = [
  {
    icon: Users,
    value: "50+",
    label: "Happy Clients"
  },
  {
    icon: Trophy,
    value: "100+",
    label: "Projects Completed"
  },
  {
    icon: Coffee,
    value: "10K+",
    label: "Coffee Cups"
  },
  {
    icon: Heart,
    value: "100%",
    label: "Client Satisfaction"
  }
]

const values = [
  {
    title: "Innovation First",
    description: "We stay ahead of the curve with cutting-edge technologies and creative solutions."
  },
  {
    title: "Quality Matters",
    description: "Every line of code is crafted with precision, ensuring robust and scalable applications."
  },
  {
    title: "Client Partnership",
    description: "We work closely with our clients, treating their success as our own."
  },
  {
    title: "Continuous Learning",
    description: "Our team is constantly evolving, mastering new technologies to deliver exceptional results."
  }
]

export function AboutSection() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const leftColumnRef = React.useRef<HTMLDivElement>(null)
  const rightColumnRef = React.useRef<HTMLDivElement>(null)
  const statsRefs = React.useRef<(HTMLDivElement | null)[]>([])

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax for columns
      if (leftColumnRef.current) {
        gsap.to(leftColumnRef.current, {
          yPercent: -15,
          ease: "none",
          scrollTrigger: {
            trigger: leftColumnRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        })
      }

      if (rightColumnRef.current) {
        gsap.to(rightColumnRef.current, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: rightColumnRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        })
      }

      // Parallax for stats
      statsRefs.current.forEach((stat, index) => {
        if (!stat) return
        
        gsap.to(stat, {
          yPercent: -5 - (index * 2),
          ease: "none",
          scrollTrigger: {
            trigger: stat,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        })
      })

      // Section entrance animation
      gsap.from('.about-header > *', {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: '.about-header',
          start: "top 80%"
        }
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="about-header text-center mb-24">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extralight tracking-tight mb-6">
            About
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            Transforming ideas into powerful digital solutions with passion and precision
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left Column - Text */}
          <div ref={leftColumnRef} className="space-y-8">
            <div className="space-y-6 text-muted-foreground leading-relaxed font-light">
              <p className="text-base">
                Founded with a passion for innovation and excellence, Omar7tech is a premier development agency 
                dedicated to transforming ideas into powerful digital solutions.
              </p>
              <p className="text-base">
                Our team of expert developers, designers, and strategists work collaboratively to deliver 
                exceptional web and mobile applications that drive business growth and user engagement.
              </p>
              <p className="text-base">
                We believe in the power of technology to solve real-world problems and create meaningful 
                experiences that make a difference.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} ref={(el) => { statsRefs.current[index] = el }} className="text-center">
                  <div className="w-12 h-12 rounded-full border border-border/30 flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <div className="text-3xl font-extralight text-foreground mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground font-light tracking-wide uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Values */}
          <div ref={rightColumnRef} className="relative">
            <div className="border border-border/20 rounded-2xl p-8 bg-card/50">
              <h3 className="text-xl font-light text-foreground mb-8 text-center">
                Our Core Values
              </h3>
              <div className="space-y-6">
                {values.map((value, index) => (
                  <div key={index} className="group">
                    <div className="flex items-start gap-4">
                      <div className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <div>
                        <h4 className="font-light text-foreground mb-2">
                          {value.title}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed font-light">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Availability Status */}
        <div className="text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 border border-border/30 rounded-full">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-light text-foreground">
              Available for new projects
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
