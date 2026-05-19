'use client'

import React, { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { 
  Shield, Users, Briefcase, Plus, Trash2, Edit2, 
  LogOut, Lock, Search, ArrowUpDown, Check, X, 
  AlertCircle, Sparkles, User, Database
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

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

interface AdminUser {
  id: string
  name: string
  email: string
  role: string
  createdAt: string
}

export default function AdminDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()

  // State Management
  const [activeTab, setActiveTab] = useState<'candidates' | 'admins'>('candidates')
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [admins, setAdmins] = useState<AdminUser[]>([])
  const [loadingCandidates, setLoadingCandidates] = useState(true)
  const [loadingAdmins, setLoadingAdmins] = useState(true)

  // Search & Sorting States
  const [candSearch, setCandSearch] = useState('')
  const [candSortField, setCandSortField] = useState<'name' | 'salary' | 'experience'>('name')
  const [candSortOrder, setCandSortOrder] = useState<'asc' | 'desc'>('asc')

  // Modals State
  const [candidateModalOpen, setCandidateModalOpen] = useState(false)
  const [currentCandidate, setCurrentCandidate] = useState<Partial<Candidate> | null>(null)
  
  const [adminModalOpen, setAdminModalOpen] = useState(false)
  const [newAdmin, setNewAdmin] = useState({ name: '', email: '', password: '', role: 'ADMIN' })
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  // Check auth and redirect if needed
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/admin/login')
    }
  }, [status, router])

  // Fetch Data
  const fetchCandidates = async () => {
    try {
      setLoadingCandidates(true)
      const res = await fetch('/api/candidates')
      const data = await res.json()
      setCandidates(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoadingCandidates(false)
    }
  }

  const fetchAdmins = async () => {
    if (session?.user?.role !== 'SUPER_ADMIN') return
    try {
      setLoadingAdmins(true)
      const res = await fetch('/api/admin/users')
      const data = await res.json()
      if (res.ok) {
        setAdmins(data)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoadingAdmins(false)
    }
  }

  useEffect(() => {
    if (session) {
      fetchCandidates()
      fetchAdmins()
    }
  }, [session])

  // Candidate CRUD Operations
  const handleSaveCandidate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentCandidate?.name || !currentCandidate.serviceType || !currentCandidate.description || !currentCandidate.photoUrl || currentCandidate.experience === undefined || !currentCandidate.salary) {
      setErrorMsg('Semua data kandidat harus diisi.')
      return
    }

    try {
      const method = currentCandidate.id ? 'PUT' : 'POST'
      const res = await fetch('/api/admin/candidates', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentCandidate)
      })

      if (res.ok) {
        setSuccessMsg(currentCandidate.id ? 'Kandidat berhasil diubah!' : 'Kandidat baru berhasil ditambahkan!')
        fetchCandidates()
        setCandidateModalOpen(false)
        setCurrentCandidate(null)
      } else {
        const err = await res.json()
        setErrorMsg(err.error || 'Gagal menyimpan kandidat.')
      }
    } catch (err) {
      setErrorMsg('Kesalahan jaringan.')
    }
  }

  const handleDeleteCandidate = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus kandidat ini?')) return
    try {
      const res = await fetch(`/api/admin/candidates?id=${id}`, { method: 'DELETE' })
      if (res.ok) {
        setSuccessMsg('Kandidat berhasil dihapus!')
        fetchCandidates()
      }
    } catch (err) {
      setErrorMsg('Gagal menghapus kandidat.')
    }
  }

  // Admin CRUD Operations
  const handleSaveAdmin = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    if (!newAdmin.name || !newAdmin.email || !newAdmin.password || !newAdmin.role) {
      setErrorMsg('Semua data admin harus diisi.')
      return
    }

    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAdmin)
      })

      if (res.ok) {
        setSuccessMsg('Admin baru berhasil didaftarkan!')
        fetchAdmins()
        setAdminModalOpen(false)
        setNewAdmin({ name: '', email: '', password: '', role: 'ADMIN' })
      } else {
        const err = await res.json()
        setErrorMsg(err.error || 'Gagal mendaftarkan admin.')
      }
    } catch (err) {
      setErrorMsg('Kesalahan jaringan.')
    }
  }

  const handleDeleteAdmin = async (id: string) => {
    if (id === session?.user?.id) {
      alert('Anda tidak bisa menghapus akun Anda sendiri.')
      return
    }
    if (!confirm('Apakah Anda yakin ingin menghapus admin ini?')) return
    try {
      const res = await fetch(`/api/admin/users?id=${id}`, { method: 'DELETE' })
      if (res.ok) {
        setSuccessMsg('Admin berhasil dihapus!')
        fetchAdmins()
      }
    } catch (err) {
      setErrorMsg('Gagal menghapus admin.')
    }
  }

  // Sorting Handler
  const sortedCandidates = [...candidates].filter(c => 
    c.name.toLowerCase().includes(candSearch.toLowerCase()) || 
    c.serviceType.toLowerCase().includes(candSearch.toLowerCase())
  ).sort((a, b) => {
    let aVal = a[candSortField]
    let bVal = b[candSortField]
    if (typeof aVal === 'string') {
      return candSortOrder === 'asc' 
        ? (aVal as string).localeCompare(bVal as string) 
        : (bVal as string).localeCompare(aVal as string)
    } else {
      return candSortOrder === 'asc'
        ? (aVal as number) - (bVal as number)
        : (bVal as number) - (aVal as number)
    }
  })

  const toggleSort = (field: 'name' | 'salary' | 'experience') => {
    if (candSortField === field) {
      setCandSortOrder(candSortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setCandSortField(field)
      setCandSortOrder('asc')
    }
  }

  // Loading Screen
  if (status === 'loading') {
    return (
      <main className="min-h-screen bg-royal-950 bg-premium-dark flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-gold-500 border-t-transparent rounded-full animate-spin" />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-royal-950 bg-premium-dark text-white relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-900/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-gold-900/5 blur-[150px] pointer-events-none" />

      {/* DASHBOARD HEADER */}
      <header className="border-b border-white/5 py-5 px-8 glass-panel relative z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-premium-gold flex items-center justify-center shadow-lg">
              <Shield className="w-5 h-5 text-royal-950 font-bold" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-wider">P3RT ENTERPRISE</h1>
              <p className="text-[10px] text-gold-400 font-semibold tracking-widest uppercase -mt-0.5">Control Center</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-sm font-semibold">{session?.user?.name}</span>
              <span className="text-xs text-gold-400 font-semibold uppercase tracking-wider">{session?.user?.role}</span>
            </div>
            <button 
              onClick={() => signOut({ callbackUrl: '/admin/login' })}
              className="p-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-rose-500/10 hover:border-rose-500/20 text-slate-300 hover:text-rose-400 transition"
              title="Keluar"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* DASHBOARD CONTENT CONTAINER */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 relative z-10">
        
        {/* Alerts Popup */}
        <AnimatePresence>
          {successMsg && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-8 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm flex justify-between items-center"
            >
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>{successMsg}</span>
              </div>
              <button onClick={() => setSuccessMsg('')}><X className="w-4 h-4" /></button>
            </motion.div>
          )}

          {errorMsg && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-8 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm flex justify-between items-center"
            >
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                <span>{errorMsg}</span>
              </div>
              <button onClick={() => setErrorMsg('')}><X className="w-4 h-4" /></button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dashboard Tabs & Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10 border-b border-white/5 pb-6">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('candidates')}
              className={`px-5 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 transition ${
                activeTab === 'candidates' 
                  ? 'bg-premium-gold text-royal-950 shadow-md' 
                  : 'bg-white/5 hover:bg-white/10 text-slate-300'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              Kelola Kandidat
            </button>
            <button
              onClick={() => setActiveTab('admins')}
              className={`px-5 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 transition ${
                activeTab === 'admins' 
                  ? 'bg-premium-gold text-royal-950 shadow-md' 
                  : 'bg-white/5 hover:bg-white/10 text-slate-300'
              }`}
            >
              <Users className="w-4 h-4" />
              Kelola Admin System
            </button>
          </div>

          <div>
            {activeTab === 'candidates' && (
              <button
                onClick={() => {
                  setCurrentCandidate({
                    name: '',
                    serviceType: 'Asisten Rumah Tangga',
                    description: '',
                    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=400&fit=crop&q=80',
                    experience: 1,
                    salary: 3000000,
                    isAvailable: true
                  })
                  setCandidateModalOpen(true)
                }}
                className="px-5 py-3 rounded-xl bg-gold-500 text-royal-950 hover:bg-gold-400 font-bold text-sm flex items-center gap-2 shadow-lg"
              >
                <Plus className="w-4 h-4" />
                Tambah Kandidat
              </button>
            )}

            {activeTab === 'admins' && session?.user?.role === 'SUPER_ADMIN' && (
              <button
                onClick={() => setAdminModalOpen(true)}
                className="px-5 py-3 rounded-xl bg-gold-500 text-royal-950 hover:bg-gold-400 font-bold text-sm flex items-center gap-2 shadow-lg"
              >
                <Plus className="w-4 h-4" />
                Daftarkan Admin Baru
              </button>
            )}
          </div>
        </div>

        {/* TAB CONTENT: CANDIDATES */}
        {activeTab === 'candidates' && (
          <div>
            {/* Search Bar */}
            <div className="relative mb-6 max-w-md">
              <Search className="absolute left-4 top-3 w-5 h-5 text-slate-500" />
              <input 
                type="text" 
                placeholder="Cari kandidat berdasarkan nama/layanan..." 
                value={candSearch}
                onChange={(e) => setCandSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold-500 transition text-sm"
              />
            </div>

            {/* Candidates Data Grid Table */}
            <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-400 text-xs font-bold uppercase tracking-wider bg-white/5">
                      <th className="py-4 px-6">Foto & Nama</th>
                      <th className="py-4 px-6">Layanan</th>
                      <th className="py-4 px-6 cursor-pointer hover:text-white transition" onClick={() => toggleSort('experience')}>
                        <div className="flex items-center gap-1.5">
                          Pengalaman
                          <ArrowUpDown className="w-3.5 h-3.5" />
                        </div>
                      </th>
                      <th className="py-4 px-6 cursor-pointer hover:text-white transition" onClick={() => toggleSort('salary')}>
                        <div className="flex items-center gap-1.5">
                          Estimasi Gaji
                          <ArrowUpDown className="w-3.5 h-3.5" />
                        </div>
                      </th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loadingCandidates && (
                      <tr>
                        <td colSpan={6} className="text-center py-20 text-slate-400">
                          Mengambil data kandidat...
                        </td>
                      </tr>
                    )}

                    {!loadingCandidates && sortedCandidates.length === 0 && (
                      <tr>
                        <td colSpan={6} className="text-center py-20 text-slate-400">
                          Tidak ada data kandidat.
                        </td>
                      </tr>
                    )}

                    {!loadingCandidates && sortedCandidates.length > 0 && (
                      sortedCandidates.map((cand) => (
                        <tr key={cand.id} className="border-b border-white/5 hover:bg-white/[0.02] transition">
                          <td className="py-4 px-6 flex items-center gap-4">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={cand.photoUrl} alt={cand.name} className="w-10 h-10 rounded-xl object-cover" />
                            <span className="font-bold text-slate-200">{cand.name}</span>
                          </td>
                          <td className="py-4 px-6 text-sm text-slate-300 font-semibold">{cand.serviceType}</td>
                          <td className="py-4 px-6 text-sm text-slate-300">{cand.experience} Tahun</td>
                          <td className="py-4 px-6 text-sm text-gold-400 font-bold">
                            Rp {cand.salary.toLocaleString('id-ID')}
                          </td>
                          <td className="py-4 px-6">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                              cand.isAvailable 
                                ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' 
                                : 'bg-rose-500/10 border border-rose-500/30 text-rose-400'
                            }`}>
                              {cand.isAvailable ? 'Tersedia' : 'Dipesan'}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-right">
                            <div className="flex justify-end gap-3">
                              <button 
                                onClick={() => {
                                  setCurrentCandidate(cand)
                                  setCandidateModalOpen(true)
                                }}
                                className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-gold-500/30 hover:bg-gold-500/10 text-slate-300 hover:text-gold-400 transition"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => handleDeleteCandidate(cand.id)}
                                className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-rose-500/30 hover:bg-rose-500/10 text-slate-300 hover:text-rose-400 transition"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT: ADMINS (SUPER_ADMIN ONLY SECURED VIEW) */}
        {activeTab === 'admins' && (
          <div>
            {session?.user?.role !== 'SUPER_ADMIN' ? (
              /* SECURED VIEW FOR STANDARD ADMIN */
              <div className="text-center py-20 border border-white/10 rounded-2xl bg-white/5 max-w-xl mx-auto">
                <Lock className="w-12 h-12 text-gold-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Akses Terbatas</h3>
                <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
                  Hanya akun dengan peran <span className="text-gold-400 font-semibold">Super Admin</span> yang memiliki wewenang penuh untuk melakukan manajemen penambahan dan penghapusan admin sistem lainnya.
                </p>
              </div>
            ) : (
              /* FULL ADMIN CRUD LIST FOR SUPER ADMIN */
              <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-slate-400 text-xs font-bold uppercase tracking-wider bg-white/5">
                        <th className="py-4 px-6">Nama Admin</th>
                        <th className="py-4 px-6">Alamat Email</th>
                        <th className="py-4 px-6">Peran (Role)</th>
                        <th className="py-4 px-6">Tanggal Dibuat</th>
                        <th className="py-4 px-6 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loadingAdmins ? (
                        <tr>
                          <td colSpan={5} className="text-center py-20 text-slate-400">
                            Mengambil data admin system...
                          </td>
                        </tr>
                      ) : (
                        admins.map((adm) => (
                          <tr key={adm.id} className="border-b border-white/5 hover:bg-white/[0.02] transition">
                            <td className="py-4 px-6 font-bold text-slate-200">{adm.name}</td>
                            <td className="py-4 px-6 text-slate-300">{adm.email}</td>
                            <td className="py-4 px-6">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                                adm.role === 'SUPER_ADMIN' 
                                  ? 'bg-amber-500/10 border border-amber-500/30 text-gold-400 font-bold' 
                                  : 'bg-blue-500/10 border border-blue-500/30 text-blue-400'
                              }`}>
                                {adm.role}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-sm text-slate-400">
                              {new Date(adm.createdAt).toLocaleDateString('id-ID')}
                            </td>
                            <td className="py-4 px-6 text-right">
                              <button 
                                onClick={() => handleDeleteAdmin(adm.id)}
                                disabled={adm.id === session?.user?.id}
                                className={`p-2 rounded-lg bg-white/5 border border-white/10 transition ${
                                  adm.id === session?.user?.id 
                                    ? 'opacity-30 cursor-not-allowed text-slate-600' 
                                    : 'hover:border-rose-500/30 hover:bg-rose-500/10 text-slate-300 hover:text-rose-400'
                                }`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* MODAL: ADD / EDIT CANDIDATE */}
      <AnimatePresence>
        {candidateModalOpen && currentCandidate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="glass-panel border border-white/10 rounded-3xl w-full max-w-lg p-8 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-premium-gold" />
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">
                  {currentCandidate.id ? 'Ubah Profil Kandidat' : 'Tambah Kandidat Baru'}
                </h3>
                <button onClick={() => setCandidateModalOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveCandidate} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Nama Lengkap</label>
                  <input 
                    type="text" 
                    required
                    value={currentCandidate.name || ''} 
                    onChange={(e) => setCurrentCandidate({ ...currentCandidate, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold-500 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Jenis Layanan</label>
                    <select 
                      value={currentCandidate.serviceType || 'Asisten Rumah Tangga'} 
                      onChange={(e) => setCurrentCandidate({ ...currentCandidate, serviceType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold-500 text-sm appearance-none"
                    >
                      <option value="Asisten Rumah Tangga" className="bg-royal-950">ART</option>
                      <option value="Babysitter" className="bg-royal-950">Babysitter</option>
                      <option value="Supir Pribadi" className="bg-royal-950">Supir Pribadi</option>
                      <option value="Tukang Kebun" className="bg-royal-950">Tukang Kebun</option>
                      <option value="Perawat Lansia" className="bg-royal-950">Perawat Lansia</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Pengalaman (Tahun)</label>
                    <input 
                      type="number" 
                      required
                      min={1} 
                      max={30}
                      value={currentCandidate.experience === undefined ? '' : currentCandidate.experience} 
                      onChange={(e) => setCurrentCandidate({ ...currentCandidate, experience: Number(e.target.value) })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold-500 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Gaji Per Bulan (Rp)</label>
                    <input 
                      type="number" 
                      required
                      min={1000000}
                      value={currentCandidate.salary || ''} 
                      onChange={(e) => setCurrentCandidate({ ...currentCandidate, salary: Number(e.target.value) })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Foto URL</label>
                    <input 
                      type="text" 
                      required
                      value={currentCandidate.photoUrl || ''} 
                      onChange={(e) => setCurrentCandidate({ ...currentCandidate, photoUrl: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold-500 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Deskripsi Profil / Riwayat</label>
                  <textarea 
                    required
                    rows={4}
                    value={currentCandidate.description || ''} 
                    onChange={(e) => setCurrentCandidate({ ...currentCandidate, description: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold-500 text-sm"
                  />
                </div>

                <div className="flex items-center gap-2.5 my-2">
                  <input 
                    type="checkbox" 
                    id="isAvailable" 
                    checked={currentCandidate.isAvailable ?? true}
                    onChange={(e) => setCurrentCandidate({ ...currentCandidate, isAvailable: e.target.checked })}
                    className="w-4 h-4 rounded accent-gold-500 cursor-pointer"
                  />
                  <label htmlFor="isAvailable" className="text-sm font-semibold text-slate-300 cursor-pointer">Kandidat tersedia untuk dipesan</label>
                </div>

                <div className="flex justify-end gap-3 mt-4">
                  <button 
                    type="button" 
                    onClick={() => setCandidateModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-slate-300 text-sm font-bold"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit" 
                    className="px-6 py-2.5 bg-premium-gold text-royal-950 font-bold rounded-xl text-sm shadow-md"
                  >
                    Simpan Kandidat
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: ADD ADMIN */}
      <AnimatePresence>
        {adminModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="glass-panel border border-white/10 rounded-3xl w-full max-w-md p-8 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-premium-gold" />
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">Daftarkan Admin Baru</h3>
                <button onClick={() => setAdminModalOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveAdmin} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Nama Admin</label>
                  <input 
                    type="text" 
                    required
                    value={newAdmin.name} 
                    onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Alamat Email</label>
                  <input 
                    type="email" 
                    required
                    value={newAdmin.email} 
                    onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Kata Sandi</label>
                  <input 
                    type="password" 
                    required
                    value={newAdmin.password} 
                    onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Peran (Role)</label>
                  <select 
                    value={newAdmin.role} 
                    onChange={(e) => setNewAdmin({ ...newAdmin, role: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold-500 text-sm appearance-none"
                  >
                    <option value="ADMIN" className="bg-royal-950">ADMIN (Hanya Kelola Kandidat)</option>
                    <option value="SUPER_ADMIN" className="bg-royal-950">SUPER ADMIN (Semua Fitur + Manajemen Admin)</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 mt-4">
                  <button 
                    type="button" 
                    onClick={() => setAdminModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-slate-300 text-sm font-bold"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit" 
                    className="px-6 py-2.5 bg-premium-gold text-royal-950 font-bold rounded-xl text-sm shadow-md"
                  >
                    Simpan Admin
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </main>
  )
}
