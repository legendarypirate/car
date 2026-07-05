'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function deleteModel(formData: FormData) {
  const id = formData.get('id') as string
  if (!id) return

  try {
    await prisma.model.delete({
      where: { id },
    })
    revalidatePath('/admin/models')
  } catch (error) {
    console.error('Error deleting model:', error)
    throw error
  }
}

