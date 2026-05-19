'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Shield, Star, Search, MessageCircle, CheckCircle2, 
  Clock, Coins, Briefcase, Phone, ArrowRight, UserCheck, 
  Compass, Award, Sparkles, Filter, X
} from 'lucide-react'
import Navbar from '@/components/ui/Navbar'
import AntiGravityCard from '@/components/ui/AntiGravityCard'

interface Candidate {
  id: string
  name: string
  serviceType: string
  description: string
  photoUrl: string
  experience: number
  salary: number
  isAvailable: boolean
}

export default function Home() {
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [filteredCandidates, setFilteredCandidates] = useState<Candidate[]>([])
  const [loading, setLoading] = useState(true)
  
  // Filter States
  const [selectedService, setSelectedService] = useState('Semua')
  const [experienceRange, setExperienceRange] = useState('Semua')
  const [searchQuery, setSearchQuery] = useState('')

  // Conversational Form State
  const [formStep, setFormStep] = useState(0)
  const [formData, setFormData] = useState({
    serviceNeeded: '',
    experiencePreferred: '',
    budgetRange: '',
    name: '',
    phone: ''
  })

  // Load Candidates
  useEffect(() => {
    async function fetchCandidates() {
      try {
        const res = await fetch('/api/candidates')
        const data = await res.json()
        setCandidates(data)
        setFilteredCandidates(data)
      } catch (err) {
        console.error('Failed to load candidates:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchCandidates()
  }, [])

  // Filter Logic
  useEffect(() => {
    let result = candidates

    if (selectedService !== 'Semua') {
      result = result.filter(c => c.serviceType === selectedService)
    }

    if (experienceRange !== 'Semua') {
      if (experienceRange === '1-3') {
        result = result.filter(c => c.experience >= 1 && c.experience <= 3)
      } else if (experienceRange === '4-7') {
        result = result.filter(c => c.experience >= 4 && c.experience <= 7)
      } else if (experienceRange === '8+') {
        result = result.filter(c => c.experience >= 8)
      }
    }

    if (searchQuery.trim() !== '') {
      result = result.filter(c => 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    setFilteredCandidates(result)
  }, [selectedService, experienceRange, searchQuery, candidates])

  // WA Booking Handler
  const handleWABooking = (candidate: Candidate) => {
    const text = `Halo P3RT Premium, saya tertarik untuk memesan kandidat berikut:\n\n*Nama:* ${candidate.name}\n*Layanan:* ${candidate.serviceType}\n*Pengalaman:* ${candidate.experience} Tahun\n*Gaji Diharapkan:* Rp ${candidate.salary.toLocaleString('id-ID')}/bulan\n\nMohon informasi ketersediaan lebih lanjut.`
    const encodedText = encodeURIComponent(text)
    window.open(`https://wa.me/6281234567890?text=${encodedText}`, '_blank')
  }

  // Conversational Form Submit
  const handleConversationalSubmit = () => {
    const text = `Halo P3RT Premium, saya ingin mengajukan konsultasi pencarian pekerja:\n\n*Nama:* ${formData.name}\n*WhatsApp:* ${formData.phone}\n*Layanan yang Dibutuhkan:* ${formData.serviceNeeded}\n*Pengalaman:* ${formData.experiencePreferred}\n*Estimasi Budget:* ${formData.budgetRange}`
    const encodedText = encodeURIComponent(text)
    window.open(`https://wa.me/6281234567890?text=${encodedText}`, '_blank')
  }

  return (
    <main className="min-h-screen bg-royal-950 text-white relative overflow-hidden bg-premium-dark">
      {/* Anti-Gravity Floating Background Orbs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-blue-900/10 blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] rounded-full bg-gold-900/5 blur-[150px] pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute -bottom-10 left-1/3 w-[600px] h-[600px] rounded-full bg-indigo-900/10 blur-[180px] pointer-events-none animate-pulse" />

      <Navbar />

      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 px-6 md:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full z-10">
          
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold-500/20 bg-gold-500/5 text-gold-400 text-xs font-semibold tracking-wider uppercase w-fit">
              <Sparkles className="w-3.5 h-3.5" />
              Layanan Domestik Kelas Enterprise
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
              Penyalur Pekerja Rumah Tangga <br />
              <span className="text-premium-gold drop-shadow-[0_2px_10px_rgba(205,160,50,0.2)]">
                Berkualitas Premium
              </span>
            </h1>

            <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-xl">
              Kami menyalurkan tenaga kerja profesional bersertifikat resmi, mulai dari Asisten Rumah Tangga, Babysitter, hingga Supir Pribadi untuk kenyamanan dan keamanan hunian mewah Anda.
            </p>

            <div className="flex flex-wrap gap-4 mt-4">
              <a 
                href="#katalog" 
                className="px-8 py-4 rounded-2xl bg-premium-gold text-royal-950 font-bold shadow-[0_4px_30px_rgba(205,160,50,0.3)] hover:shadow-[0_4px_40px_rgba(205,160,50,0.5)] hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                Jelajahi Kandidat
                <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="#kontak" 
                className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md font-semibold hover:bg-white/10 hover:border-gold-500/30 transition-all duration-300 flex items-center gap-2"
              >
                Konsultasi Sekarang
              </a>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-white/5">
              <div>
                <h4 className="text-2xl md:text-3xl font-extrabold text-gold-400">99.8%</h4>
                <p className="text-xs text-slate-400 font-medium tracking-wider uppercase mt-1">Kepuasan Klien</p>
              </div>
              <div>
                <h4 className="text-2xl md:text-3xl font-extrabold text-gold-400">2,500+</h4>
                <p className="text-xs text-slate-400 font-medium tracking-wider uppercase mt-1">Pekerja Aktif</p>
              </div>
              <div>
                <h4 className="text-2xl md:text-3xl font-extrabold text-gold-400">100%</h4>
                <p className="text-xs text-slate-400 font-medium tracking-wider uppercase mt-1">Tersertifikasi</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Anti-Gravity Interactive Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative flex items-center justify-center h-[500px]"
          >
            {/* Center floating emblem */}
            <AntiGravityCard className="w-80 h-[380px] p-6 flex flex-col justify-between" floatDuration={4}>
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-gold-400" />
                </div>
                <div className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase">
                  Terverifikasi
                </div>
              </div>

              <div className="my-6">
                <h3 className="text-2xl font-bold text-premium-gold">Premium Care</h3>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  Semua pekerja telah melalui uji verifikasi identitas berlapis, tes kesehatan menyeluruh, dan sertifikasi keahlian domestik.
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full border-2 border-royal-950 bg-slate-700" />
                  <div className="w-8 h-8 rounded-full border-2 border-royal-950 bg-slate-600" />
                  <div className="w-8 h-8 rounded-full border-2 border-royal-950 bg-slate-500" />
                </div>
                <span className="text-xs text-slate-400 font-medium">Dipercaya oleh ribuan keluarga elit</span>
              </div>
            </AntiGravityCard>

            {/* Smaller satellite items orbiting with Framer motion */}
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                x: [0, 8, 0]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 right-12 glass-panel p-4 rounded-xl border border-white/10 flex items-center gap-3 shadow-xl"
            >
              <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center text-yellow-400">
                <Star className="w-4 h-4 fill-current" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Bintang 5</p>
                <p className="text-[10px] text-slate-400">Pekerjaan Sempurna</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ 
                y: [0, 15, 0],
                x: [0, -10, 0]
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-4 left-8 glass-panel p-4 rounded-xl border border-white/10 flex items-center gap-3 shadow-xl"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <UserCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Garansi Penyaluran</p>
                <p className="text-[10px] text-slate-400">Ganti Tanpa Biaya</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* CATALOG DYNAMIC SECTION */}
      <section id="katalog" className="py-24 px-6 md:px-12 bg-royal-950/40 relative">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white">
                Katalog <span className="text-premium-gold">Kandidat Unggulan</span>
              </h2>
              <p className="text-slate-400 text-lg mt-2 max-w-xl">
                Telusuri dan pilih kandidat berkualitas yang paling sesuai untuk menunjang segala kebutuhan domestik Anda.
              </p>
            </div>

            {/* Filter Toggle/Summary */}
            <div className="flex items-center gap-2 text-sm text-gold-400 font-semibold uppercase tracking-wider">
              <Filter className="w-4 h-4" />
              <span>{filteredCandidates.length} Pekerja Tersedia</span>
            </div>
          </div>

          {/* Filtering Controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Cari nama atau deskripsi..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:outline-none focus:border-gold-500/50 transition-all backdrop-blur-md"
              />
            </div>

            {/* Service Filter */}
            <div className="relative">
              <select 
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold-500/50 transition-all backdrop-blur-md appearance-none"
              >
                <option value="Semua" className="bg-royal-950">Layanan: Semua Kategori</option>
                <option value="Asisten Rumah Tangga" className="bg-royal-950">Asisten Rumah Tangga (ART)</option>
                <option value="Babysitter" className="bg-royal-950">Babysitter (Pengasuh Anak)</option>
                <option value="Supir Pribadi" className="bg-royal-950">Supir Pribadi</option>
                <option value="Tukang Kebun" className="bg-royal-950">Tukang Kebun</option>
                <option value="Perawat Lansia" className="bg-royal-950">Perawat Lansia</option>
              </select>
            </div>

            {/* Experience Filter */}
            <div className="relative">
              <select 
                value={experienceRange}
                onChange={(e) => setExperienceRange(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold-500/50 transition-all backdrop-blur-md appearance-none"
              >
                <option value="Semua" className="bg-royal-950">Pengalaman: Semua</option>
                <option value="1-3" className="bg-royal-950">Junior (1 - 3 Tahun)</option>
                <option value="4-7" className="bg-royal-950">Mid (4 - 7 Tahun)</option>
                <option value="8+" className="bg-royal-950">Senior (8+ Tahun)</option>
              </select>
            </div>
          </div>

          {/* Catalog Grid */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-12 h-12 border-4 border-gold-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filteredCandidates.length === 0 ? (
            <div className="text-center py-20 border border-white/10 rounded-2xl bg-white/5">
              <p className="text-slate-400 text-lg font-medium">Tidak ada kandidat yang cocok dengan kriteria filter Anda.</p>
              <button 
                onClick={() => { setSelectedService('Semua'); setExperienceRange('Semua'); setSearchQuery('') }}
                className="mt-4 px-6 py-2.5 bg-gold-500 text-royal-950 font-bold rounded-xl hover:bg-gold-400 transition"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCandidates.map((candidate, idx) => (
                <AntiGravityCard 
                  key={candidate.id} 
                  floatDuration={5 + (idx % 3)} 
                  className="flex flex-col h-full group"
                >
                  <div className="relative h-64 overflow-hidden rounded-t-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={candidate.photoUrl} 
                      alt={candidate.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-royal-950 via-transparent to-transparent" />
                    
                    {/* Availability Tag */}
                    <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${
                      candidate.isAvailable 
                        ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-400' 
                        : 'bg-rose-500/20 border border-rose-500/40 text-rose-400'
                    }`}>
                      {candidate.isAvailable ? 'Tersedia' : 'Sudah Dipesan'}
                    </span>

                    {/* Service Type Tag */}
                    <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-500/40 text-gold-300 text-xs font-bold">
                      {candidate.serviceType}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-gold-400 transition-colors">
                        {candidate.name}
                      </h3>
                      
                      <div className="flex gap-6 my-4 text-xs font-semibold text-slate-300">
                        <span className="flex items-center gap-1.5 text-gold-400">
                          <Briefcase className="w-3.5 h-3.5" />
                          {candidate.experience} Tahun Pengalaman
                        </span>
                        <span className="flex items-center gap-1.5 text-gold-400">
                          <Coins className="w-3.5 h-3.5" />
                          Rp {(candidate.salary / 1000000).toFixed(1)}jt /bln
                        </span>
                      </div>

                      <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
                        {candidate.description}
                      </p>
                    </div>

                    <button 
                      onClick={() => handleWABooking(candidate)}
                      disabled={!candidate.isAvailable}
                      className={`w-full mt-6 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 border transition-all duration-300 ${
                        candidate.isAvailable 
                          ? 'bg-transparent border-gold-500/30 text-gold-500 hover:bg-premium-gold hover:text-royal-950 hover:border-transparent shadow-lg' 
                          : 'bg-white/5 border-white/5 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <MessageCircle className="w-4 h-4" />
                      Pesan via WhatsApp
                    </button>
                  </div>
                </AntiGravityCard>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* VALUE PROPOSITION / FEATURES */}
      <section id="layanan" className="py-24 px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white">
              Sistem Pelayanan <span className="text-premium-gold">Paling Sempurna</span>
            </h2>
            <p className="text-slate-400 text-lg mt-4 leading-relaxed">
              Kami menetapkan tolok ukur keunggulan baru dengan menyeleksi kandidat terbaik secara ketat demi kepuasan hunian modern Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-gold-500/20 transition-all">
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Garansi Penuh 100%</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Kami memberikan garansi pergantian kandidat tanpa batasan kuota jika pekerja dinilai kurang cocok dalam 3 bulan pertama.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-gold-500/20 transition-all">
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 mb-6">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Penyaluran Instan</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Dapatkan kandidat andalan hanya dalam waktu 24-48 jam setelah melakukan pemesanan dan verifikasi profil lengkap secara online.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-gold-500/20 transition-all">
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Sertifikasi & Pelatihan</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Seluruh tenaga kerja dididik dan dilatih di pusat pelatihan profesional terakreditasi sebelum disalurkan ke klien kami.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONVERSATIONAL CONTACT FORM */}
      <section id="kontak" className="py-24 px-6 md:px-12 bg-royal-950/40 relative">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white">
              Cari Asisten <span className="text-premium-gold">Impian Anda</span>
            </h2>
            <p className="text-slate-400 text-lg mt-2">
              Lengkapi formulir interaktif di bawah untuk mencocokkan kriteria kebutuhan hunian Anda.
            </p>
          </div>

          <div className="glass-panel rounded-3xl border border-white/10 p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-premium-gold" />
            
            {/* Steps Navigation UI */}
            <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-6">
              <span className="text-xs font-bold text-gold-400 tracking-wider uppercase">
                LANGKAH {formStep + 1} DARI 5
              </span>
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4].map((step) => (
                  <div 
                    key={step} 
                    className={`w-6 h-1 rounded-full transition-colors ${
                      step <= formStep ? 'bg-gold-500' : 'bg-white/10'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Conversation Flow */}
            <AnimatePresence mode="wait">
              {formStep === 0 && (
                <motion.div
                  key="step-0"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-6"
                >
                  <h3 className="text-2xl font-bold text-white">
                    Pekerja domestik apa yang sedang Anda butuhkan saat ini?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      'Asisten Rumah Tangga',
                      'Babysitter',
                      'Supir Pribadi',
                      'Tukang Kebun',
                      'Perawat Lansia'
                    ].map((service) => (
                      <button
                        key={service}
                        onClick={() => {
                          setFormData({ ...formData, serviceNeeded: service })
                          setFormStep(1)
                        }}
                        className={`p-4 rounded-xl text-left font-semibold border transition-all duration-300 ${
                          formData.serviceNeeded === service 
                            ? 'bg-premium-gold text-royal-950 border-transparent shadow-lg scale-102' 
                            : 'bg-white/5 border-white/10 hover:border-gold-500/30'
                        }`}
                      >
                        {service}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {formStep === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-6"
                >
                  <h3 className="text-2xl font-bold text-white">
                    Berapa lama standar pengalaman kerja minimum yang Anda inginkan?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { label: 'Junior (1 - 3 Tahun)', val: '1-3 Tahun' },
                      { label: 'Mid (4 - 7 Tahun)', val: '4-7 Tahun' },
                      { label: 'Senior (8+ Tahun)', val: '8+ Tahun' }
                    ].map((exp) => (
                      <button
                        key={exp.val}
                        onClick={() => {
                          setFormData({ ...formData, experiencePreferred: exp.val })
                          setFormStep(2)
                        }}
                        className={`p-5 rounded-xl text-center font-semibold border transition-all duration-300 ${
                          formData.experiencePreferred === exp.val 
                            ? 'bg-premium-gold text-royal-950 border-transparent shadow-lg scale-102' 
                            : 'bg-white/5 border-white/10 hover:border-gold-500/30'
                        }`}
                      >
                        {exp.label}
                      </button>
                    ))}
                  </div>
                  <button 
                    onClick={() => setFormStep(0)}
                    className="text-xs text-slate-400 hover:text-white mt-4 underline text-left"
                  >
                    Kembali ke langkah sebelumnya
                  </button>
                </motion.div>
              )}

              {formStep === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-6"
                >
                  <h3 className="text-2xl font-bold text-white">
                    Berapa estimasi kisaran budget gaji bulanan yang disediakan?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      'Rp 3 - 4 Juta',
                      'Rp 4.5 - 6 Juta',
                      'Diatas Rp 6 Juta'
                    ].map((budget) => (
                      <button
                        key={budget}
                        onClick={() => {
                          setFormData({ ...formData, budgetRange: budget })
                          setFormStep(3)
                        }}
                        className={`p-5 rounded-xl text-center font-semibold border transition-all duration-300 ${
                          formData.budgetRange === budget 
                            ? 'bg-premium-gold text-royal-950 border-transparent shadow-lg' 
                            : 'bg-white/5 border-white/10 hover:border-gold-500/30'
                        }`}
                      >
                        {budget}
                      </button>
                    ))}
                  </div>
                  <button 
                    onClick={() => setFormStep(1)}
                    className="text-xs text-slate-400 hover:text-white mt-4 underline text-left"
                  >
                    Kembali ke langkah sebelumnya
                  </button>
                </motion.div>
              )}

              {formStep === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-6"
                >
                  <h3 className="text-2xl font-bold text-white">
                    Bagaimana kami harus memanggil nama Anda?
                  </h3>
                  <input 
                    type="text" 
                    placeholder="Masukkan nama lengkap Anda..." 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-gold-500 text-white placeholder-slate-500 font-medium"
                    autoFocus
                  />
                  <div className="flex justify-between items-center mt-4">
                    <button 
                      onClick={() => setFormStep(2)}
                      className="text-xs text-slate-400 hover:text-white underline"
                    >
                      Kembali
                    </button>
                    <button 
                      onClick={() => { if (formData.name.trim()) setFormStep(4) }}
                      disabled={!formData.name.trim()}
                      className="px-6 py-3 bg-premium-gold text-royal-950 font-bold rounded-xl shadow-lg disabled:opacity-50"
                    >
                      Lanjut
                    </button>
                  </div>
                </motion.div>
              )}

              {formStep === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-6"
                >
                  <h3 className="text-2xl font-bold text-white">
                    Berapa nomor WhatsApp Anda untuk kami hubungi?
                  </h3>
                  <input 
                    type="tel" 
                    placeholder="Contoh: 081234567890" 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-gold-500 text-white placeholder-slate-500 font-medium"
                    autoFocus
                  />
                  <div className="flex justify-between items-center mt-4">
                    <button 
                      onClick={() => setFormStep(3)}
                      className="text-xs text-slate-400 hover:text-white underline"
                    >
                      Kembali
                    </button>
                    <button 
                      onClick={() => { if (formData.phone.trim()) handleConversationalSubmit() }}
                      disabled={!formData.phone.trim()}
                      className="px-8 py-3.5 bg-premium-gold text-royal-950 font-extrabold rounded-xl shadow-xl flex items-center gap-2 hover:scale-105 transition disabled:opacity-50"
                    >
                      <Phone className="w-4 h-4 fill-current" />
                      Kirim via WhatsApp
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-white/5 px-6 bg-dark-bg text-slate-500 text-sm text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-gold-500" />
            <span className="font-bold text-white">P3RT Premium Enterprise</span>
          </div>
          <p>© 2026 P3RT Premium. Hak Cipta Dilindungi Undang-Undang. Dirancang secara eksklusif dengan Efek Anti-Gravity.</p>
        </div>
      </footer>

    </main>
  )
}
