import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth-helpers'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const user = await requireAdmin()
    const body = await request.json()
    const { images, ...carData } = body

    // Normalize optional foreign keys: convert empty strings to null
    const normalizedCarData = {
      ...carData,
      brandId: carData.brandId && carData.brandId.trim() !== '' ? carData.brandId : null,
      modelId: carData.modelId && carData.modelId.trim() !== '' ? carData.modelId : null,
      categoryId: carData.categoryId && carData.categoryId.trim() !== '' ? carData.categoryId : null,
    }

    // Validate foreign keys if provided
    if (normalizedCarData.brandId) {
      const brandExists = await prisma.brand.findUnique({
        where: { id: normalizedCarData.brandId },
      })
      if (!brandExists) {
        return NextResponse.json(
          { error: `Brand with id ${normalizedCarData.brandId} does not exist` },
          { status: 400 }
        )
      }
    }

    if (normalizedCarData.modelId) {
      const modelExists = await prisma.model.findUnique({
        where: { id: normalizedCarData.modelId },
      })
      if (!modelExists) {
        return NextResponse.json(
          { error: `Model with id ${normalizedCarData.modelId} does not exist` },
          { status: 400 }
        )
      }
      // Ensure model belongs to the selected brand if brandId is also provided
      if (normalizedCarData.brandId && modelExists.brandId !== normalizedCarData.brandId) {
        return NextResponse.json(
          { error: 'Model does not belong to the selected brand' },
          { status: 400 }
        )
      }
    }

    if (normalizedCarData.categoryId) {
      const categoryExists = await prisma.category.findUnique({
        where: { id: normalizedCarData.categoryId },
      })
      if (!categoryExists) {
        return NextResponse.json(
          { error: `Category with id ${normalizedCarData.categoryId} does not exist` },
          { status: 400 }
        )
      }
    }

    const car = await prisma.car.create({
      data: {
        ...normalizedCarData,
        userId: user.id,
        images: {
          create: images.map((img: { url: string; publicId?: string }, index: number) => ({
            url: img.url,
            cloudinaryId: img.publicId,
            isPrimary: index === 0,
            order: index,
          })),
        },
      },
    })

    return NextResponse.json(car)
  } catch (error: any) {
    console.error('Error creating car:', error)
    
    // Handle foreign key constraint errors
    if (error.code === 'P2003') {
      return NextResponse.json(
        { error: 'Invalid foreign key reference. Please check that brand, model, or category exists.' },
        { status: 400 }
      )
    }
    
    // Handle other Prisma errors
    if (error.code && error.code.startsWith('P')) {
      return NextResponse.json(
        { error: error.meta?.cause || 'Database error occurred' },
        { status: 400 }
      )
    }
    
    return NextResponse.json({ error: 'Failed to create car' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    await requireAdmin()
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    const cars = await prisma.car.findMany({
      skip: (page - 1) * limit,
      take: limit,
      include: {
        images: true,
        user: {
          select: { name: true, email: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    const total = await prisma.car.count()

    return NextResponse.json({
      cars,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching cars:', error)
    return NextResponse.json({ error: 'Failed to fetch cars' }, { status: 500 })
  }
}

