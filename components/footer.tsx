"use client"

import * as React from "react"
import { Github, Twitter, Linkedin, Mail } from "lucide-react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const socialLinks = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "mailto:hello@omar7tech.com", label: "Email" }
]

const footerLinks = [
  {
    title: "Services",
    links: ["Web Development", "Mobile Apps", "UI/UX Design", "Cloud Solutions"]
  },
  {
    title: "Company",
    links: ["About Us", "Portfolio", "Blog", "Careers"]
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Cookie Policy"]
  }
]

export function Footer() {
  const footerRef = React.useRef<HTMLElement>(null)
  const brandRef = React.useRef<HTMLDivElement>(null)
  const linkRefs = React.useRef<(HTMLDivElement | null)[]>([])
  const socialRefs = React.useRef<(HTMLAnchorElement | null)[]>([])

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax for brand section
      if (brandRef.current) {
        gsap.to(brandRef.current, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: brandRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        })
      }

      // Parallax for footer link sections
      linkRefs.current.forEach((section, index) => {
        if (!section) return
        
        gsap.to(section, {
          yPercent: -5 - (index * 1),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        })
      })

      // Parallax for social links
      socialRefs.current.forEach((social, index) => {
        if (!social) return
        
        gsap.to(social, {
          yPercent: -3 - (index * 0.5),
          ease: "none",
          scrollTrigger: {
            trigger: social,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        })
      })

      // Footer entrance animation
      gsap.from('.footer-content > *', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%"
        }
      })

    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="border-t border-border/20 bg-background">
      <div className="container mx-auto px-6 py-16">
        <div className="footer-content grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div ref={brandRef} className="space-y-6">
            <div className="text-2xl font-extralight text-foreground">
              Omar7tech
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              Transforming ideas into digital excellence with cutting-edge technology and exceptional design.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  ref={(el) => { socialRefs.current[index] = el }}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-border/30 flex items-center justify-center hover:border-primary transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors duration-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section, index) => (
            <div key={index} ref={(el) => { linkRefs.current[index] = el }} className="space-y-4">
              <h3 className="font-light text-foreground text-sm uppercase tracking-wide">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 font-light"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border/20 text-center text-sm text-muted-foreground">
          <p className="font-light">
            &copy; {new Date().getFullYear()} Omar7tech. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
