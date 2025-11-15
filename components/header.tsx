'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-xl font-bold text-primary-foreground">敦</span>
          </div>
          <span className="hidden sm:inline text-lg font-semibold text-foreground">敦煌文化</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8">
          <Link href="#culture" className="text-foreground hover:text-primary transition-colors">文化</Link>
          <Link href="#gallery" className="text-foreground hover:text-primary transition-colors">画廊</Link>
          <Link href="#timeline" className="text-foreground hover:text-primary transition-colors">历史</Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex flex-col gap-1.5 w-8 h-8 justify-center"
        >
          <div className={`h-0.5 w-full bg-foreground transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
          <div className={`h-0.5 w-full bg-foreground transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></div>
          <div className={`h-0.5 w-full bg-foreground transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-border bg-card">
          <div className="px-4 py-4 space-y-3">
            <Link href="#culture" className="block text-foreground hover:text-primary transition-colors py-2">文化</Link>
            <Link href="#gallery" className="block text-foreground hover:text-primary transition-colors py-2">画廊</Link>
            <Link href="#timeline" className="block text-foreground hover:text-primary transition-colors py-2">历史</Link>
          </div>
        </nav>
      )}
    </header>
  )
}
