import { headers } from 'next/headers'
import { requireAdmin } from '@/lib/auth-helpers'
import { Sidebar } from '@/components/admin/sidebar'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Get pathname from middleware header to check if we're on login page
  const headersList = await headers()
  const pathname = headersList.get('x-pathname') || ''
  
  // Skip auth check for login page to prevent redirect loop
  if (pathname === '/admin/login') {
    return <>{children}</>
  }
  
  // For all other admin pages, require admin authentication
  await requireAdmin()

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8">{children}</main>
    </div>
  )
}

