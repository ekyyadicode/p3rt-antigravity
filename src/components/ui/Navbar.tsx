'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Shield, User as UserIcon } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'py-4 glass-nav shadow-lg' 
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-10 h-10 rounded-xl bg-premium-gold flex items-center justify-center shadow-[0_4px_20px_rgba(205,160,50,0.3)]"
          >
            <Shield className="w-5 h-5 text-royal-950 font-bold" />
          </motion.div>
          <div>
            <span className="font-extrabold text-xl tracking-wider text-royal-950 dark:text-white group-hover:text-gold-500 transition-colors">
              P3RT
            </span>
            <span className="text-xs font-semibold block text-gold-500 tracking-widest uppercase -mt-1">
              PREMIUM
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#hero" className="text-sm font-medium hover:text-gold-500 transition-colors">
            Beranda
          </Link>
          <Link href="#katalog" className="text-sm font-medium hover:text-gold-500 transition-colors">
            Kandidat
          </Link>
          <Link href="#layanan" className="text-sm font-medium hover:text-gold-500 transition-colors">
            Layanan
          </Link>
          <Link href="#kontak" className="text-sm font-medium hover:text-gold-500 transition-colors">
            Hubungi Kami
          </Link>
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link 
            href="/admin" 
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border border-gold-500/30 text-gold-500 hover:bg-gold-500/10 transition-all duration-300"
          >
            <UserIcon className="w-4 h-4" />
            Portal Admin
          </Link>
          <Link 
            href="#kontak" 
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-premium-gold text-royal-950 shadow-[0_4px_20px_rgba(205,160,50,0.25)] hover:shadow-[0_4px_25px_rgba(205,160,50,0.4)] hover:scale-105 transition-all duration-300"
          >
            Konsultasi Gratis
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-gold-500" /> : <Menu className="w-6 h-6 text-gold-500" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-nav border-t border-white/5 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              <Link 
                href="#hero" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium py-2 border-b border-white/5 hover:text-gold-500 transition-colors"
              >
                Beranda
              </Link>
              <Link 
                href="#katalog" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium py-2 border-b border-white/5 hover:text-gold-500 transition-colors"
              >
                Kandidat
              </Link>
              <Link 
                href="#layanan" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium py-2 border-b border-white/5 hover:text-gold-500 transition-colors"
              >
                Layanan
              </Link>
              <Link 
                href="#kontak" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium py-2 border-b border-white/5 hover:text-gold-500 transition-colors"
              >
                Hubungi Kami
              </Link>
              <div className="flex flex-col gap-3 mt-4">
                <Link 
                  href="/admin" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-gold-500/30 text-gold-500 text-center font-medium"
                >
                  <UserIcon className="w-4 h-4" />
                  Portal Admin
                </Link>
                <Link 
                  href="#kontak" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 rounded-xl bg-premium-gold text-royal-950 text-center font-bold shadow-lg"
                >
                  Konsultasi Gratis
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
