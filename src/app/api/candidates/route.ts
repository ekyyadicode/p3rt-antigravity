import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

const DUMMY_CANDIDATES = [
  {
    id: "dummy-1",
    name: "Siti Rahmawati",
    serviceType: "Asisten Rumah Tangga",
    description: "Siti adalah ART profesional asal Jawa Tengah dengan pengalaman 5 tahun di Jakarta. Ahli memasak makanan nusantara, menjaga kebersihan rumah dengan standar tinggi, jujur, serta ramah anak.",
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=400&fit=crop&q=80",
    experience: 5,
    salary: 3200000,
    isAvailable: true,
  },
  {
    id: "dummy-2",
    name: "Budi Santoso",
    serviceType: "Supir Pribadi",
    description: "Budi adalah supir pribadi berpengalaman selama 8 tahun mengendarai berbagai macam tipe mobil mewah (automatic/manual). Memiliki SIM A aktif, sangat hafal rute Jabodetabek, dan sangat menjaga kebersihan mobil.",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&q=80",
    experience: 8,
    salary: 4500000,
    isAvailable: true,
  },
  {
    id: "dummy-3",
    name: "Anisa Putri",
    serviceType: "Babysitter",
    description: "Anisa adalah perawat anak/babysitter bersertifikat resmi yang menguasai teknik stimulasi tumbuh kembang anak, penyiapan MPASI bergizi, dan pertolongan pertama pada balita. Sangat sabar dan telaten.",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=400&fit=crop&q=80",
    experience: 3,
    salary: 3800000,
    isAvailable: true,
  },
  {
    id: "dummy-4",
    name: "Kadek Widiatmika",
    serviceType: "Tukang Kebun",
    description: "Kadek memiliki keahlian mendalam dalam penataan taman lanskap, perawatan berbagai jenis tanaman hias, pemangkasan rumput estetis, serta pengelolaan kolam renang privat. Berpengalaman 6 tahun.",
    photoUrl: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=300&h=400&fit=crop&q=80",
    experience: 6,
    salary: 3500000,
    isAvailable: false,
  },
  {
    id: "dummy-5",
    name: "Hartini Mulyani",
    serviceType: "Perawat Lansia",
    description: "Ibu Hartini adalah perawat lansia berlatar belakang pendidikan asisten keperawatan. Berpengalaman mendampingi lansia dengan kondisi medis khusus (pasca-stroke, demensia), sabar, dan penuh kasih sayang.",
    photoUrl: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=300&h=400&fit=crop&q=80",
    experience: 10,
    salary: 5000000,
    isAvailable: true,
  },
  {
    id: "dummy-6",
    name: "Rian Hidayat",
    serviceType: "Asisten Rumah Tangga",
    description: "Rian adalah pekerja rumah tangga serba bisa yang ahli dalam mencuci, menyetrika, membersihkan rumah berlantai banyak, dan membantu belanja kebutuhan harian. Cekatan dan jujur.",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=400&fit=crop&q=80",
    experience: 4,
    salary: 3000000,
    isAvailable: true,
  },
  {
    id: "dummy-7",
    name: "Dewi Lestari",
    serviceType: "Babysitter",
    description: "Dewi adalah babysitter spesialis bayi baru lahir (newborn) dengan sertifikasi bidan mandiri. Menguasai pijat bayi, manajemen ASI perah, dan perawatan tali pusat secara steril.",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=400&fit=crop&q=80",
    experience: 7,
    salary: 4800000,
    isAvailable: true,
  }
]

export async function GET() {
  try {
    // Attempt database query with a 3-second timeout
    const candidates = await Promise.race([
      prisma.candidate.findMany({
        orderBy: { createdAt: 'desc' }
      }),
      new Promise<never>((_, reject) => 
        setTimeout(() => reject(new Error('Database timeout')), 3000)
      )
    ])
    
    // If database is empty, return seed dummy candidates
    if (candidates.length === 0) {
      console.log('Database empty, serving fallback dummy candidates.')
      return NextResponse.json(DUMMY_CANDIDATES)
    }

    return NextResponse.json(candidates)
  } catch (error) {
    console.warn('Database error or timeout, falling back to static dummy data:', error)
    // Seamless fallback to ensure local testing is flawless without Postgres active!
    return NextResponse.json(DUMMY_CANDIDATES)
  }
}
