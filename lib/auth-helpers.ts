import { getServerSession } from 'next-auth'
import { authOptions } from './auth'
import { redirect } from 'next/navigation'

export async function getCurrentUser() {
  try {
    const session = await getServerSession(authOptions)
    return session?.user
  } catch (error) {
    // If session decryption fails, return null (likely due to missing/changed NEXTAUTH_SECRET)
    // User will need to clear cookies and login again
    console.error('Session error:', error)
    return null
  }
}

export async function requireAuth() {
  const user = await getCurrentUser()
  if (!user) {
    redirect('/admin/login')
  }
  return user
}

export async function requireAdmin() {
  const user = await requireAuth()
  if (user.role !== 'ADMIN') {
    redirect('/admin/login')
  }
  return user
}

// Non-redirecting version for layout checks
export async function getAdminUser() {
  const user = await getCurrentUser()
  if (!user || user.role !== 'ADMIN') {
    return null
  }
  return user
}

