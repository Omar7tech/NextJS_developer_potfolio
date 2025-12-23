"use client"

import * as React from "react"
import { Mail, Phone, MapPin, Send } from "lucide-react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@omar7tech.com",
    href: "mailto:hello@omar7tech.com"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "San Francisco, CA",
    href: "#"
  }
]

export function ContactSection() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const formRef = React.useRef<HTMLDivElement>(null)
  const infoRef = React.useRef<HTMLDivElement>(null)
  const contactRefs = React.useRef<(HTMLAnchorElement | null)[]>([])

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax for form and info sections
      if (formRef.current) {
        gsap.to(formRef.current, {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        })
      }

      if (infoRef.current) {
        gsap.to(infoRef.current, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: infoRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        })
      }

      // Parallax for contact items
      contactRefs.current.forEach((item, index) => {
        if (!item) return
        
        gsap.to(item, {
          yPercent: -3 - (index * 1),
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        })
      })

      // Section entrance animation
      gsap.from('.contact-header > *', {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: '.contact-header',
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
        <div className="contact-header text-center mb-24">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extralight tracking-tight mb-6">
            Let's Connect
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            Ready to start your next project? We'd love to hear from you and discuss how we can help bring your vision to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div ref={formRef} className="space-y-8">
            <h3 className="text-xl font-light text-foreground mb-6">
              Send us a message
            </h3>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-light text-muted-foreground uppercase tracking-wide">Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-background border border-border/30 rounded-lg focus:outline-none focus:border-primary transition-all duration-300 font-light"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-light text-muted-foreground uppercase tracking-wide">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 bg-background border border-border/30 rounded-lg focus:outline-none focus:border-primary transition-all duration-300 font-light"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-light text-muted-foreground uppercase tracking-wide">Subject</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-background border border-border/30 rounded-lg focus:outline-none focus:border-primary transition-all duration-300 font-light"
                  placeholder="Project Inquiry"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-light text-muted-foreground uppercase tracking-wide">Message</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 bg-background border border-border/30 rounded-lg focus:outline-none focus:border-primary transition-all duration-300 resize-none font-light"
                  placeholder="Tell us about your project..."
                />
              </div>
              
              <button className="w-full px-6 py-3 bg-background border border-border/30 hover:border-primary transition-all duration-300 group flex items-center justify-center gap-2">
                <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                <span className="font-light">Send Message</span>
              </button>
            </div>
          </div>

          {/* Contact Info */}
          <div ref={infoRef} className="space-y-12">
            <div>
              <h3 className="text-xl font-light text-foreground mb-8">
                Get in Touch
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    ref={(el) => { contactRefs.current[index] = el }}
                    href={info.href}
                    className="group flex items-center gap-4 p-4 rounded-lg border border-border/20 hover:border-primary/50 transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-full border border-border/30 flex items-center justify-center">
                      <info.icon className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{info.label}</div>
                      <div className="font-light text-foreground">{info.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="border border-border/20 rounded-2xl p-8">
              <h4 className="font-light text-foreground mb-6">Why Choose Us?</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <div className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="font-light">Free consultation and project assessment</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="font-light">Transparent pricing with no hidden fees</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="font-light">Regular updates and clear communication</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="font-light">Post-launch support and maintenance</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
