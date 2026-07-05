import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { BrandEditForm } from '@/components/admin/brand-edit-form'

export default async function EditBrandPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const brand = await prisma.brand.findUnique({
    where: { id },
  })

  if (!brand) {
    notFound()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Edit Brand</h1>
        <p className="text-gray-600">Update brand information</p>
      </div>
      <BrandEditForm brand={brand} />
    </div>
  )
}

