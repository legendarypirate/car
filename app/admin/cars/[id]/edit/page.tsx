import { prisma } from '@/lib/prisma'
import { CarForm } from '@/components/admin/car-form'
import { notFound } from 'next/navigation'

export default async function EditCarPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const car = await prisma.car.findUnique({
    where: { id },
    include: { images: true },
  })

  if (!car) {
    notFound()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Edit Car</h1>
        <p className="text-gray-600">Update car listing details</p>
      </div>
      <CarForm car={car} />
    </div>
  )
}

