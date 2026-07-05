'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function deleteBrand(formData: FormData) {
  const id = formData.get('id') as string
  if (!id) return

  try {
    await prisma.brand.delete({
      where: { id },
    })
    revalidatePath('/admin/brands')
  } catch (error) {
    console.error('Error deleting brand:', error)
    throw error
  }
}

