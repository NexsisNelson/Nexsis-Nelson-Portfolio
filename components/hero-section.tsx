"use client"

import { Component as AnimatedBackground } from "@/components/ui/raycast-animated-background"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <AnimatedBackground />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="space-y-6">
          <div className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1.5 font-mono text-sm text-sky-300">
            Flutter · Dart · Mobile
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-balance">Nexsis Nelson</h1>
          <p className="text-xl md:text-2xl text-sky-300 font-mono">Flutter Developer</p>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            I build thoughtful cross-platform mobile experiences with Flutter and Dart, bringing ideas to life with
            polished interfaces and carefully crafted details.
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  )
}
