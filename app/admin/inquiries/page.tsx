import { prisma } from '@/lib/prisma'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { format } from 'date-fns'
import { InquiryStatusUpdate } from '@/components/admin/inquiry-status-update'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Eye } from 'lucide-react'

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.inquiry.findMany({
    include: {
      car: {
        select: {
          id: true,
          title: true,
          make: true,
          model: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Inquiries</h1>
        <p className="text-gray-600">Manage customer inquiries</p>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Car</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inquiries.map((inquiry) => (
              <TableRow key={inquiry.id}>
                <TableCell>
                  <div>
                    <p className="font-medium">
                      {inquiry.car.make} {inquiry.car.model}
                    </p>
                    <p className="text-sm text-gray-600">{inquiry.car.title}</p>
                  </div>
                </TableCell>
                <TableCell>{inquiry.name}</TableCell>
                <TableCell>{inquiry.email}</TableCell>
                <TableCell>{inquiry.phone}</TableCell>
                <TableCell className="max-w-xs truncate">
                  {inquiry.message || '-'}
                </TableCell>
                <TableCell>
                  <InquiryStatusUpdate
                    inquiryId={inquiry.id}
                    currentStatus={inquiry.status}
                  />
                </TableCell>
                <TableCell>
                  {format(new Date(inquiry.createdAt), 'MMM d, yyyy')}
                </TableCell>
                <TableCell>
                  <Link href={`/cars/${inquiry.car.id}`}>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

