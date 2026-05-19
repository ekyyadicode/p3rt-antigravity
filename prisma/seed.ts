import { PrismaClient } from '@prisma/client'
import { faker } from '@faker-js/faker'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // 1. Seed Users (Admins)
  console.log('Seeding users...')
  const hashedSuperAdminPassword = await bcrypt.hash('superadmin123', 10)
  const superAdmin = await prisma.user.upsert({
    where: { email: 'super@p3rt.local' },
    update: {},
    create: {
      name: 'Super Admin P3RT',
      email: 'super@p3rt.local',
      password: hashedSuperAdminPassword,
      role: 'SUPER_ADMIN',
    },
  })

  const hashedAdminPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@p3rt.local' },
    update: {},
    create: {
      name: 'Admin P3RT',
      email: 'admin@p3rt.local',
      password: hashedAdminPassword,
      role: 'ADMIN',
    },
  })

  console.log(`Created users: ${superAdmin.email} (Super Admin), ${admin.email} (Admin)`)

  // 2. Seed Candidates
  console.log('Seeding candidates...')
  await prisma.candidate.deleteMany() // Clear existing for fresh seed
  
  const services = ['Asisten Rumah Tangga', 'Babysitter', 'Supir Pribadi', 'Tukang Kebun', 'Perawat Lansia']
  
  const candidatesData = Array.from({ length: 20 }).map((_, index) => {
    const name = faker.person.fullName()
    // Use picsum.photos with custom seed to ensure reliable loading and variation
    const photoUrl = `https://picsum.photos/seed/${index + 10}/300/400`
    
    return {
      name,
      serviceType: faker.helpers.arrayElement(services),
      description: `Profesional berpengalaman dengan komitmen tinggi dalam memberikan pelayanan terbaik. Siap bekerja keras, jujur, disiplin, dan memiliki sertifikasi pelatihan resmi di bidangnya. Memiliki keahlian khusus dalam mengelola kebutuhan rumah tangga secara efektif.`,
      photoUrl,
      experience: faker.number.int({ min: 1, max: 15 }),
      salary: faker.number.int({ min: 2500000, max: 8000000 }),
      isAvailable: faker.datatype.boolean(0.8), // 80% chance of being available
    }
  })

  const candidates = await prisma.candidate.createMany({
    data: candidatesData,
  })

  console.log(`Created ${candidates.count} dummy candidates.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
