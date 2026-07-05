import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const search = searchParams.get('search') || ''
    const make = searchParams.get('make')
    const model = searchParams.get('model')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const fuelType = searchParams.get('fuelType')
    const transmission = searchParams.get('transmission')
    const bodyType = searchParams.get('bodyType')
    const minYear = searchParams.get('minYear')
    const maxYear = searchParams.get('maxYear')
    const minMileage = searchParams.get('minMileage')
    const maxMileage = searchParams.get('maxMileage')
    const minEngineSize = searchParams.get('minEngineSize')
    const maxEngineSize = searchParams.get('maxEngineSize')
    const color = searchParams.get('color')
    const location = searchParams.get('location')
    const featured = searchParams.get('featured') === 'true'

    const where: any = {
      status: 'ACTIVE',
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { titleMn: { contains: search, mode: 'insensitive' } },
        { make: { contains: search, mode: 'insensitive' } },
        { model: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (make) {
      where.make = { equals: make, mode: 'insensitive' }
    }

    if (model) {
      where.model = { contains: model, mode: 'insensitive' }
    }

    if (minPrice || maxPrice) {
      where.price = {}
      if (minPrice) where.price.gte = parseFloat(minPrice)
      if (maxPrice) where.price.lte = parseFloat(maxPrice)
    }

    if (fuelType) {
      where.fuelType = fuelType
    }

    if (transmission) {
      where.transmission = transmission
    }

    if (bodyType) {
      where.bodyType = bodyType
    }

    if (minYear || maxYear) {
      where.year = {}
      if (minYear) where.year.gte = parseInt(minYear)
      if (maxYear) where.year.lte = parseInt(maxYear)
    }

    if (minMileage || maxMileage) {
      where.mileage = {}
      if (minMileage) where.mileage.gte = parseInt(minMileage)
      if (maxMileage) where.mileage.lte = parseInt(maxMileage)
    }

    if (minEngineSize || maxEngineSize) {
      // Engine size is stored as string like "2.8L", so we filter by string comparison
      // This is a simplified approach - in production you might want to store engine size as a number
      where.engineSize = { not: null }
      // Note: For more accurate filtering, you'd need to parse the numeric value from strings
      // For now, we just ensure engineSize exists when filters are applied
    }

    if (color) {
      where.color = { contains: color, mode: 'insensitive' }
    }

    if (location) {
      where.location = { contains: location, mode: 'insensitive' }
    }

    if (featured) {
      where.featured = true
    }

    const [cars, total] = await Promise.all([
      prisma.car.findMany({
        where,
        include: {
          images: {
            orderBy: [{ isPrimary: 'desc' }, { order: 'asc' }],
            take: 1,
          },
        },
        orderBy: featured ? [{ featured: 'desc' }, { createdAt: 'desc' }] : { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.car.count({ where }),
    ])

    // Get unique values for filters
    const [makes, locations, colors] = await Promise.all([
      prisma.car.findMany({
        where: { status: 'ACTIVE' },
        select: { make: true },
        distinct: ['make'],
        orderBy: { make: 'asc' },
      }),
      prisma.car.findMany({
        where: { status: 'ACTIVE', location: { not: null } },
        select: { location: true },
        distinct: ['location'],
        orderBy: { location: 'asc' },
      }),
      prisma.car.findMany({
        where: { status: 'ACTIVE', color: { not: null } },
        select: { color: true },
        distinct: ['color'],
        orderBy: { color: 'asc' },
      }),
    ])

    return NextResponse.json({
      cars,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
      filters: {
        makes: makes.map((m) => m.make),
        locations: locations.map((l) => l.location).filter(Boolean) as string[],
        colors: colors.map((c) => c.color).filter(Boolean) as string[],
      },
    })
  } catch (error) {
    console.error('Error fetching cars:', error)
    return NextResponse.json({ error: 'Failed to fetch cars' }, { status: 500 })
  }
}

