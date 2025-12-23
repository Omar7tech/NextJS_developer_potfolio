"use client"

import * as React from "react"
import { Menu, X, BriefcaseIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" }
]

export function Navigation() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Prevent body scroll when navigation is open
  React.useEffect(() => {
    let scrollY = 0
    
    if (isOpen) {
      // Save current scroll position
      scrollY = window.scrollY
      document.body.style.position = 'fixed'
      document.body.style.top = `-${scrollY}px`
      document.body.style.width = '100%'
      document.body.style.overflow = 'hidden'
    } else {
      // Restore scroll position
      const top = document.body.style.top
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
      document.body.style.overflow = ''
      
      if (top) {
        window.scrollTo(0, parseInt(top) * -1)
      }
    }

    return () => {
      // Cleanup
      const top = document.body.style.top
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
      document.body.style.overflow = ''
      
      if (top) {
        window.scrollTo(0, parseInt(top) * -1)
      }
    }
  }, [isOpen])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-background/80 backdrop-blur-md border-b shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <BriefcaseIcon className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="text-xl font-bold text-foreground">
              Omar7tech
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-sm font-medium transition-all duration-200 hover:text-primary ${
                  scrolled ? 'text-foreground' : 'text-foreground hover:text-primary'
                }`}
              >
                {item.label}
              </a>
            ))}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className={`relative text-foreground`}
            >
              <Menu className={`h-5 w-5 transition-all duration-300 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`} />
              <X className={`absolute h-5 w-5 transition-all duration-300 ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} />
            </Button>
          </div>
        </div>

        {/* Full Page Modal Navigation */}
        <div className={`md:hidden fixed inset-0 z-50 transition-all duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}>
          {/* Background overlay */}
          <div 
            className="absolute inset-0 bg-background backdrop-blur-md"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Modal content */}
          <div className={`absolute inset-0 flex flex-col justify-center px-8 transition-all duration-500 transform ${
            isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
          }`}>
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 w-10 h-10 rounded-full border border-border/30 flex items-center justify-center hover:border-primary transition-all duration-200 z-10"
            >
              <X className="h-5 w-5 text-foreground" />
            </button>
            
            {/* Navigation items */}
            <nav className="space-y-8">
              {navItems.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-center transition-all duration-300 transform translate-x-4"
                  onClick={() => setIsOpen(false)}
                  style={{
                    transitionDelay: isOpen ? `${index * 100 + 200}ms` : '0ms',
                    transform: isOpen ? 'translateX(0)' : 'translateX(100px)'
                  }}
                >
                  <div className="text-3xl font-light text-foreground hover:text-primary transition-colors duration-300">
                    {item.label}
                  </div>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </nav>
  )
}
