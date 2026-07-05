import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { ModelEditForm } from '@/components/admin/model-edit-form'

export default async function EditModelPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const model = await prisma.model.findUnique({
    where: { id },
    include: {
      brand: true,
    },
  })

  if (!model) {
    notFound()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Edit Model</h1>
        <p className="text-gray-600">Update model information</p>
      </div>
      <ModelEditForm model={model} />
    </div>
  )
}

