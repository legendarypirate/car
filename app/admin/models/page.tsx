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
import { deleteModel } from './actions'

export default async function AdminModelsPage() {
  const models = await prisma.model.findMany({
    include: {
      brand: true,
      _count: {
        select: {
          cars: true,
        },
      },
    },
    orderBy: [{ brand: { name: 'asc' } }, { name: 'asc' }],
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Models</h1>
          <p className="text-gray-600">Manage car models</p>
        </div>
        <Link href="/admin/models/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Model
          </Button>
        </Link>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Brand</TableHead>
              <TableHead>Model Name</TableHead>
              <TableHead>Mongolian Name</TableHead>
              <TableHead>Cars</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {models.map((model) => (
              <TableRow key={model.id}>
                <TableCell className="font-medium">{model.brand.name}</TableCell>
                <TableCell>{model.name}</TableCell>
                <TableCell>{model.nameMn || '-'}</TableCell>
                <TableCell>{model._count.cars}</TableCell>
                <TableCell>
                  <Badge variant={model.isActive ? 'default' : 'secondary'}>
                    {model.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Link href={`/admin/models/${model.id}/edit`}>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <form action={deleteModel}>
                      <input type="hidden" name="id" value={model.id} />
                      <Button variant="ghost" size="sm" type="submit">
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </form>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

