import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { auth } from '@/auth'

// Helper to check if logged in as Admin or Super Admin
async function checkAuth() {
  const session = await auth()
  if (!session) return null
  return session
}

export async function POST(req: Request) {
  try {
    const session = await checkAuth()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { name, serviceType, description, photoUrl, experience, salary, isAvailable } = await req.json()
    
    if (!name || !serviceType || !description || !photoUrl || experience === undefined || !salary) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const candidate = await prisma.candidate.create({
      data: {
        name,
        serviceType,
        description,
        photoUrl,
        experience: Number(experience),
        salary: Number(salary),
        isAvailable: isAvailable ?? true
      }
    })

    return NextResponse.json(candidate)
  } catch (error) {
    console.error('Failed to create candidate:', error)
    return NextResponse.json({ error: 'Gagal membuat kandidat baru.' }, { status: 500 })
  }
}

export async function PUT(req: Request) {
  try {
    const session = await checkAuth()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id, name, serviceType, description, photoUrl, experience, salary, isAvailable } = await req.json()
    
    if (!id || !name || !serviceType || !description || !photoUrl || experience === undefined || !salary) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const candidate = await prisma.candidate.update({
      where: { id },
      data: {
        name,
        serviceType,
        description,
        photoUrl,
        experience: Number(experience),
        salary: Number(salary),
        isAvailable: isAvailable ?? true
      }
    })

    return NextResponse.json(candidate)
  } catch (error) {
    console.error('Failed to update candidate:', error)
    return NextResponse.json({ error: 'Gagal mengubah data kandidat.' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await checkAuth()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { url } = req
    const { searchParams } = new URL(url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Missing candidate ID' }, { status: 400 })
    }

    await prisma.candidate.delete({
      where: { id }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to delete candidate:', error)
    return NextResponse.json({ error: 'Gagal menghapus kandidat.' }, { status: 500 })
  }
}
