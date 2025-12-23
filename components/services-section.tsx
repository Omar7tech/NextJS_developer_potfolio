"use client"

import * as React from "react"
import { Globe, Smartphone, Database, Palette, Cloud, Cpu, TrendingUp, Shield, Zap, ArrowRight } from "lucide-react"

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Enterprise-grade web applications with cutting-edge technologies",
    features: ["React/Next.js", "TypeScript", "Progressive Web Apps", "E-commerce"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2070"
  },
  {
    icon: Smartphone,
    title: "Mobile Solutions",
    description: "Native and cross-platform mobile applications",
    features: ["React Native", "Flutter", "iOS/Android", "App Store Optimization"],
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2070"
  },
  {
    icon: Database,
    title: "Backend Development",
    description: "Robust, scalable server-side solutions with advanced database architecture",
    features: ["Node.js", "Python", "PostgreSQL", "GraphQL/REST APIs"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2070"
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Stunning, intuitive interfaces that delight users and drive engagement",
    features: ["Figma", "User Research", "Design Systems", "Prototyping"],
    image: "https://images.unsplash.com/photo-1559028006-448665bd7c7f?q=80&w=2070"
  },
  {
    icon: Cloud,
    title: "Cloud Services",
    description: "Scalable cloud infrastructure solutions with automated deployment",
    features: ["AWS", "Azure", "Docker", "CI/CD Pipelines"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2070"
  },
  {
    icon: Cpu,
    title: "AI Integration",
    description: "Harness the power of artificial intelligence to create intelligent applications",
    features: ["Machine Learning", "NLP", "Computer Vision", "ChatGPT API"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070"
  }
]

export function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null)

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extralight tracking-tight mb-6">
            Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            Transform your vision into reality with our comprehensive development solutions
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-24">
          {services.map((service, index) => (
            <div
              key={index}
              className="group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Image */}
              <div className="relative h-48 mb-8 overflow-hidden rounded-lg">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
              
              {/* Content */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full border border-border/30 flex items-center justify-center">
                    <service.icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-lg font-light text-foreground">
                    {service.title}
                  </h3>
                </div>
                
                <p className="text-sm text-muted-foreground font-light leading-relaxed">
                  {service.description}
                </p>
                
                <div className="flex flex-wrap gap-1">
                  {service.features.map((feature, featureIndex) => (
                    <span 
                      key={featureIndex}
                      className="text-xs text-muted-foreground/70 font-light"
                      style={{
                        opacity: hoveredIndex === index ? 1 : 0.5,
                        transition: `opacity 0.3s ease ${featureIndex * 0.05}s`
                      }}
                    >
                      {feature}
                      {featureIndex < service.features.length - 1 && " • "}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="border-t border-border/20 pt-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: TrendingUp, value: "500+", label: "Projects" },
              { icon: Shield, value: "99.9%", label: "Uptime" },
              { icon: Zap, value: "24/7", label: "Support" },
              { icon: Cpu, value: "50+", label: "Technologies" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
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

        {/* CTA */}
        <div className="text-center mt-20">
          <button className="inline-flex items-center gap-2 px-6 py-3 border border-border/30 hover:border-primary transition-all duration-300 group">
            <span className="text-sm font-light text-foreground group-hover:text-primary">
              Start Your Project
            </span>
            <ArrowRight className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  )
}
