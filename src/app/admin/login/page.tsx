'use client'

import React, { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Shield, Lock, Mail, ArrowRight, AlertCircle } from 'lucide-react'
import { motion } from 'framer-motion'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await signIn('credentials', {
        email,
        password,
        redirect: false
      })

      if (res?.error) {
        setError('Email atau password salah.')
      } else {
        router.push('/admin/dashboard')
        router.refresh()
      }
    } catch (err) {
      setError('Terjadi kesalahan sistem.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-royal-950 bg-premium-dark flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-blue-900/10 blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gold-900/5 blur-[100px] pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />

      <div className="w-full max-w-md z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="glass-panel rounded-3xl border border-white/10 p-8 shadow-2xl relative overflow-hidden"
        >
          {/* Top Indicator */}
          <div className="absolute top-0 left-0 w-full h-1 bg-premium-gold" />

          {/* Logo & Header */}
          <div className="flex flex-col items-center mb-8">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-14 h-14 rounded-2xl bg-premium-gold flex items-center justify-center shadow-[0_4px_25px_rgba(205,160,50,0.35)] mb-4"
            >
              <Shield className="w-7 h-7 text-royal-950" />
            </motion.div>
            <h2 className="text-2xl font-extrabold text-white tracking-wide">PORTAL ADMINISTRATOR</h2>
            <p className="text-xs text-gold-400 font-semibold tracking-widest uppercase mt-1">P3RT Premium Enterprise</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-300 tracking-wider uppercase mb-2">
                Alamat Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" />
                <input 
                  type="email" 
                  required
                  placeholder="admin@p3rt.local" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-gold-500/50 text-white placeholder-slate-500 text-sm transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 tracking-wider uppercase mb-2">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-gold-500/50 text-white placeholder-slate-500 text-sm transition-all"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 rounded-xl bg-premium-gold text-royal-950 font-bold shadow-lg hover:shadow-xl hover:scale-102 flex items-center justify-center gap-2 mt-4 transition-all duration-300 disabled:opacity-50"
            >
              {loading ? 'Menghubungkan...' : 'Masuk Dashboard'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          {/* Fallback accounts helper for localhost testing */}
          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <p className="text-xs text-slate-400 font-semibold mb-2">Akun Uji Coba Lokal:</p>
            <div className="text-[10px] text-slate-500 flex flex-col gap-1.5 font-mono">
              <p>Super Admin: <span className="text-slate-300">super@p3rt.local</span> / <span className="text-slate-300">superadmin123</span></p>
              <p>Regular Admin: <span className="text-slate-300">admin@p3rt.local</span> / <span className="text-slate-300">admin123</span></p>
            </div>
          </div>

        </motion.div>
      </div>
    </main>
  )
}
