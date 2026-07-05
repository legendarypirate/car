import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Plus, Edit, Trash2 } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

export default async function AdminCarsPage() {
  const cars = await prisma.car.findMany({
    include: {
      images: true,
      user: {
        select: { name: true, email: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Cars</h1>
          <p className="text-gray-600">Manage car listings</p>
        </div>
        <Link href="/admin/cars/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Car
          </Button>
        </Link>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Make/Model</TableHead>
              <TableHead>Year</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cars.map((car) => {
              const primaryImage = car.images.find((img) => img.isPrimary) || car.images[0]
              return (
                <TableRow key={car.id}>
                  <TableCell>
                    {primaryImage ? (
                      <img
                        src={primaryImage.url}
                        alt={car.title}
                        className="h-12 w-16 rounded object-cover"
                      />
                    ) : (
                      <div className="h-12 w-16 rounded bg-gray-200" />
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{car.title}</TableCell>
                  <TableCell>
                    {car.make} {car.model}
                  </TableCell>
                  <TableCell>{car.year}</TableCell>
                  <TableCell>{formatCurrency(car.price, car.currency)}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        car.status === 'ACTIVE'
                          ? 'default'
                          : car.status === 'SOLD'
                          ? 'secondary'
                          : 'outline'
                      }
                    >
                      {car.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Link href={`/admin/cars/${car.id}/edit`}>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </Link>
                      <form action={`/api/admin/cars/${car.id}`} method="POST">
                        <input type="hidden" name="_method" value="DELETE" />
                        <Button variant="ghost" size="sm" type="submit">
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </form>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

