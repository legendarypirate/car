import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Car, MessageSquare, Users, TrendingUp } from 'lucide-react'

export default async function AdminDashboardPage() {
  const [totalCars, activeCars, totalInquiries, pendingInquiries] = await Promise.all([
    prisma.car.count(),
    prisma.car.count({ where: { status: 'ACTIVE' } }),
    prisma.inquiry.count(),
    prisma.inquiry.count({ where: { status: 'PENDING' } }),
  ])

  const stats = [
    {
      title: 'Total Cars',
      value: totalCars,
      icon: Car,
      description: `${activeCars} active listings`,
    },
    {
      title: 'Inquiries',
      value: totalInquiries,
      icon: MessageSquare,
      description: `${pendingInquiries} pending`,
    },
    {
      title: 'Users',
      value: await prisma.user.count(),
      icon: Users,
      description: 'Registered users',
    },
    {
      title: 'Featured',
      value: await prisma.car.count({ where: { featured: true } }),
      icon: TrendingUp,
      description: 'Featured listings',
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-600">Welcome to the admin panel</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-gray-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-gray-600">{stat.description}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

