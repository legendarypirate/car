import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth-helpers'
import { prisma } from '@/lib/prisma'
import { deleteImage } from '@/lib/cloudinary'

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin()
    const { id } = await params
    const body = await request.json()
    const { images, ...carData } = body

    // Get existing car with images
    const existingCar = await prisma.car.findUnique({
      where: { id },
      include: { images: true },
    })

    if (!existingCar) {
      return NextResponse.json({ error: 'Car not found' }, { status: 404 })
    }

    // Delete old images from Cloudinary
    const imagesToDelete = existingCar.images.filter(
      (img) => img.cloudinaryId && !images.some((newImg: { publicId?: string }) => newImg.publicId === img.cloudinaryId)
    )

    for (const img of imagesToDelete) {
      if (img.cloudinaryId) {
        try {
          await deleteImage(img.cloudinaryId)
        } catch (error) {
          console.error('Error deleting image:', error)
        }
      }
    }

    // Delete old images from database
    await prisma.carImage.deleteMany({
      where: { carId: id },
    })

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

    // Update car and create new images
    const car = await prisma.car.update({
      where: { id },
      data: {
        ...normalizedCarData,
        images: {
          create: images.map((img: { url: string; publicId?: string }, index: number) => ({
            url: img.url,
            cloudinaryId: img.publicId,
            isPrimary: index === 0,
            order: index,
          })),
        },
      },
      include: { images: true },
    })

    return NextResponse.json(car)
  } catch (error: any) {
    console.error('Error updating car:', error)
    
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
    
    return NextResponse.json({ error: 'Failed to update car' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin()
    const { id } = await params

    const car = await prisma.car.findUnique({
      where: { id },
      include: { images: true },
    })

    if (!car) {
      return NextResponse.json({ error: 'Car not found' }, { status: 404 })
    }

    // Delete images from Cloudinary
    for (const img of car.images) {
      if (img.cloudinaryId) {
        try {
          await deleteImage(img.cloudinaryId)
        } catch (error) {
          console.error('Error deleting image:', error)
        }
      }
    }

    // Delete car (images will be deleted via cascade)
    await prisma.car.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting car:', error)
    return NextResponse.json({ error: 'Failed to delete car' }, { status: 500 })
  }
}
